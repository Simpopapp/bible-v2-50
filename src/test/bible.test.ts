import { describe, expect, it } from "vitest";

import {
  bibleBooks,
  escapeLikePattern,
  findBooks,
  getBook,
  getChapterNavigation,
  normalizeBibleText,
} from "@/lib/bible";

describe("Bible catalogue", () => {
  it("contains the complete canon supplied by the user", () => {
    expect(bibleBooks).toHaveLength(66);
    expect(bibleBooks.reduce((total, book) => total + book.chapters, 0)).toBe(1189);
    expect(bibleBooks.reduce((total, book) => total + book.verse_count, 0)).toBe(31102);
  });

  it("distinguishes John from the numbered Johannine letters", () => {
    expect(findBooks("João").map((book) => book.slug)).toEqual(["joao"]);
    expect(findBooks("1 João").map((book) => book.slug)).toEqual(["1-joao"]);
  });

  it("normalizes case, accents and repeated spaces for search", () => {
    expect(normalizeBibleText("  Água   VIVA ")).toBe("agua viva");
  });

  it("escapes wildcard characters before a contains query", () => {
    expect(escapeLikePattern("100%_\\sim")).toBe("100\\%\\_\\\\sim");
  });
});

describe("Chapter navigation", () => {
  it("has no previous chapter before Genesis 1", () => {
    expect(getChapterNavigation("genesis", 1).previous).toBeNull();
  });

  it("crosses from Genesis to Exodus", () => {
    expect(getChapterNavigation("genesis", 50).next).toEqual({ slug: "exodo", chapter: 1 });
    expect(getChapterNavigation("exodo", 1).previous).toEqual({ slug: "genesis", chapter: 50 });
  });

  it("has no next chapter after Revelation 22", () => {
    expect(getChapterNavigation("apocalipse", 22).next).toBeNull();
  });

  it("rejects chapters outside the selected book", () => {
    expect(getChapterNavigation("joao", 22)).toEqual({ previous: null, next: null });
    expect(getBook("joao")?.chapters).toBe(21);
  });
});
