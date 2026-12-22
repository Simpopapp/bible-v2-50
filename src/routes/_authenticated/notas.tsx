import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  Bookmark,
  BookOpen,
  Check,
  FileText,
  Highlighter,
  Loader2,
  MoreHorizontal,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { RouteError } from "@/components/route-states";
import { NoteEditor } from "@/components/study/note-editor";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";
import { formatReference } from "@/lib/bible";
import { studyLibraryQueryOptions } from "@/lib/study-queries";
import {
  deleteNote,
  removeHighlight,
  toggleBookmark,
  type SavedVerse,
  type StudyNote,
} from "@/lib/study.functions";

type StudyTab = "notas" | "favoritos" | "destaques";

export const Route = createFileRoute("/_authenticated/notas")({
  validateSearch: (search): { aba?: StudyTab } => {
    const value = search["aba"];
    return value === "favoritos" || value === "destaques" || value === "notas"
      ? { aba: value }
      : {};
  },
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(studyLibraryQueryOptions(context.authUserId)),
  head: () => ({
    meta: [
      { title: "Meu estudo — Selah" },
      {
        name: "description",
        content: "Suas anotações, passagens favoritas e destaques em um só lugar.",
      },
      { property: "og:title", content: "Meu estudo — Selah" },
      { property: "og:description", content: "Seu espaço pessoal de estudo bíblico." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  errorComponent: RouteError,
  component: StudyPage,
});

function StudyPage() {
  const { user } = useAuth();
  const { aba = "notas" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const queryClient = useQueryClient();
  const { data } = useSuspenseQuery(studyLibraryQueryOptions(user?.id ?? ""));
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<StudyNote | null>(null);
  const deleteNoteFn = useServerFn(deleteNote);
  const toggleBookmarkFn = useServerFn(toggleBookmark);
  const removeHighlightFn = useServerFn(removeHighlight);
  const invalidate = () => void queryClient.invalidateQueries({ queryKey: ["study"] });
  const deleteMutation = useMutation({
    mutationFn: deleteNoteFn,
    onSuccess: () => {
      invalidate();
      toast.success("Anotação excluída");
    },
  });
  const bookmarkMutation = useMutation({
    mutationFn: toggleBookmarkFn,
    onSuccess: () => {
      invalidate();
      toast.success("Favorito removido");
    },
  });
  const highlightMutation = useMutation({
    mutationFn: removeHighlightFn,
    onSuccess: () => {
      invalidate();
      toast.success("Destaque removido");
    },
  });

  const edit = (note: StudyNote) => {
    setEditingNote(note);
    setEditorOpen(true);
  };

  return (
    <div className="page-container py-8 sm:py-10">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-gold">Sua jornada, suas descobertas</p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl">Meu estudo</h1>
          <p className="mt-3 text-muted-foreground">
            Um lugar tranquilo para guardar o que a Palavra revelou a você.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingNote(null);
            setEditorOpen(true);
          }}
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 self-start rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 sm:self-auto"
        >
          <Plus className="size-4" /> Nova anotação
        </button>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
        <SummaryCard
          icon={FileText}
          value={data.notes.length}
          label={data.notes.length === 1 ? "anotação" : "anotações"}
        />
        <SummaryCard
          icon={Bookmark}
          value={data.bookmarks.length}
          label={data.bookmarks.length === 1 ? "favorito" : "favoritos"}
        />
        <SummaryCard
          icon={Highlighter}
          value={data.highlights.length}
          label={data.highlights.length === 1 ? "destaque" : "destaques"}
        />
      </div>

      <Tabs
        value={aba}
        onValueChange={(value) =>
          void navigate({
            to: ".",
            search: (previous) => ({ ...previous, aba: value as StudyTab }),
            replace: true,
          })
        }
        className="mt-9"
      >
        <TabsList className="grid h-12 w-full grid-cols-3 rounded-xl sm:w-[420px]">
          <TabsTrigger value="notas" className="rounded-lg">
            Anotações
          </TabsTrigger>
          <TabsTrigger value="favoritos" className="rounded-lg">
            Favoritos
          </TabsTrigger>
          <TabsTrigger value="destaques" className="rounded-lg">
            Destaques
          </TabsTrigger>
        </TabsList>
        <TabsContent value="notas" className="mt-6">
          {data.notes.length === 0 ? (
            <EmptyState type="notes" />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {data.notes.map((note) => (
                <article key={note.id} className="paper-card flex flex-col p-5">
                  <div className="flex items-start gap-3">
                    <div className="min-w-0 flex-1">
                      {note.verse && (
                        <Link
                          to="/biblia/$livro/$capitulo"
                          params={{
                            livro: note.verse.book.slug,
                            capitulo: String(note.verse.chapter),
                          }}
                          hash={`versiculo-${note.verse.verse}`}
                          className="text-xs font-semibold text-primary hover:underline"
                        >
                          {formatReference(note.verse.book, note.verse.chapter, note.verse.verse)}
                        </Link>
                      )}
                      <h2 className="mt-1 font-serif text-xl leading-snug">
                        {note.title || "Anotação sem título"}
                      </h2>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          type="button"
                          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg text-muted-foreground hover:bg-accent sm:size-8"
                          aria-label={`Opções da anotação ${note.title || "sem título"}`}
                        >
                          <MoreHorizontal className="size-4" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="rounded-xl">
                        <DropdownMenuItem className="cursor-pointer" onSelect={() => edit(note)}>
                          <Pencil /> Editar
                        </DropdownMenuItem>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <DropdownMenuItem
                              className="cursor-pointer text-destructive"
                              onSelect={(event) => event.preventDefault()}
                            >
                              <Trash2 /> Excluir
                            </DropdownMenuItem>
                          </AlertDialogTrigger>
                          <AlertDialogContent className="rounded-2xl">
                            <AlertDialogHeader>
                              <AlertDialogTitle>Excluir esta anotação?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Esta ação não pode ser desfeita. O versículo bíblico permanecerá
                                intacto.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel className="cursor-pointer rounded-xl">
                                Cancelar
                              </AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => deleteMutation.mutate({ data: { id: note.id } })}
                                className="cursor-pointer rounded-xl bg-destructive text-white hover:bg-destructive/90"
                              >
                                Excluir anotação
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <p className="mt-4 line-clamp-5 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                    {note.content}
                  </p>
                  <time
                    className="mt-auto pt-5 text-xs text-muted-foreground/70"
                    dateTime={note.updatedAt}
                  >
                    Atualizada em{" "}
                    {new Intl.DateTimeFormat("pt-BR", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    }).format(new Date(note.updatedAt))}
                  </time>
                </article>
              ))}
            </div>
          )}
        </TabsContent>
        <TabsContent value="favoritos" className="mt-6">
          {data.bookmarks.length === 0 ? (
            <EmptyState type="bookmarks" />
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {data.bookmarks.map((saved) => (
                <SavedVerseCard
                  key={saved.id}
                  saved={saved}
                  onRemove={() => bookmarkMutation.mutate({ data: { verseId: saved.verse.id } })}
                  removing={bookmarkMutation.isPending}
                />
              ))}
            </div>
          )}
        </TabsContent>
        <TabsContent value="destaques" className="mt-6">
          {data.highlights.length === 0 ? (
            <EmptyState type="highlights" />
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {data.highlights.map((saved) => (
                <SavedVerseCard
                  key={saved.id}
                  saved={saved}
                  onRemove={() => highlightMutation.mutate({ data: { verseId: saved.verse.id } })}
                  removing={highlightMutation.isPending}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
      <NoteEditor open={editorOpen} onOpenChange={setEditorOpen} note={editingNote} verse={null} />
    </div>
  );
}

function SummaryCard({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof FileText;
  value: number;
  label: string;
}) {
  return (
    <div className="paper-card p-4 sm:p-5">
      <Icon className="size-4 text-gold" />
      <p className="mt-3 font-serif text-3xl">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function SavedVerseCard({
  saved,
  onRemove,
  removing,
}: {
  saved: SavedVerse;
  onRemove: () => void;
  removing: boolean;
}) {
  return (
    <article className={`paper-card p-5 ${saved.color ? `highlight-${saved.color}` : ""}`}>
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/biblia/$livro/$capitulo"
          params={{ livro: saved.verse.book.slug, capitulo: String(saved.verse.chapter) }}
          hash={`versiculo-${saved.verse.verse}`}
          className="text-sm font-semibold text-primary hover:underline"
        >
          {formatReference(saved.verse.book, saved.verse.chapter, saved.verse.verse)}
        </Link>
        <button
          type="button"
          onClick={onRemove}
          disabled={removing}
          className="grid size-11 cursor-pointer place-items-center rounded-lg text-muted-foreground hover:bg-background/60 hover:text-destructive sm:size-8"
          aria-label={`Remover ${formatReference(saved.verse.book, saved.verse.chapter, saved.verse.verse)}`}
        >
          {removing ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
        </button>
      </div>
      <p className="mt-3 font-serif text-lg leading-relaxed">“{saved.verse.text}”</p>
      <Link
        to="/biblia/$livro/$capitulo"
        params={{ livro: saved.verse.book.slug, capitulo: String(saved.verse.chapter) }}
        hash={`versiculo-${saved.verse.verse}`}
        className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
      >
        Ler no contexto <BookOpen className="size-3.5" />
      </Link>
    </article>
  );
}

function EmptyState({ type }: { type: "notes" | "bookmarks" | "highlights" }) {
  const content = {
    notes: {
      title: "Suas ideias têm um lugar aqui.",
      description: "Crie uma anotação livre ou abra um versículo para escrever sobre ele.",
      action: "Explorar a Bíblia",
    },
    bookmarks: {
      title: "Nenhum favorito ainda.",
      description: "Use o menu ao lado de um versículo para guardar passagens que quer revisitar.",
      action: "Encontrar uma passagem",
    },
    highlights: {
      title: "Nenhum destaque ainda.",
      description: "Durante a leitura, escolha uma cor no menu do versículo para marcar o texto.",
      action: "Começar a ler",
    },
  }[type];
  return (
    <div className="rounded-3xl border border-dashed border-border px-6 py-14 text-center">
      <Check className="mx-auto size-7 text-gold" />
      <h2 className="mt-4 font-serif text-2xl">{content.title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
        {content.description}
      </p>
      <Link
        to="/biblia"
        className="mt-6 inline-flex h-10 items-center rounded-xl border border-border px-4 text-sm font-medium hover:bg-accent"
      >
        {content.action}
      </Link>
    </div>
  );
}
