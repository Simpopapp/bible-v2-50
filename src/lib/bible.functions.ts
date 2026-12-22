import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

import type { Database } from "@/integrations/supabase/types";
import {
  escapeLikePattern,
  getBook,
  getBookById,
  normalizeBibleText,
  type BibleBook,
  type BibleVerse,
  type Testament,
} from "@/lib/bible";

function createPublicClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("A conexão com a Bíblia não está configurada.");

  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export interface ChapterData {
  book: BibleBook;
  chapter: number;
  verses: BibleVerse[];
}

export const getChapter = createServerFn({ method: "GET" })
  .inputValidator((input) => z.object({ slug: z.string(), chapter: z.number().int() }).parse(input))
  .handler(async ({ data }): Promise<ChapterData | null> => {
    const book = getBook(data.slug);
    if (!book || data.chapter < 1 || data.chapter > book.chapters) return null;
    const supabase = createPublicClient();
    const { data: verses, error } = await supabase
      .from("bible_verses")
      .select("id, book_id, chapter, verse, text, intro")
      .eq("book_id", book.id)
      .eq("chapter", data.chapter)
      .order("verse", { ascending: true });
    if (error) throw new Error("Não foi possível abrir este capítulo.");
    return { book, chapter: data.chapter, verses };
  });

const dailyReferences = [
  { slug: "salmos", chapter: 23, verse: 1 },
  { slug: "joao", chapter: 3, verse: 16 },
  { slug: "salmos", chapter: 46, verse: 1 },
  { slug: "proverbios", chapter: 3, verse: 5 },
  { slug: "filipenses", chapter: 4, verse: 6 },
  { slug: "isaias", chapter: 41, verse: 10 },
  { slug: "salmos", chapter: 119, verse: 105 },
] as const;

export interface DailyVerseData {
  book: BibleBook;
  chapter: number;
  verse: number;
  text: string;
  date: string;
}

export const getDailyVerse = createServerFn({ method: "GET" }).handler(
  async (): Promise<DailyVerseData> => {
    const now = new Date();
    const date = now.toISOString().slice(0, 10);
    const dayNumber = Math.floor(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / 86400000,
    );
    const reference = dailyReferences[dayNumber % dailyReferences.length] ?? dailyReferences[0]!;
    const book = getBook(reference.slug);
    if (!book) throw new Error("A passagem diária não está disponível.");
    const supabase = createPublicClient();
    const { data: verse, error } = await supabase
      .from("bible_verses")
      .select("text")
      .eq("book_id", book.id)
      .eq("chapter", reference.chapter)
      .eq("verse", reference.verse)
      .single();
    if (error) throw new Error("Não foi possível preparar a passagem diária.");
    return { book, chapter: reference.chapter, verse: reference.verse, text: verse.text, date };
  },
);

interface SearchRow {
  id: number;
  book_id: number;
  chapter: number;
  verse: number;
  text: string;
  book: {
    id: number;
    slug: string;
    name: string;
    abbreviation: string;
    testament: Testament;
  };
}

export interface SearchResult {
  id: number;
  book: BibleBook;
  chapter: number;
  verse: number;
  text: string;
}

export const searchBible = createServerFn({ method: "GET" })
  .inputValidator((input) =>
    z
      .object({
        q: z.string(),
        testament: z.string().optional(),
        bookId: z.number().int().optional(),
        limit: z.number().int().optional(),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const queryText = normalizeBibleText(data.q);
    const limit = Math.max(1, Math.min(data.limit ?? 60, 100));
    if (queryText.length < 2) {
      return { results: [] as SearchResult[], total: 0, query: queryText };
    }

    const supabase = createPublicClient();
    let query = supabase
      .from("bible_verses")
      .select(
        "id, book_id, chapter, verse, text, book:bible_books!inner(id, slug, name, abbreviation, testament)",
        { count: "exact" },
      )
      .ilike("search_text", `%${escapeLikePattern(queryText)}%`);
    if (data.testament === "old" || data.testament === "new") {
      query = query.eq("book.testament", data.testament);
    }
    if (data.bookId && getBookById(data.bookId)) {
      query = query.eq("book_id", data.bookId);
    }

    const {
      data: rows,
      error,
      count,
    } = await query
      .order("book_id", { ascending: true })
      .order("chapter", { ascending: true })
      .order("verse", { ascending: true })
      .limit(limit);
    if (error) throw new Error("Não foi possível concluir a busca.");

    const results = (rows as unknown as SearchRow[]).map((row) => {
      const book = getBookById(row.book_id);
      if (!book) throw new Error("Um resultado aponta para um livro desconhecido.");
      return {
        id: row.id,
        book,
        chapter: row.chapter,
        verse: row.verse,
        text: row.text,
      };
    });
    return { results, total: count ?? results.length, query: queryText };
  });
