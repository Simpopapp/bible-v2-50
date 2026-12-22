import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";
import { ToolPage, PassageCard, toolHead } from "@/components/study-tools";
import { RouteError, RouteNotFound } from "@/components/route-states";
import { studyTopics } from "@/lib/study-tools";
import { chapterQueryOptions } from "@/lib/queries";
const getTopic = (id?: string) => studyTopics.find((topic) => topic.id === id) ?? studyTopics[0]!;
export const Route = createFileRoute("/temas")({
  validateSearch: zodValidator(z.object({ tema: z.string().optional() })),
  loaderDeps: ({ search }) => ({ tema: search.tema }),
  loader: ({ context, deps }) =>
    Promise.all(
      getTopic(deps.tema).references.map((reference) =>
        context.queryClient.ensureQueryData(chapterQueryOptions(reference.slug, reference.chapter)),
      ),
    ),
  head: () =>
    toolHead(
      "Temas para a vida",
      "Explore 12 temas com passagens reais, contexto e perguntas de estudo.",
    ),
  component: TopicsPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});
function TopicsPage() {
  const { tema } = Route.useSearch();
  const topic = getTopic(tema);
  return (
    <ToolPage
      title="Temas para a vida"
      description="Uma curadoria para ler além do versículo isolado. Os conjuntos são pontos de partida, não uma lista completa de tudo o que a Bíblia diz sobre cada assunto."
    >
      <div className="flex flex-wrap gap-2" aria-label="Escolher tema">
        {studyTopics.map((item) => (
          <Link
            key={item.id}
            to="/temas"
            search={{ tema: item.id }}
            aria-current={item.id === topic.id ? "page" : undefined}
            className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium ${item.id === topic.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-accent"}`}
          >
            {item.title}
          </Link>
        ))}
      </div>
      <section className="my-7 rounded-2xl border-l-4 border-gold bg-secondary/60 p-6">
        <p className="eyebrow text-gold">Pergunta para acompanhar a leitura · editorial Selah</p>
        <h2 className="mt-3 font-serif text-3xl">{topic.title}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{topic.description}</p>
        <p className="mt-4 leading-relaxed">{topic.question}</p>
      </section>
      <div className="space-y-5">
        {topic.references.map((reference, index) => (
          <PassageCard
            key={`${topic.id}-${index}`}
            reference={reference}
            label={`Passagem ${index + 1} de ${topic.references.length}`}
          />
        ))}
      </div>
    </ToolPage>
  );
}
