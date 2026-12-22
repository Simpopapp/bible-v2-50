import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ChevronRight, Search, X } from "lucide-react";

import { RouteNotFound } from "@/components/route-states";
import { bibleBooks, findBooks, type BibleBook, type Testament } from "@/lib/bible";

interface LibrarySearch {
  q?: string | undefined;
  testamento?: Testament | undefined;
}

export const Route = createFileRoute("/biblia/")({
  validateSearch: (search: Record<string, unknown>): LibrarySearch => ({
    q: typeof search["q"] === "string" ? search["q"] : undefined,
    testamento:
      search["testamento"] === "old" || search["testamento"] === "new"
        ? search["testamento"]
        : undefined,
  }),
  head: () => ({
    meta: [
      { title: "A Bíblia completa — Selah" },
      {
        name: "description",
        content: "Explore os 66 livros da Bíblia Livre, do Antigo ao Novo Testamento.",
      },
      { property: "og:title", content: "A Bíblia completa — Selah" },
      { property: "og:description", content: "Escolha um livro e comece a ler a Bíblia Livre." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BibleLibraryPage,
  notFoundComponent: RouteNotFound,
});

function BibleLibraryPage() {
  const { q = "", testamento } = Route.useSearch();
  const navigate = Route.useNavigate();
  const matchingBooks = findBooks(q).filter((book) => !testamento || book.testament === testamento);
  const oldBooks = matchingBooks.filter((book) => book.testament === "old");
  const newBooks = matchingBooks.filter((book) => book.testament === "new");

  const setQuery = (value: string) => {
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, q: value || undefined }),
      replace: true,
    });
  };
  const setTestament = (value: Testament | undefined) => {
    void navigate({ to: ".", search: (previous) => ({ ...previous, testamento: value }) });
  };

  return (
    <div className="page-container py-8 sm:py-10 lg:py-12">
      <header className="max-w-2xl">
        <p className="eyebrow text-gold">De Gênesis a Apocalipse</p>
        <h1 className="mt-3 font-serif text-5xl tracking-[-0.035em]">
          A Bíblia inteira, ao seu alcance.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Escolha um livro para abrir o primeiro capítulo. São 66 livros e 1.189 capítulos na Bíblia
          Livre.
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-xs sm:flex-row sm:items-center">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Filtrar livros</span>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={q}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filtrar por livro ou abreviação…"
            className="h-11 w-full rounded-xl border border-input bg-background pl-10 pr-12 text-sm text-foreground placeholder:text-muted-foreground"
          />
          {q && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-0.5 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-muted-foreground hover:bg-accent"
              aria-label="Limpar filtro de livros"
            >
              <X className="size-4" />
            </button>
          )}
        </label>
        <div className="flex rounded-xl bg-muted p-1" aria-label="Filtrar por testamento">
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
              aria-pressed={testamento === value || (!testamento && !value)}
              className={`h-11 flex-1 cursor-pointer rounded-lg px-3 text-xs font-semibold transition-colors sm:h-9 sm:flex-none ${testamento === value || (!testamento && !value) ? "bg-card text-primary shadow-xs" : "text-muted-foreground hover:text-foreground"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 text-xs text-muted-foreground" aria-live="polite">
        {matchingBooks.length}{" "}
        {matchingBooks.length === 1 ? "livro encontrado" : "livros encontrados"}
      </p>

      {matchingBooks.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border py-20 text-center">
          <BookOpen className="mx-auto size-8 text-gold" strokeWidth={1.4} />
          <h2 className="mt-4 font-serif text-2xl">Nenhum livro com esse nome</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tente outro nome ou limpe os filtros.
          </p>
          <button
            type="button"
            onClick={() => void navigate({ to: ".", search: {} })}
            className="mt-5 cursor-pointer rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="mt-3 space-y-10">
          {!testamento || testamento === "old" ? (
            <BookSection
              title="Antigo Testamento"
              subtitle="39 livros · 929 capítulos"
              books={oldBooks}
            />
          ) : null}
          {!testamento || testamento === "new" ? (
            <BookSection
              title="Novo Testamento"
              subtitle="27 livros · 260 capítulos"
              books={newBooks}
            />
          ) : null}
        </div>
      )}
    </div>
  );
}

function BookSection({
  title,
  subtitle,
  books,
}: {
  title: string;
  subtitle: string;
  books: BibleBook[];
}) {
  if (books.length === 0) return null;
  return (
    <section aria-labelledby={`section-${title}`}>
      <div className="mb-4 flex items-end justify-between border-b border-border pb-3">
        <h2 id={`section-${title}`} className="font-serif text-2xl">
          {title}
        </h2>
        <p className="hidden text-xs text-muted-foreground sm:block">{subtitle}</p>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
        {books.map((book) => (
          <Link
            key={book.id}
            to="/biblia/$livro/$capitulo"
            params={{ livro: book.slug, capitulo: "1" }}
            className="group flex min-w-0 items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary font-serif text-sm font-semibold text-primary">
              {book.abbreviation}
            </span>
            <span className="min-w-0 flex-1">
              <strong className="block truncate font-serif text-lg font-semibold">
                {book.name}
              </strong>
              <span className="mt-0.5 block text-[0.7rem] text-muted-foreground">
                {book.chapters} {book.chapters === 1 ? "capítulo" : "capítulos"}
              </span>
            </span>
            <ChevronRight
              className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
              aria-hidden="true"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
