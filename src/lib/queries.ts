import { queryOptions } from "@tanstack/react-query";

import { getChapter, getDailyVerse, searchBible } from "@/lib/bible.functions";

export function chapterQueryOptions(slug: string, chapter: number) {
  return queryOptions({
    queryKey: ["bible", "chapter", slug, chapter],
    queryFn: () => getChapter({ data: { slug, chapter } }),
    staleTime: 60 * 60 * 1000,
  });
}

export function dailyVerseQueryOptions() {
  return queryOptions({
    queryKey: ["bible", "daily-verse"],
    queryFn: () => getDailyVerse(),
    staleTime: 15 * 60 * 1000,
  });
}

export function bibleSearchQueryOptions(input: {
  q: string;
  testament?: "old" | "new" | undefined;
  bookId?: number | undefined;
}) {
  return queryOptions({
    queryKey: ["bible", "search", input],
    queryFn: () => searchBible({ data: input }),
    staleTime: 60 * 60 * 1000,
  });
}
