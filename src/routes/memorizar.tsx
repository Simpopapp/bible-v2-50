import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useState } from "react";
import { ToolPage, toolHead } from "@/components/study-tools";
import { RouteError, RouteNotFound } from "@/components/route-states";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  isMemoryAnswerCorrect,
  memoryReferences,
  passageLabel,
  type PassageReference,
} from "@/lib/study-tools";
import { chapterQueryOptions } from "@/lib/queries";
const getReference = (index?: number) => memoryReferences[index ?? 0] ?? memoryReferences[0]!;
export const Route = createFileRoute("/memorizar")({
  validateSearch: zodValidator(z.object({ versiculo: z.number().optional() })),
  loaderDeps: ({ search }) => ({ versiculo: search.versiculo }),
  loader: ({ context, deps }) => {
    const ref = getReference(deps.versiculo);
    return context.queryClient.ensureQueryData(chapterQueryOptions(ref.slug, ref.chapter));
  },
  head: () =>
    toolHead(
      "Guardar na memória",
      "Pratique versículos da Bíblia Livre: leia, oculte, escreva e confira.",
    ),
  component: MemoryPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});
function MemoryPage() {
  const { versiculo } = Route.useSearch();
  const navigate = Route.useNavigate();
  const reference = getReference(versiculo);
  const index = memoryReferences.indexOf(reference);
  return (
    <ToolPage
      title="Guardar na memória"
      description="Leia com atenção. Depois oculte o texto e escreva o que lembra. A prática é desta sessão: não há histórico salvo nem avaliação da sua fé."
    >
      <div className="max-w-3xl">
        <Select
          value={String(index)}
          onValueChange={(value) => void navigate({ search: { versiculo: Number(value) } })}
        >
          <SelectTrigger aria-label="Versículo para memorizar" className="h-11 bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {memoryReferences.map((ref, i) => (
              <SelectItem key={i} value={String(i)}>
                {passageLabel(ref)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <MemoryExercise key={index} reference={reference} />
      </div>
    </ToolPage>
  );
}
function MemoryExercise({ reference }: { reference: PassageReference }) {
  const { data } = useSuspenseQuery(chapterQueryOptions(reference.slug, reference.chapter));
  const verse = data?.verses.find((item) => item.verse === reference.start);
  const [phase, setPhase] = useState<"read" | "recall" | "result">("read");
  const [answer, setAnswer] = useState("");
  if (!verse)
    return (
      <p role="alert" className="mt-6">
        Esta passagem não está disponível para praticar.
      </p>
    );
  const correct = isMemoryAnswerCorrect(answer, verse.text);
  return (
    <section className="paper-card mt-6 rounded-3xl p-6 sm:p-9">
      <p className="eyebrow text-gold">
        {phase === "read"
          ? "01 · Ler com atenção"
          : phase === "recall"
            ? "02 · Recordar com suas palavras"
            : "03 · Conferir e revisar"}
      </p>
      <h2 className="mt-3 font-serif text-3xl">{passageLabel(reference)}</h2>
      {phase !== "recall" && (
        <blockquote className="mt-6 rounded-2xl bg-secondary/50 p-5 font-serif text-2xl leading-relaxed">
          “{verse.text}”
        </blockquote>
      )}
      {phase === "read" ? (
        <button
          type="button"
          onClick={() => setPhase("recall")}
          className="mt-7 min-h-11 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground"
        >
          Ocultar e praticar
        </button>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (answer.trim()) setPhase("result");
          }}
        >
          <label className="mt-6 block text-sm font-semibold">
            Sua tentativa
            <textarea
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              disabled={phase === "result"}
              rows={5}
              maxLength={5000}
              autoFocus
              className="mt-2 w-full rounded-xl border border-input bg-background p-4 text-base font-normal leading-relaxed disabled:opacity-80"
              placeholder="Escreva o versículo de memória…"
            />
          </label>
          {phase === "recall" ? (
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={!answer.trim()}
                className="min-h-11 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:opacity-50"
              >
                Conferir tentativa
              </button>
              <button
                type="button"
                onClick={() => {
                  setPhase("read");
                  setAnswer("");
                }}
                className="min-h-11 rounded-xl border px-5 text-sm"
              >
                Voltar a ler
              </button>
            </div>
          ) : (
            <div>
              <p role="status" className="mt-5 rounded-xl bg-accent p-4 font-semibold">
                {correct
                  ? "Você lembrou o texto completo!"
                  : "Ainda há diferenças. Leia o original e tente mais uma vez."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setAnswer("");
                  setPhase("recall");
                }}
                className="mt-5 min-h-11 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground"
              >
                Tentar novamente
              </button>
            </div>
          )}
        </form>
      )}
      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
        A conferência considera as mesmas palavras na mesma ordem; ignora acentos, pontuação e
        letras maiúsculas.
      </p>
    </section>
  );
}
