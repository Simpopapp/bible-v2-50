import { describe, expect, it } from "vitest";
import { getBook, type BibleVerse } from "@/lib/bible";
import {
  composeGuidedStudy,
  isMemoryAnswerCorrect,
  memoryReferences,
  parallelEpisodes,
  safeReference,
  selectPassage,
  studyTopics,
} from "@/lib/study-tools";

describe("Ferramentas de estudo", () => {
  it("keeps every curated reference inside the Bible canon", () => {
    const references = [
      ...studyTopics.flatMap((topic) => topic.references),
      ...parallelEpisodes.flatMap((episode) => [episode.left, episode.right]),
      ...memoryReferences,
    ];
    for (const reference of references) {
      const book = getBook(reference.slug);
      expect(book).toBeDefined();
      expect(reference.chapter).toBeGreaterThanOrEqual(1);
      expect(reference.chapter).toBeLessThanOrEqual(book!.chapters);
      expect(reference.start).toBeGreaterThanOrEqual(1);
      expect(reference.end).toBeGreaterThanOrEqual(reference.start!);
    }
  });
  it("selects only the intended chapter and verse interval", () => {
    const verses: BibleVerse[] = [1, 2, 3, 4].map((verse) => ({
      id: verse,
      book_id: 43,
      chapter: 3,
      verse,
      text: "texto",
      intro: null,
    }));
    verses.push({ id: 5, book_id: 43, chapter: 4, verse: 2, text: "outro", intro: null });
    expect(
      selectPassage(verses, { slug: "joao", chapter: 3, start: 2, end: 3 }).map(
        (verse) => verse.verse,
      ),
    ).toEqual([2, 3]);
  });
  it("clamps chapter selections to the selected book", () => {
    expect(safeReference("joao", 99, { slug: "salmos", chapter: 23 })).toEqual({
      slug: "joao",
      chapter: 21,
    });
    expect(safeReference("joao", -2, { slug: "salmos", chapter: 23 })).toEqual({
      slug: "joao",
      chapter: 1,
    });
    expect(safeReference("inexistente", undefined, { slug: "salmos", chapter: 23 })).toEqual({
      slug: "salmos",
      chapter: 23,
    });
  });
  it("accepts memorization differences in accents, case, punctuation and spacing only", () => {
    expect(
      isMemoryAnswerCorrect(
        "  O SENHOR e meu pastor nada me faltara  ",
        "O SENHOR é meu pastor; nada me faltará.",
      ),
    ).toBe(true);
  });
  it("does not mark omitted or reordered words as a complete answer", () => {
    const original = "O SENHOR é meu pastor; nada me faltará.";
    expect(isMemoryAnswerCorrect("O SENHOR é meu pastor", original)).toBe(false);
    expect(isMemoryAnswerCorrect("O pastor é meu SENHOR nada me faltará", original)).toBe(false);
    expect(isMemoryAnswerCorrect("", original)).toBe(false);
  });
  it("composes only filled study sections without inventing conclusions", () => {
    expect(composeGuidedStudy("  Vejo um contraste. ", "", "  Ouvir antes de responder. ")).toBe(
      "Observação\nVejo um contraste.\n\nAplicação\nOuvir antes de responder.",
    );
    expect(composeGuidedStudy(" ", "", "")).toBe("");
  });
});
