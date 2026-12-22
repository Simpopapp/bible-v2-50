import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  ALargeSmall,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Highlighter,
  MoreHorizontal,
  NotebookPen,
  Share2,
  Trash2,
  Type,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { RouteError, RouteNotFound } from "@/components/route-states";
import { NoteEditor } from "@/components/study/note-editor";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/hooks/use-auth";
import { useReadingPreferences } from "@/hooks/use-reading-preferences";
import {
  bibleBooks,
  formatReference,
  getBook,
  getChapterNavigation,
  type BibleBook,
} from "@/lib/bible";
import { chapterQueryOptions } from "@/lib/queries";
import { chapterStudyQueryOptions } from "@/lib/study-queries";
import {
  removeHighlight,
  saveReadingProgress,
  setHighlight,
  toggleBookmark,
  type VerseTarget,
} from "@/lib/study.functions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/biblia/$livro/$capitulo")({
  loader: ({ context, params }) => {
    const chapter = Number(params.capitulo);
    const book = getBook(params.livro);
    if (!book || !Number.isInteger(chapter) || chapter < 1 || chapter > book.chapters)
      throw notFound();
    return context.queryClient.ensureQueryData(chapterQueryOptions(params.livro, chapter));
  },
  head: ({ params }) => {
    const book = getBook(params.livro);
    const title = book
      ? `${book.name} ${params.capitulo} — Bíblia Livre | Selah`
      : "Leitura bíblica — Selah";
    const description = book
      ? `Leia ${book.name}, capítulo ${params.capitulo}, na Bíblia Livre.`
      : "Leitura da Bíblia Livre no Selah.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: BibleReaderPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function BibleReaderPage() {
  const params = Route.useParams();
  const chapterNumber = Number(params.capitulo);
  const { data } = useSuspenseQuery(chapterQueryOptions(params.livro, chapterNumber));
  if (!data) throw notFound();
  const { book, chapter, verses } = data;
  const navigation = getChapterNavigation(book.slug, chapter);
  const navigate = Route.useNavigate();
  const preferences = useReadingPreferences();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [noteVerse, setNoteVerse] = useState<VerseTarget | null>(null);
  const { data: study } = useQuery({
    ...chapterStudyQueryOptions(book.id, chapter, user?.id ?? "anonymous"),
    enabled: Boolean(user),
  });
  const bookmarked = new Set(study?.bookmarkedVerseIds ?? []);
  const highlightColors = new Map(
    study?.highlights.map((item) => [item.verseId, item.color]) ?? [],
  );
  const invalidateStudy = () => void queryClient.invalidateQueries({ queryKey: ["study"] });
  const toggleBookmarkFn = useServerFn(toggleBookmark);
  const setHighlightFn = useServerFn(setHighlight);
  const removeHighlightFn = useServerFn(removeHighlight);
  const saveProgressFn = useServerFn(saveReadingProgress);
  const bookmarkMutation = useMutation({
    mutationFn: toggleBookmarkFn,
    onSuccess: (result) => {
      invalidateStudy();
      toast.success(result.saved ? "Versículo favoritado" : "Favorito removido");
    },
    onError: (error) => toast.error(error.message),
  });
  const highlightMutation = useMutation({
    mutationFn: setHighlightFn,
    onSuccess: () => {
      invalidateStudy();
      toast.success("Destaque salvo");
    },
    onError: (error) => toast.error(error.message),
  });
  const removeHighlightMutation = useMutation({
    mutationFn: removeHighlightFn,
    onSuccess: () => {
      invalidateStudy();
      toast.success("Destaque removido");
    },
    onError: (error) => toast.error(error.message),
  });
  const progressMutation = useMutation({
    mutationFn: saveProgressFn,
    onSuccess: () =>
      void queryClient.invalidateQueries({ queryKey: ["study", "reading-progress"] }),
  });
  const { mutate: saveProgress } = progressMutation;
  const userId = user?.id;

  useEffect(() => {
    if (userId) saveProgress({ data: { bookId: book.id, chapter } });
  }, [book.id, chapter, saveProgress, userId]);

  const requireAccount = () => {
    if (user) return true;
    void navigate({ to: "/entrar" });
    return false;
  };

  return (
    <div className="page-container py-6 sm:py-8 lg:py-10">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/biblia"
          className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="size-3.5" /> Biblioteca
        </Link>

        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/estudo"
            search={{ livro: book.slug, capitulo: chapter }}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border bg-card px-4 text-xs font-semibold text-primary hover:bg-accent"
          >
            <NotebookPen className="size-4" /> Estudar este capítulo
          </Link>
          <Link
            to="/paralelos"
            search={{ livroA: book.slug, capA: chapter, livroB: "joao", capB: 1 }}
            className="inline-flex min-h-11 items-center rounded-xl border bg-card px-4 text-xs font-semibold text-primary hover:bg-accent"
          >
            Comparar com outra passagem
          </Link>
        </div>

        <header className="mt-5 rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_110px] gap-3">
              <label>
                <span className="sr-only">Livro</span>
                <Select
                  value={book.slug}
                  onValueChange={(slug) =>
                    void navigate({
                      to: "/biblia/$livro/$capitulo",
                      params: { livro: slug, capitulo: "1" },
                    })
                  }
                >
                  <SelectTrigger className="h-11 w-full rounded-xl bg-background font-serif text-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="max-h-80">
                    {bibleBooks.map((item) => (
                      <SelectItem key={item.id} value={item.slug}>
                        {item.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </label>
              <label>
                <span className="sr-only">Capítulo</span>
                <Select
                  value={String(chapter)}
                  onValueChange={(value) =>
                    void navigate({
                      to: "/biblia/$livro/$capitulo",
                      params: { livro: book.slug, capitulo: value },
                    })
                  }
                >
                  <SelectTrigger className="h-11 w-full rounded-xl bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="max-h-80">
                    {Array.from({ length: book.chapters }, (_, index) => index + 1).map((item) => (
                      <SelectItem key={item} value={String(item)}>
                        Cap. {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </label>
            </div>
            <div className="flex items-center gap-2">
              <NavigationLink direction="previous" target={navigation.previous} />
              <NavigationLink direction="next" target={navigation.next} />
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 text-xs font-semibold text-muted-foreground hover:bg-accent hover:text-foreground"
                    aria-label="Aparência da leitura"
                  >
                    <Type className="size-4" /> <span className="hidden sm:inline">Aparência</span>
                  </button>
                </DialogTrigger>
                <DialogContent className="rounded-2xl sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="font-serif text-2xl">Aparência da leitura</DialogTitle>
                    <DialogDescription>
                      Ajuste o texto para ficar confortável para você.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6 py-2">
                    <div>
                      <div className="flex items-center justify-between text-sm font-medium">
                        <span>Tamanho do texto</span>
                        <span className="text-muted-foreground">{preferences.fontSize}px</span>
                      </div>
                      <div className="mt-3 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => preferences.setFontSize(preferences.fontSize - 1)}
                          disabled={preferences.fontSize <= 17}
                          className="h-10 cursor-pointer rounded-lg border border-border px-4 disabled:opacity-40"
                          aria-label="Reduzir texto"
                        >
                          A−
                        </button>
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${((preferences.fontSize - 17) / 15) * 100}%` }}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => preferences.setFontSize(preferences.fontSize + 1)}
                          disabled={preferences.fontSize >= 32}
                          className="h-10 cursor-pointer rounded-lg border border-border px-4 disabled:opacity-40"
                          aria-label="Aumentar texto"
                        >
                          A+
                        </button>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Tipo de letra</p>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {(["serif", "sans"] as const).map((family) => (
                          <button
                            key={family}
                            type="button"
                            onClick={() => preferences.setFontFamily(family)}
                            className={cn(
                              "flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border text-base",
                              preferences.fontFamily === family
                                ? "border-primary bg-accent text-primary"
                                : "border-border",
                              family === "serif" ? "font-serif" : "font-sans",
                            )}
                          >
                            {family === "serif" ? "Serifada" : "Sem serifa"}
                            {preferences.fontFamily === family && <Check className="size-4" />}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Espaço entre linhas</p>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {[
                          { value: 1.6, label: "Compacto" },
                          { value: 1.9, label: "Confortável" },
                        ].map((option) => (
                          <button
                            key={option.label}
                            type="button"
                            onClick={() => preferences.setLineHeight(option.value)}
                            className={cn(
                              "h-11 cursor-pointer rounded-xl border text-sm",
                              preferences.lineHeight === option.value
                                ? "border-primary bg-accent text-primary"
                                : "border-border",
                            )}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="rounded-xl bg-muted p-3 text-xs leading-relaxed text-muted-foreground">
                      <ALargeSmall className="mr-2 inline size-4" />
                      Suas escolhas visuais ficam salvas neste dispositivo.
                    </p>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </header>

        <article className="paper-card mt-5 rounded-[1.5rem] px-5 py-8 sm:px-10 sm:py-12 lg:px-16">
          <div className="border-b border-border pb-7 text-center">
            <p className="eyebrow text-gold">
              {book.testament === "old" ? "Antigo Testamento" : "Novo Testamento"} · Bíblia Livre
            </p>
            <h1 className="mt-3 font-serif text-5xl tracking-[-0.035em]">
              {book.name} <span className="text-gold">{chapter}</span>
            </h1>
            <p className="mt-3 text-xs text-muted-foreground">
              Capítulo {chapter} de {book.chapters} · {verses.length} versículos
            </p>
          </div>

          <div
            className={cn(
              "mx-auto mt-8 max-w-[44rem]",
              preferences.fontFamily === "serif" ? "font-serif" : "font-sans",
            )}
            style={{ fontSize: `${preferences.fontSize}px`, lineHeight: preferences.lineHeight }}
          >
            {verses.map((verse) => {
              const highlight = highlightColors.get(verse.id);
              const isBookmarked = bookmarked.has(verse.id);
              return (
                <div
                  key={verse.id}
                  id={`versiculo-${verse.verse}`}
                  className={cn(
                    "reader-verse group relative py-1.5 pr-1 sm:pr-8",
                    highlight && `highlight-${highlight}`,
                  )}
                >
                  {verse.intro && (
                    <p className="mb-5 mt-2 border-l-2 border-gold pl-4 font-sans text-[0.68em] italic leading-relaxed text-muted-foreground">
                      {verse.intro}
                    </p>
                  )}
                  <p className="inline">
                    <sup
                      className="mr-2 select-none font-sans text-[0.5em] font-semibold text-gold"
                      aria-label={`Versículo ${verse.verse}`}
                    >
                      {verse.verse}
                    </sup>
                    <span>{verse.text}</span>
                    {isBookmarked && (
                      <Bookmark
                        className="ml-2 inline size-[0.65em] fill-gold text-gold"
                        aria-label="Versículo favoritado"
                      />
                    )}
                  </p>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        className="ml-1 inline-grid size-11 cursor-pointer place-items-center rounded-full align-middle text-muted-foreground transition-opacity hover:bg-accent hover:text-primary sm:absolute sm:right-0 sm:top-2 sm:size-8 sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100"
                        aria-label={`Ações para ${formatReference(book, chapter, verse.verse)}`}
                      >
                        <MoreHorizontal className="size-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 rounded-xl">
                      <DropdownMenuItem
                        className="cursor-pointer"
                        onSelect={() => void copyVerse(book, chapter, verse.verse, verse.text)}
                      >
                        <Copy className="size-4" /> Copiar versículo
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="cursor-pointer"
                        onSelect={() => void shareVerse(book, chapter, verse.verse, verse.text)}
                      >
                        <Share2 className="size-4" /> Compartilhar
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="cursor-pointer"
                        onSelect={() => {
                          if (requireAccount())
                            bookmarkMutation.mutate({ data: { verseId: verse.id } });
                        }}
                      >
                        <Bookmark className={cn("size-4", isBookmarked && "fill-gold text-gold")} />{" "}
                        {isBookmarked ? "Remover favorito" : "Favoritar"}
                      </DropdownMenuItem>
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger className="cursor-pointer">
                          <Highlighter className="size-4" /> Destacar
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="rounded-xl">
                          {(
                            [
                              ["amber", "Dourado"],
                              ["sage", "Verde"],
                              ["rose", "Rosa"],
                              ["sky", "Azul"],
                            ] as const
                          ).map(([color, label]) => (
                            <DropdownMenuItem
                              key={color}
                              className="cursor-pointer"
                              onSelect={() => {
                                if (requireAccount())
                                  highlightMutation.mutate({ data: { verseId: verse.id, color } });
                              }}
                            >
                              <span className={`size-3 rounded-full highlight-${color}`} /> {label}
                              {highlight === color && <Check className="ml-auto size-4" />}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      {highlight && (
                        <DropdownMenuItem
                          className="cursor-pointer"
                          onSelect={() =>
                            removeHighlightMutation.mutate({ data: { verseId: verse.id } })
                          }
                        >
                          <Trash2 className="size-4" /> Remover destaque
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem
                        className="cursor-pointer"
                        onSelect={() => {
                          if (requireAccount())
                            setNoteVerse({
                              id: verse.id,
                              book,
                              chapter,
                              verse: verse.verse,
                              text: verse.text,
                            });
                        }}
                      >
                        <NotebookPen className="size-4" /> Anotar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-border pt-6">
            <ChapterLink direction="previous" target={navigation.previous} />
            <span className="hidden text-xs text-muted-foreground sm:block">
              {book.name} {chapter}
            </span>
            <ChapterLink direction="next" target={navigation.next} />
          </div>
        </article>
      </div>
      <NoteEditor
        open={noteVerse !== null}
        onOpenChange={(open) => {
          if (!open) setNoteVerse(null);
        }}
        note={null}
        verse={noteVerse}
      />
    </div>
  );
}

function NavigationLink({
  direction,
  target,
}: {
  direction: "previous" | "next";
  target: { slug: string; chapter: number } | null;
}) {
  const label = direction === "previous" ? "Capítulo anterior" : "Próximo capítulo";
  if (!target)
    return (
      <button
        type="button"
        disabled
        className="grid size-11 place-items-center rounded-xl border border-border text-muted-foreground opacity-35 sm:size-10"
        aria-label={label}
      >
        {direction === "previous" ? (
          <ChevronLeft className="size-4" />
        ) : (
          <ChevronRight className="size-4" />
        )}
      </button>
    );
  return (
    <Link
      to="/biblia/$livro/$capitulo"
      params={{ livro: target.slug, capitulo: String(target.chapter) }}
      className="grid size-11 place-items-center rounded-xl border border-border bg-background text-muted-foreground hover:bg-accent hover:text-primary sm:size-10"
      aria-label={label}
    >
      {direction === "previous" ? (
        <ChevronLeft className="size-4" />
      ) : (
        <ChevronRight className="size-4" />
      )}
    </Link>
  );
}

function ChapterLink({
  direction,
  target,
}: {
  direction: "previous" | "next";
  target: { slug: string; chapter: number } | null;
}) {
  if (!target) return <span className="w-28" />;
  const targetBook = getBook(target.slug)!;
  return (
    <Link
      to="/biblia/$livro/$capitulo"
      params={{ livro: target.slug, capitulo: String(target.chapter) }}
      className={cn(
        "group inline-flex max-w-44 items-center gap-3 text-sm font-semibold text-primary",
        direction === "next" && "text-right",
      )}
    >
      {direction === "previous" && (
        <ArrowLeft className="size-4 shrink-0 transition-transform group-hover:-translate-x-1" />
      )}
      <span>
        <span className="block text-[0.62rem] font-medium uppercase tracking-wider text-muted-foreground">
          {direction === "previous" ? "Anterior" : "A seguir"}
        </span>
        {targetBook.name} {target.chapter}
      </span>
      {direction === "next" && (
        <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
      )}
    </Link>
  );
}

async function copyVerse(book: BibleBook, chapter: number, verse: number, text: string) {
  const content = `“${text}” — ${formatReference(book, chapter, verse)} (Bíblia Livre)`;
  try {
    await navigator.clipboard.writeText(content);
    toast.success("Versículo copiado", { description: formatReference(book, chapter, verse) });
  } catch {
    toast.error("Não foi possível copiar", {
      description: "Selecione o texto e copie manualmente.",
    });
  }
}

async function shareVerse(book: BibleBook, chapter: number, verse: number, text: string) {
  const reference = formatReference(book, chapter, verse);
  const url = `${window.location.href.split("#")[0]}#versiculo-${verse}`;
  try {
    if (navigator.share) {
      await navigator.share({
        title: `${reference} — Selah`,
        text: `“${text}” — ${reference}`,
        url,
      });
    } else {
      await navigator.clipboard.writeText(url);
      toast.success("Link copiado", { description: reference });
    }
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") return;
    toast.error("Não foi possível compartilhar agora.");
  }
}
