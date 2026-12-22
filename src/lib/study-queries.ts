import { queryOptions } from "@tanstack/react-query";

import {
  getChapterStudy,
  getPlansState,
  getReadingProgress,
  getStudyLibrary,
} from "@/lib/study.functions";

export function studyLibraryQueryOptions(userId: string) {
  return queryOptions({
    queryKey: ["study", "library", userId],
    queryFn: () => getStudyLibrary(),
    staleTime: 30_000,
  });
}

export function chapterStudyQueryOptions(bookId: number, chapter: number, userId: string) {
  return queryOptions({
    queryKey: ["study", "chapter", userId, bookId, chapter],
    queryFn: () => getChapterStudy({ data: { bookId, chapter } }),
    staleTime: 30_000,
  });
}

export function readingProgressQueryOptions(userId: string) {
  return queryOptions({
    queryKey: ["study", "reading-progress", userId],
    queryFn: () => getReadingProgress(),
    staleTime: 30_000,
  });
}

export function plansStateQueryOptions(userId: string) {
  return queryOptions({
    queryKey: ["plans-state", userId],
    queryFn: () => getPlansState(),
    staleTime: 30_000,
  });
}
