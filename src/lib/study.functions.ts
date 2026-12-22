import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { getBookById, type BibleBook } from "@/lib/bible";
import { getPlan } from "@/lib/plans";

interface JoinedVerse {
  id: number;
  book_id: number;
  chapter: number;
  verse: number;
  text: string;
}

export interface VerseTarget {
  id: number;
  book: BibleBook;
  chapter: number;
  verse: number;
  text: string;
}

function mapVerse(row: JoinedVerse): VerseTarget {
  const book = getBookById(row.book_id);
  if (!book) throw new Error("Uma referência salva aponta para um livro desconhecido.");
  return { id: row.id, book, chapter: row.chapter, verse: row.verse, text: row.text };
}

export interface StudyNote {
  id: string;
  title: string | null;
  content: string;
  createdAt: string;
  updatedAt: string;
  verse: VerseTarget | null;
}

export interface SavedVerse {
  id: string;
  verse: VerseTarget;
  color?: string;
}

interface NoteRow {
  id: string;
  title: string | null;
  content: string;
  created_at: string;
  updated_at: string;
  verse: JoinedVerse | null;
}

interface SavedRow {
  id: string;
  verse: JoinedVerse;
  color?: string;
}

const verseSelection = "verse:bible_verses(id, book_id, chapter, verse, text)";

export const getStudyLibrary = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const [notesResponse, bookmarksResponse, highlightsResponse] = await Promise.all([
      context.supabase
        .from("notes")
        .select(`id, title, content, created_at, updated_at, ${verseSelection}`)
        .eq("user_id", context.userId)
        .order("updated_at", { ascending: false })
        .limit(200),
      context.supabase
        .from("bookmarks")
        .select(`id, ${verseSelection}`)
        .eq("user_id", context.userId)
        .order("created_at", { ascending: false })
        .limit(200),
      context.supabase
        .from("highlights")
        .select(`id, color, ${verseSelection}`)
        .eq("user_id", context.userId)
        .order("created_at", { ascending: false })
        .limit(200),
    ]);
    if (notesResponse.error || bookmarksResponse.error || highlightsResponse.error) {
      throw new Error("Não foi possível carregar seu espaço de estudo.");
    }

    const notes = (notesResponse.data as unknown as NoteRow[]).map((row) => ({
      id: row.id,
      title: row.title,
      content: row.content,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      verse: row.verse ? mapVerse(row.verse) : null,
    }));
    const bookmarks = (bookmarksResponse.data as unknown as SavedRow[]).map((row) => ({
      id: row.id,
      verse: mapVerse(row.verse),
    }));
    const highlights = (highlightsResponse.data as unknown as SavedRow[]).map((row) => ({
      id: row.id,
      verse: mapVerse(row.verse),
      color: row.color ?? "amber",
    }));
    return { notes, bookmarks, highlights };
  });

export const getChapterStudy = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) =>
    z.object({ bookId: z.number().int(), chapter: z.number().int() }).parse(input),
  )
  .handler(async ({ context, data }) => {
    const book = getBookById(data.bookId);
    if (!book || data.chapter < 1 || data.chapter > book.chapters)
      throw new Error("Capítulo inválido.");
    const [bookmarksResponse, highlightsResponse] = await Promise.all([
      context.supabase
        .from("bookmarks")
        .select("verse_id, verse:bible_verses!inner(id, book_id, chapter, verse, text)")
        .eq("user_id", context.userId)
        .eq("verse.book_id", book.id)
        .eq("verse.chapter", data.chapter),
      context.supabase
        .from("highlights")
        .select("verse_id, color, verse:bible_verses!inner(id, book_id, chapter, verse, text)")
        .eq("user_id", context.userId)
        .eq("verse.book_id", book.id)
        .eq("verse.chapter", data.chapter),
    ]);
    if (bookmarksResponse.error || highlightsResponse.error)
      throw new Error("Não foi possível carregar suas marcações.");
    return {
      bookmarkedVerseIds: bookmarksResponse.data.map((row) => row.verse_id),
      highlights: highlightsResponse.data.map((row) => ({
        verseId: row.verse_id,
        color: row.color,
      })),
    };
  });

export const toggleBookmark = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ verseId: z.number().int().positive() }).parse(input))
  .handler(async ({ context, data }) => {
    const { data: existing, error: readError } = await context.supabase
      .from("bookmarks")
      .select("id")
      .eq("user_id", context.userId)
      .eq("verse_id", data.verseId)
      .maybeSingle();
    if (readError) throw new Error("Não foi possível verificar o favorito.");
    if (existing) {
      const { error } = await context.supabase
        .from("bookmarks")
        .delete()
        .eq("id", existing.id)
        .eq("user_id", context.userId);
      if (error) throw new Error("Não foi possível remover o favorito.");
      return { saved: false };
    }
    const { error } = await context.supabase
      .from("bookmarks")
      .insert({ user_id: context.userId, verse_id: data.verseId });
    if (error) throw new Error("Não foi possível salvar o favorito.");
    return { saved: true };
  });

const highlightSchema = z.object({
  verseId: z.number().int().positive(),
  color: z.enum(["amber", "sage", "rose", "sky"]),
});

