import catalogJson from "@/data/bible-books.json";

export type Testament = "old" | "new";

export interface BibleBook {
  id: number;
  slug: string;
  name: string;
  abbreviation: string;
  testament: Testament;
  chapters: number;
  verse_count: number;
}

export interface BibleVerse {
  id: number;
  book_id: number;
  chapter: number;
  verse: number;
  text: string;
  intro: string | null;
}

export interface ChapterNavigation {
  previous: { slug: string; chapter: number } | null;
  next: { slug: string; chapter: number } | null;
}

export const bibleBooks = catalogJson as BibleBook[];

export function normalizeBibleText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .trim()
    .replace(/\s+/g, " ");
}

export function getBook(slug: string): BibleBook | undefined {
  return bibleBooks.find((book) => book.slug === slug);
}

export function getBookById(id: number): BibleBook | undefined {
  return bibleBooks.find((book) => book.id === id);
}

export function findBooks(query: string): BibleBook[] {
  const normalized = normalizeBibleText(query);
  if (!normalized) return bibleBooks;
  const exactMatches = bibleBooks.filter((book) => {
    const name = normalizeBibleText(book.name);
    const abbreviation = normalizeBibleText(book.abbreviation);
    return name === normalized || abbreviation === normalized;
  });
  if (exactMatches.length > 0) return exactMatches;
  return bibleBooks.filter((book) =>
    normalizeBibleText(`${book.name} ${book.abbreviation}`).includes(normalized),
  );
}

export function getChapterNavigation(slug: string, chapter: number): ChapterNavigation {
  const book = getBook(slug);
  if (!book || !Number.isInteger(chapter) || chapter < 1 || chapter > book.chapters) {
    return { previous: null, next: null };
  }

  let previous: ChapterNavigation["previous"] = null;
  let next: ChapterNavigation["next"] = null;
  if (chapter > 1) {
    previous = { slug: book.slug, chapter: chapter - 1 };
  } else {
    const previousBook = bibleBooks[book.id - 2];
    if (previousBook) previous = { slug: previousBook.slug, chapter: previousBook.chapters };
  }
  if (chapter < book.chapters) {
    next = { slug: book.slug, chapter: chapter + 1 };
  } else {
    const nextBook = bibleBooks[book.id];
    if (nextBook) next = { slug: nextBook.slug, chapter: 1 };
  }
  return { previous, next };
}

export function formatReference(book: BibleBook, chapter: number, verse?: number): string {
  return `${book.name} ${chapter}${verse ? `:${verse}` : ""}`;
}

export function escapeLikePattern(value: string): string {
  return value.replace(/[\\%_]/g, (character) => `\\${character}`);
}
