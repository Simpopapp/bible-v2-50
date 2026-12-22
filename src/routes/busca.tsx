import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, BookOpen, Search as SearchIcon, X } from "lucide-react";
import { useState } from "react";

import { RouteError, RouteNotFound } from "@/components/route-states";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { bibleBooks, formatReference, type Testament } from "@/lib/bible";
import { bibleSearchQueryOptions } from "@/lib/queries";

interface BibleSearchParams {
  q?: string | undefined;
  testamento?: Testament | undefined;
  livro?: number | undefined;
}

export const Route = createFileRoute("/busca")({
  validateSearch: (search: Record<string, unknown>): BibleSearchParams => {
    const rawBook = Number(search["livro"]);
    return {
      q: typeof search["q"] === "string" ? search["q"] : undefined,
      testamento:
        search["testamento"] === "old" || search["testamento"] === "new"
          ? search["testamento"]
          : undefined,
      livro: Number.isInteger(rawBook) && rawBook >= 1 && rawBook <= 66 ? rawBook : undefined,
    };
  },
  loaderDeps: ({ search }) => ({
    q: search.q ?? "",
    testament: search.testamento,
    bookId: search.livro,
  }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(bibleSearchQueryOptions(deps)),
  head: () => ({
    meta: [
      { title: "Buscar na Bíblia — Selah" },
      {
        name: "description",
        content: "Encontre palavras e passagens em todos os livros da Bíblia Livre.",
      },
      { property: "og:title", content: "Buscar na Bíblia — Selah" },
      {
        property: "og:description",
        content: "Busque em toda a Bíblia Livre e abra cada passagem em seu contexto.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BibleSearchPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function BibleSearchPage() {
  const { q = "", testamento, livro } = Route.useSearch();
  const { data } = useSuspenseQuery(
    bibleSearchQueryOptions({ q, testament: testamento, bookId: livro }),
  );
  const navigate = Route.useNavigate();
  const availableBooks = bibleBooks.filter((book) => !testamento || book.testament === testamento);

  const setTestament = (value: Testament | undefined) => {
    const selectedBook = bibleBooks.find((book) => book.id === livro);
    void navigate({
      to: ".",
      search: (previous) => ({
        ...previous,
        testamento: value,
        livro: selectedBook && (!value || selectedBook.testament === value) ? livro : undefined,
      }),
    });
  };

  return (
    <div className="page-container py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-4xl">
        <header className="text-center">
          <p className="eyebrow text-gold">31.102 versículos para explorar</p>
          <h1 className="mt-3 font-serif text-5xl tracking-[-0.035em]">Encontre uma palavra.</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Busque em toda a Bíblia Livre. Maiúsculas, minúsculas e acentos não fazem diferença.
          </p>
        </header>

        <SearchForm
          key={q}
          initialQuery={q}
          onSearch={(value) =>
            void navigate({
              to: ".",
              search: (previous) => ({ ...previous, q: value || undefined }),
            })
          }
        />

        {!q && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-muted-foreground">Experimente:</span>
            {["amor", "esperança", "luz", "paz"].map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => void navigate({ to: ".", search: { q: term } })}
                className="cursor-pointer rounded-full border border-border bg-card px-3 py-1.5 font-medium text-primary hover:bg-accent"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex rounded-xl bg-muted p-1" aria-label="Filtrar busca por testamento">
            {(
              [
                [undefined, "Todos"],
                ["old", "Antigo"],
                ["new", "Novo"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={label}
                type="button"
                onClick={() => setTestament(value)}
                aria-pressed={testamento === value || (!value && !testamento)}
                className={`h-11 flex-1 cursor-pointer rounded-lg px-3 text-xs font-semibold sm:h-9 ${testamento === value || (!value && !testamento) ? "bg-card text-primary shadow-xs" : "text-muted-foreground"}`}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="sm:w-64">
            <span className="sr-only">Filtrar por livro</span>
            <Select
              value={livro ? String(livro) : "all"}
              onValueChange={(value) =>
                void navigate({
                  to: ".",
                  search: (previous) => ({
                    ...previous,
                    livro: value === "all" ? undefined : Number(value),
                  }),
                })
              }
            >
              <SelectTrigger className="h-10 rounded-xl bg-card text-xs">
                <SelectValue placeholder="Todos os livros" />
              </SelectTrigger>
              <SelectContent className="max-h-80">
                <SelectItem value="all">Todos os livros</SelectItem>
                {availableBooks.map((book) => (
                  <SelectItem key={book.id} value={String(book.id)}>
                    {book.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </label>
        </div>

        <section className="mt-6" aria-live="polite" aria-label="Resultados da busca">
          {!q || q.trim().length < 2 ? (
            <div className="py-16 text-center">
              <BookOpen className="mx-auto size-9 text-gold" strokeWidth={1.3} />
              <h2 className="mt-4 font-serif text-2xl">O que você quer encontrar?</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Digite pelo menos duas letras para começar.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">{data.total}</strong>{" "}
                  {data.total === 1 ? "passagem encontrada" : "passagens encontradas"} para “{q}”
                </p>
                {(testamento || livro) && (
                  <button
                    type="button"
                    onClick={() => void navigate({ to: ".", search: { q } })}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    <X className="size-3.5" /> Limpar filtros
                  </button>
                )}
              </div>
              {data.results.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border py-16 text-center">
                  <SearchIcon className="mx-auto size-8 text-gold" strokeWidth={1.4} />
                  <h2 className="mt-4 font-serif text-2xl">Nenhuma passagem encontrada</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Tente uma palavra mais curta ou remova os filtros.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {data.results.map((result) => (
                    <Link
                      key={result.id}
                      to="/biblia/$livro/$capitulo"
                      params={{ livro: result.book.slug, capitulo: String(result.chapter) }}
                      hash={`versiculo-${result.verse}`}
                      className="group block rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/25 hover:shadow-md sm:p-6"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <p className="text-xs font-semibold text-primary">
                          {formatReference(result.book, result.chapter, result.verse)}
                        </p>
                        <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                      </div>
                      <p className="mt-3 font-serif text-lg leading-relaxed text-card-foreground">
                        {result.text}
                      </p>
                      <p className="mt-3 text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                        {result.book.testament === "old" ? "Antigo Testamento" : "Novo Testamento"}
                      </p>
                    </Link>
                  ))}
                  {data.total > data.results.length && (
                    <p className="py-4 text-center text-xs leading-relaxed text-muted-foreground">
                      Mostrando as primeiras {data.results.length} passagens. Use os filtros por
                      testamento ou livro para refinar.
                    </p>
                  )}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}

function SearchForm({
  initialQuery,
  onSearch,
}: {
  initialQuery: string;
  onSearch: (value: string) => void;
}) {
  const [draft, setDraft] = useState(initialQuery);
  return (
    <form
      className="relative mt-8"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(draft.trim());
      }}
    >
      <label htmlFor="bible-search" className="sr-only">
        Buscar palavra ou expressão na Bíblia
      </label>
      <SearchIcon className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
      <input
        id="bible-search"
        type="search"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Digite uma palavra ou expressão…"
        className="h-14 w-full rounded-2xl border border-border bg-card pl-13 pr-32 text-base shadow-sm placeholder:text-muted-foreground sm:h-16 sm:text-lg"
      />
      <button
        type="submit"
        className="absolute right-2 top-1/2 h-11 -translate-y-1/2 cursor-pointer rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 sm:h-12 sm:px-6"
      >
        Buscar
      </button>
    </form>
  );
}