export const setHighlight = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => highlightSchema.parse(input))
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase
      .from("highlights")
      .upsert(
        { user_id: context.userId, verse_id: data.verseId, color: data.color },
        { onConflict: "user_id,verse_id" },
      );
    if (error) throw new Error("Não foi possível salvar o destaque.");
    return { saved: true as const };
  });

export const removeHighlight = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ verseId: z.number().int().positive() }).parse(input))
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase
      .from("highlights")
      .delete()
      .eq("user_id", context.userId)
      .eq("verse_id", data.verseId);
    if (error) throw new Error("Não foi possível remover o destaque.");
    return { removed: true as const };
  });

export const saveNote = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) =>
    z
      .object({
        id: z.string().uuid().optional(),
        verseId: z.number().int().positive().optional(),
        title: z.string().optional(),
        content: z.string().trim().min(1).max(20000),
      })
      .parse(input),
  )
  .handler(async ({ context, data }) => {
    const values = {
      title: data.title?.trim() || null,
      content: data.content,
      updated_at: new Date().toISOString(),
    };
    const response = data.id
      ? await context.supabase
          .from("notes")
          .update(values)
          .eq("id", data.id)
          .eq("user_id", context.userId)
          .select("id")
          .single()
      : await context.supabase
          .from("notes")
          .insert({ ...values, user_id: context.userId, verse_id: data.verseId ?? null })
          .select("id")
          .single();
    if (response.error) throw new Error("Não foi possível salvar a anotação.");
    return { id: response.data.id };
  });

export const deleteNote = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase
      .from("notes")
      .delete()
      .eq("id", data.id)
      .eq("user_id", context.userId);
    if (error) throw new Error("Não foi possível excluir a anotação.");
    return { deleted: true as const };
  });

export const getReadingProgress = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("reading_progress")
      .select("book_id, chapter, updated_at")
      .eq("user_id", context.userId)
      .maybeSingle();
    if (error) throw new Error("Não foi possível carregar sua última leitura.");
    if (!data) return null;
    const book = getBookById(data.book_id);
    if (!book) return null;
    return { book, chapter: data.chapter, updatedAt: data.updated_at };
  });

export const saveReadingProgress = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) =>
    z.object({ bookId: z.number().int(), chapter: z.number().int() }).parse(input),
  )
  .handler(async ({ context, data }) => {
    const book = getBookById(data.bookId);
    if (!book || data.chapter < 1 || data.chapter > book.chapters)
      throw new Error("Capítulo inválido.");
    const { error } = await context.supabase.from("reading_progress").upsert(
      {
        user_id: context.userId,
        book_id: book.id,
        chapter: data.chapter,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" },
    );
    if (error) throw new Error("Não foi possível guardar sua posição de leitura.");
    return { saved: true as const };
  });

export interface PlanEnrollmentState {
  id: string;
  planSlug: string;
  startedAt: string;
  completedDays: number[];
}

interface EnrollmentRow {
  id: string;
  plan_slug: string;
  started_at: string;
  completions: Array<{ day: number }>;
}

export const getPlansState = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<PlanEnrollmentState[]> => {
    const { data, error } = await context.supabase
      .from("plan_enrollments")
      .select("id, plan_slug, started_at, completions:plan_completions(day)")
      .eq("user_id", context.userId)
      .order("started_at", { ascending: false });
    if (error) throw new Error("Não foi possível carregar o progresso dos planos.");
    return (data as unknown as EnrollmentRow[]).map((row) => ({
      id: row.id,
      planSlug: row.plan_slug,
      startedAt: row.started_at,
      completedDays: row.completions.map((completion) => completion.day),
    }));
  });

export const startPlan = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ planSlug: z.string() }).parse(input))
  .handler(async ({ context, data }) => {
    const plan = getPlan(data.planSlug);
    if (!plan) throw new Error("Este plano não existe.");
    const { error } = await context.supabase
      .from("plan_enrollments")
      .upsert(
        { user_id: context.userId, plan_slug: plan.slug },
        { onConflict: "user_id,plan_slug", ignoreDuplicates: true },
      );
    if (error) throw new Error("Não foi possível iniciar o plano.");
    return { started: true as const };
  });

export const setPlanDay = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) =>
    z.object({ planSlug: z.string(), day: z.number().int(), completed: z.boolean() }).parse(input),
  )
  .handler(async ({ context, data }) => {
    const plan = getPlan(data.planSlug);
    if (!plan || data.day < 1 || data.day > plan.duration)
      throw new Error("Dia de leitura inválido.");
    const { data: enrollment, error: enrollmentError } = await context.supabase
      .from("plan_enrollments")
      .select("id")
      .eq("user_id", context.userId)
      .eq("plan_slug", plan.slug)
      .single();
    if (enrollmentError) throw new Error("Inicie o plano antes de marcar uma leitura.");
    if (data.completed) {
      const { error } = await context.supabase
        .from("plan_completions")
        .upsert(
          { enrollment_id: enrollment.id, day: data.day },
          { onConflict: "enrollment_id,day", ignoreDuplicates: true },
        );
      if (error) throw new Error("Não foi possível marcar a leitura.");
    } else {
      const { error } = await context.supabase
        .from("plan_completions")
        .delete()
        .eq("enrollment_id", enrollment.id)
        .eq("day", data.day);
      if (error) throw new Error("Não foi possível desfazer a conclusão.");
    }
    return { completed: data.completed };
  });
