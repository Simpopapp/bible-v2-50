import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Clock3,
  Library,
  Search,
  Sparkles,
} from "lucide-react";

import { RouteError, RouteNotFound } from "@/components/route-states";
import { useAuth } from "@/hooks/use-auth";
import { dailyVerseQueryOptions } from "@/lib/queries";
import { readingPlans } from "@/lib/plans";
import { readingProgressQueryOptions } from "@/lib/study-queries";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(dailyVerseQueryOptions()),
  head: () => ({
    meta: [
      { title: "Selah — Uma pausa para a Palavra" },
      {
        name: "description",
        content:
          "Leia a Bíblia Livre completa, retome sua jornada e encontre uma palavra para hoje.",
      },
      { property: "og:title", content: "Selah — Uma pausa para a Palavra" },
      {
        property: "og:description",
        content: "A Bíblia Livre completa em uma experiência serena de leitura e estudo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function HomePage() {
  const { data: daily } = useSuspenseQuery(dailyVerseQueryOptions());
  const date = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`${daily.date}T12:00:00Z`));
  const featuredPlan = readingPlans[0]!;
  const { user } = useAuth();
  const { data: progress } = useQuery({
    ...readingProgressQueryOptions(user?.id ?? "anonymous"),
    enabled: Boolean(user),
  });
  const continueBook = progress?.book.slug ?? "joao";
  const continueChapter = progress?.chapter ?? 1;

  return (
    <div className="page-container py-8 sm:py-10 lg:py-12">
      <section className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow text-muted-foreground first-letter:uppercase">{date}</p>
          <h1 className="mt-3 font-serif text-[2.6rem] leading-[1.05] tracking-[-0.035em] sm:text-5xl">
            Uma pausa para a Palavra<span className="text-gold">.</span>
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Leia no seu ritmo, guarde o que tocou você e volte quando quiser.
          </p>
        </div>
        <p className="hidden text-right text-xs leading-relaxed text-muted-foreground md:block">
          Bíblia Livre completa
          <br />
          66 livros · 1.189 capítulos
        </p>
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.8fr)]">
        <article className="relative isolate overflow-hidden rounded-[1.75rem] bg-primary px-6 py-8 text-primary-foreground shadow-lg sm:px-10 sm:py-10">
          <div className="absolute -right-10 -top-20 -z-10 size-72 rounded-full border border-primary-foreground/10" />
          <div className="absolute -right-2 -top-8 -z-10 size-48 rounded-full border border-primary-foreground/10" />
          <span
            className="absolute right-6 top-0 -z-10 font-serif text-[12rem] leading-none text-primary-foreground/5"
            aria-hidden="true"
          >
            “
          </span>
          <div className="flex items-center gap-2 text-gold-light">
            <Sparkles className="size-4" strokeWidth={1.6} aria-hidden="true" />
            <p className="eyebrow">Uma palavra para hoje</p>
          </div>
          <blockquote className="mt-7 max-w-3xl font-serif text-[1.75rem] leading-[1.35] tracking-[-0.015em] sm:text-[2.15rem]">
            “{daily.text}”
          </blockquote>
          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-gold-light">
              {daily.book.name} {daily.chapter}:{daily.verse}
            </p>
            <Link
              to="/biblia/$livro/$capitulo"
              params={{ livro: daily.book.slug, capitulo: String(daily.chapter) }}
              hash={`versiculo-${daily.verse}`}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary-foreground px-5 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5"
            >
              Ler no contexto <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </article>

        <article className="paper-card flex flex-col rounded-[1.75rem] p-6 sm:p-7">
          <div className="flex items-start justify-between">
            <span className="grid size-11 place-items-center rounded-2xl bg-accent text-primary">
              <BookMarked className="size-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="rounded-full bg-secondary px-3 py-1 text-[0.65rem] font-semibold text-secondary-foreground">
              {progress ? "Sua última leitura" : "Bom ponto de partida"}
            </span>
          </div>
          <p className="eyebrow mt-7 text-muted-foreground">
            {progress ? "Continue de onde parou" : "Comece sua jornada"}
          </p>
          <h2 className="mt-2 font-serif text-3xl">
            {progress ? `${progress.book.name} ${progress.chapter}` : "O Evangelho de João"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {progress
              ? "Seu lugar foi guardado. Retome a leitura no capítulo em que você parou."
              : "Conheça a narrativa de Jesus em uma leitura acolhedora, um capítulo de cada vez."}
          </p>
          <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="size-3.5" /> {progress ? "Posição salva" : "21 capítulos"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-3.5" /> No seu ritmo
            </span>
          </div>
          <Link
            to="/biblia/$livro/$capitulo"
            params={{ livro: continueBook, capitulo: String(continueChapter) }}
            className="mt-auto inline-flex h-11 items-center justify-between rounded-xl border border-primary/15 bg-background px-4 pt-0 text-sm font-semibold text-primary transition-colors hover:bg-accent"
          >
            {progress
              ? `Continuar em ${progress.book.name} ${progress.chapter}`
              : "Começar em João 1"}{" "}
            <ChevronRight className="size-4" />
          </Link>
        </article>
      </section>

      <section className="mt-10" aria-labelledby="atalhos-title">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="eyebrow text-gold">Continue explorando</p>
            <h2 id="atalhos-title" className="mt-2 font-serif text-3xl">
              O que você procura?
            </h2>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            {
              to: "/biblia" as const,
              icon: Library,
              title: "Explorar os livros",
              text: "Todos os 66 livros, de Gênesis a Apocalipse.",
            },
            {
              to: "/busca" as const,
              icon: Search,
              title: "Encontrar uma passagem",
              text: "Busque por palavra, tema ou expressão.",
            },
            {
              to: "/planos" as const,
              icon: CalendarDays,
              title: "Criar um ritmo",
              text: "Roteiros curtos para ler com continuidade.",
            },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="paper-card group rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-primary/25"
            >
              <div className="flex items-center justify-between">
                <item.icon className="size-5 text-gold" strokeWidth={1.6} aria-hidden="true" />
                <ArrowRight
                  className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="overflow-hidden rounded-[1.5rem] border border-primary/10 bg-secondary/65 p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-lg">
              <p className="eyebrow text-primary">
                Plano de leitura · {featuredPlan.duration} dias
              </p>
              <h2 className="mt-3 font-serif text-3xl">{featuredPlan.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {featuredPlan.description}
              </p>
              <Link
                to="/planos"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Ver o roteiro completo <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="relative grid size-32 shrink-0 place-items-center self-center rounded-full border-[10px] border-card bg-card/60 shadow-sm sm:size-36">
              <div className="text-center">
                <span className="block font-serif text-4xl leading-none text-primary">21</span>
                <span className="mt-1 block text-[0.6rem] font-semibold uppercase tracking-widest text-muted-foreground">
                  dias
                </span>
              </div>
            </div>
          </div>
        </article>

        <article className="paper-card rounded-[1.5rem] p-6 sm:p-8">
          <p className="eyebrow text-gold">Toda a Escritura</p>
          <h2 className="mt-3 font-serif text-3xl">Uma biblioteca, dois testamentos.</h2>
          <div className="mt-6 space-y-3">
            <Link
              to="/biblia"
              search={{ testamento: "old" }}
              className="group flex items-center justify-between rounded-xl bg-background px-4 py-3 hover:bg-accent"
            >
              <span>
                <strong className="block text-sm">Antigo Testamento</strong>
                <span className="text-xs text-muted-foreground">39 livros · 929 capítulos</span>
              </span>
              <ChevronRight className="size-4 text-muted-foreground group-hover:text-primary" />
            </Link>
            <Link
              to="/biblia"
              search={{ testamento: "new" }}
              className="group flex items-center justify-between rounded-xl bg-background px-4 py-3 hover:bg-accent"
            >
              <span>
                <strong className="block text-sm">Novo Testamento</strong>
                <span className="text-xs text-muted-foreground">27 livros · 260 capítulos</span>
              </span>
              <ChevronRight className="size-4 text-muted-foreground group-hover:text-primary" />
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
