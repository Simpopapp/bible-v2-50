#!/usr/bin/env python3
"""Validate the supplied BLIVRE zip and produce deterministic CSV import files."""

from __future__ import annotations

import argparse
import csv
import json
import re
import unicodedata
import zipfile
from dataclasses import dataclass
from pathlib import Path

EXPECTED_BOOKS = 66
EXPECTED_CHAPTERS = 1189
EXPECTED_VERSES = 31102
VERSE_PATTERN = re.compile(r"^\*\*(\d+):(\d+)\*\*\s+(.+)$")
CHAPTER_PATTERN = re.compile(r"^##\s+.+\s+(\d+)\s*$")
TITLE_PATTERN = re.compile(r"^#\s+(.+?)\s*$")

ABBREVIATIONS = {
    "Gênesis": "Gn", "Êxodo": "Êx", "Levítico": "Lv", "Números": "Nm",
    "Deuteronômio": "Dt", "Josué": "Js", "Juízes": "Jz", "Rute": "Rt",
    "1 Samuel": "1Sm", "2 Samuel": "2Sm", "1 Reis": "1Rs", "2 Reis": "2Rs",
    "1 Crônicas": "1Cr", "2 Crônicas": "2Cr", "Esdras": "Ed", "Neemias": "Ne",
    "Ester": "Et", "Jó": "Jó", "Salmos": "Sl", "Provérbios": "Pv",
    "Eclesiastes": "Ec", "Cantares": "Ct", "Isaías": "Is", "Jeremias": "Jr",
    "Lamentações": "Lm", "Ezequiel": "Ez", "Daniel": "Dn", "Oseias": "Os",
    "Joel": "Jl", "Amós": "Am", "Obadias": "Ob", "Jonas": "Jn",
    "Miqueias": "Mq", "Naum": "Na", "Habacuque": "Hc", "Sofonias": "Sf",
    "Ageu": "Ag", "Zacarias": "Zc", "Malaquias": "Ml", "Mateus": "Mt",
    "Marcos": "Mc", "Lucas": "Lc", "João": "Jo", "Atos": "At",
    "Romanos": "Rm", "1 Coríntios": "1Co", "2 Coríntios": "2Co",
    "Gálatas": "Gl", "Efésios": "Ef", "Filipenses": "Fp", "Colossenses": "Cl",
    "1 Tessalonicenses": "1Ts", "2 Tessalonicenses": "2Ts", "1 Timóteo": "1Tm",
    "2 Timóteo": "2Tm", "Tito": "Tt", "Filemom": "Fm", "Hebreus": "Hb",
    "Tiago": "Tg", "1 Pedro": "1Pe", "2 Pedro": "2Pe", "1 João": "1Jo",
    "2 João": "2Jo", "3 João": "3Jo", "Judas": "Jd", "Apocalipse": "Ap",
}


@dataclass(frozen=True)
class Verse:
    book_id: int
    chapter: int
    verse: int
    text: str
    intro: str | None


def normalize_search_text(value: str) -> str:
    decomposed = unicodedata.normalize("NFD", value.casefold())
    without_accents = "".join(char for char in decomposed if not unicodedata.combining(char))
    return " ".join(without_accents.split())


def slugify(value: str) -> str:
    return normalize_search_text(value).replace(" ", "-")


