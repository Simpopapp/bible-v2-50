import { createFileRoute } from "@tanstack/react-router";
import { zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";
import { PassageCard, ReferencePicker, ToolPage, toolHead } from "@/components/study-tools";
import { RouteError, RouteNotFound } from "@/components/route-states";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { parallelEpisodes, safeReference } from "@/lib/study-tools";
import { chapterQueryOptions } from "@/lib/queries";
const first = parallelEpisodes[0]!;
export const Route = createFileRoute("/paralelos")({
  validateSearch: zodValidator(
    z.object({
      episodio: z.string().optional(),
      livroA: z.string().optional(),
      capA: z.number().optional(),
      livroB: z.string().optional(),
      capB: z.number().optional(),
    }),
  ),
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps }) => {
    const episode = parallelEpisodes.find((item) => item.id === deps.episodio) ?? first;
    const left = safeReference(deps.livroA, deps.capA, episode.left);
    const right = safeReference(deps.livroB, deps.capB, episode.right);
    return Promise.all(
      [left, right].map((reference) =>
        context.queryClient.ensureQueryData(chapterQueryOptions(reference.slug, reference.chapter)),
      ),
    );
  },
  head: () =>
    toolHead(
      "Leitura paralela",
      "Compare relatos relacionados dos Evangelhos ou dois capítulos livremente.",
    ),
  component: ParallelsPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});
function ParallelsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const episode = parallelEpisodes.find((item) => item.id === search.episodio) ?? first;
  const left = safeReference(search.livroA, search.capA, episode.left);
  const right = safeReference(search.livroB, search.capB, episode.right);
  const curated = !search.livroA && !search.livroB;
  return (
    <ToolPage
      title="Leitura paralela"
      description="Observe sem apagar as diferenças. Compare relatos relacionados ou escolha dois capítulos. Todos os textos são da Bíblia Livre; não são traduções diferentes."
    >
      <div className="mb-6 rounded-2xl bg-secondary/60 p-5">
        <label id="episodio-label" className="mb-2 block text-sm font-semibold">
          Ponto de partida
        </label>
        <Select
          value={curated ? episode.id : "livre"}
          onValueChange={(id) => {
            if (id !== "livre") void navigate({ search: { episodio: id } });
          }}
        >
          <SelectTrigger aria-labelledby="episodio-label" className="h-11 max-w-lg bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {parallelEpisodes.map((item) => (
              <SelectItem key={item.id} value={item.id}>
                {item.title}
              </SelectItem>
            ))}
            <SelectItem value="livre" disabled>
              Comparação livre
            </SelectItem>
          </SelectContent>
        </Select>
        <p className="mt-4 text-sm leading-relaxed">
          {curated
            ? episode.question
            : "Compare palavras, personagens e contexto. Escolher textos lado a lado não significa que descrevam o mesmo acontecimento."}
        </p>
      </div>
      <div className="grid items-start gap-5 xl:grid-cols-2">
        <section className="min-w-0 space-y-4" aria-label="Passagem esquerda">
          <ReferencePicker
            reference={left}
            label="esquerdo"
            onChange={(reference) =>
              void navigate({
                search: {
                  livroA: reference.slug,
                  capA: reference.chapter,
                  livroB: right.slug,
                  capB: right.chapter,
                },
              })
            }
          />
          <PassageCard reference={curated ? episode.left : left} label="Primeira passagem" />
        </section>
        <section className="min-w-0 space-y-4" aria-label="Passagem direita">
          <ReferencePicker
            reference={right}
            label="direito"
            onChange={(reference) =>
              void navigate({
                search: {
                  livroA: left.slug,
                  capA: left.chapter,
                  livroB: reference.slug,
                  capB: reference.chapter,
                },
              })
            }
          />
          <PassageCard reference={curated ? episode.right : right} label="Segunda passagem" />
        </section>
      </div>
    </ToolPage>
  );
}