def parse_book(entry: str, raw: str, book_id: int) -> tuple[dict, list[Verse]]:
    lines = raw.splitlines()
    title_match = next((TITLE_PATTERN.match(line) for line in lines if TITLE_PATTERN.match(line)), None)
    if not title_match:
        raise ValueError(f"{entry}: título do livro ausente")
    name = title_match.group(1)
    testament = "old" if "/1_Antigo_Testamento/" in f"/{entry}" else "new"
    current_chapter = 0
    chapters: set[int] = set()
    references: set[tuple[int, int]] = set()
    verses: list[Verse] = []
    intros: dict[int, str] = {}

    for line_number, line in enumerate(lines, start=1):
        if not line.strip() or TITLE_PATTERN.match(line):
            continue
        chapter_match = CHAPTER_PATTERN.match(line)
        if chapter_match:
            current_chapter = int(chapter_match.group(1))
            if current_chapter in chapters:
                raise ValueError(f"{entry}:{line_number}: capítulo duplicado")
            chapters.add(current_chapter)
            continue
        verse_match = VERSE_PATTERN.match(line)
        if not verse_match:
            if line.startswith("*") and line.endswith("*") and current_chapter > 0:
                intro = line[1:-1].strip()
                if current_chapter in intros:
                    raise ValueError(f"{entry}:{line_number}: inscrição duplicada no capítulo")
                intros[current_chapter] = intro
                continue
            raise ValueError(f"{entry}:{line_number}: linha fora do formato esperado: {line[:80]}")
        chapter = int(verse_match.group(1))
        verse = int(verse_match.group(2))
        if chapter != current_chapter:
            raise ValueError(f"{entry}:{line_number}: versículo fora do capítulo declarado")
        reference = (chapter, verse)
        if reference in references:
            raise ValueError(f"{entry}:{line_number}: versículo duplicado")
        references.add(reference)
        intro = intros.pop(chapter, None) if verse == 1 else None
        verses.append(Verse(book_id, chapter, verse, verse_match.group(3).strip(), intro))

    if intros:
        raise ValueError(f"{entry}: inscrição não vinculada ao primeiro versículo")
    expected_chapters = set(range(1, len(chapters) + 1))
    if chapters != expected_chapters:
        raise ValueError(f"{entry}: sequência de capítulos inválida")
    for chapter in sorted(chapters):
        numbers = sorted(item.verse for item in verses if item.chapter == chapter)
        if numbers != list(range(1, len(numbers) + 1)):
            raise ValueError(f"{entry}: sequência de versículos inválida no capítulo {chapter}")
    if name not in ABBREVIATIONS:
        raise ValueError(f"{entry}: abreviação não cadastrada para {name}")

    book = {
        "id": book_id,
        "slug": slugify(name),
        "name": name,
        "abbreviation": ABBREVIATIONS[name],
        "testament": testament,
        "chapters": len(chapters),
        "verse_count": len(verses),
    }
    return book, verses


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--zip", dest="zip_path", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--catalog", type=Path, required=True)
    args = parser.parse_args()

    books: list[dict] = []
    verses: list[Verse] = []
    with zipfile.ZipFile(args.zip_path) as archive:
        entries = sorted(
            name for name in archive.namelist()
            if re.match(r"^[12]_(Antigo|Novo)_Testamento/\d{2}_.+\.md$", name)
        )
        if len(entries) != EXPECTED_BOOKS:
            raise ValueError(f"Esperados {EXPECTED_BOOKS} livros; encontrados {len(entries)}")
        for book_id, entry in enumerate(entries, start=1):
            book, book_verses = parse_book(entry, archive.read(entry).decode("utf-8"), book_id)
            books.append(book)
            verses.extend(book_verses)

    if len(books) != EXPECTED_BOOKS or sum(book["chapters"] for book in books) != EXPECTED_CHAPTERS:
        raise ValueError("Contagem de livros ou capítulos divergente")
    if len(verses) != EXPECTED_VERSES:
        raise ValueError(f"Esperados {EXPECTED_VERSES} versículos; encontrados {len(verses)}")
    if len({book["slug"] for book in books}) != EXPECTED_BOOKS:
        raise ValueError("Slugs de livros não são únicos")

    args.output.mkdir(parents=True, exist_ok=True)
    with (args.output / "books.csv").open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(books[0].keys()))
        writer.writeheader()
        writer.writerows(books)
    with (args.output / "verses.csv").open("w", encoding="utf-8", newline="") as handle:
        writer = csv.writer(handle)
        writer.writerow(["book_id", "chapter", "verse", "text", "search_text", "intro"])
        writer.writerows(
            [item.book_id, item.chapter, item.verse, item.text, normalize_search_text(item.text), item.intro]
            for item in verses
        )

    args.catalog.parent.mkdir(parents=True, exist_ok=True)
    args.catalog.write_text(json.dumps(books, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    manifest = {
        "translation": "Bíblia Livre (BLIVRE)",
        "edition": "fevereiro de 2018",
        "books": len(books),
        "chapters": sum(book["chapters"] for book in books),
        "verses": len(verses),
        "superscriptions": sum(1 for item in verses if item.intro),
    }
    (args.output / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(json.dumps(manifest, ensure_ascii=False))


if __name__ == "__main__":
    main()
