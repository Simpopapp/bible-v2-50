import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useState } from "react";
import { RouteError, RouteNotFound } from "@/components/route-states";
import { PassageCard, ReferencePicker, ToolPage, toolHead } from "@/components/study-tools";
import { useAuth } from "@/hooks/use-auth";
import { chapterQueryOptions } from "@/lib/queries";
import {
  composeGuidedStudy,
  passageLabel,
  safeReference,
  type PassageReference,
} from "@/lib/study-tools";
import { saveNote } from "@/lib/study.functions";
const fallback = { slug: "joao", chapter: 3 };
export const Route = createFileRoute("/estudo")({
  validateSearch: zodValidator(
    z.object({ livro: z.string().optional(), capitulo: z.number().optional() }),
  ),
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps }) => {
    const ref = safeReference(deps.livro, deps.capitulo, fallback);
    return context.queryClient.ensureQueryData(chapterQueryOptions(ref.slug, ref.chapter));
  },
  head: () =>
    toolHead(
      "Estudo guiado",
      "Observe, interprete e aplique um capítulo bíblico e guarde suas descobertas na sua conta.",
    ),
  component: GuidedStudyPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});
function GuidedStudyPage() {
  const search = Route.useSearch();
  const reference = safeReference(search.livro, search.capitulo, fallback);
  return <GuidedWorkspace key={`${reference.slug}-${reference.chapter}`} reference={reference} />;
}
function GuidedWorkspace({ reference }: { reference: PassageReference }) {
  const { user, loading } = useAuth();
  const navigate = Route.useNavigate();
  const [observation, setObservation] = useState("");
  const [interpretation, setInterpretation] = useState("");
  const [application, setApplication] = useState("");
  const [savedId, setSavedId] = useState<string | undefined>();
  const { data } = useSuspenseQuery(chapterQueryOptions(reference.slug, reference.chapter));
  const queryClient = useQueryClient();
  const save = useServerFn(saveNote);
  const content = composeGuidedStudy(observation, interpretation, application);
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: (result) => {
      setSavedId(result.id);
      void queryClient.invalidateQueries({ queryKey: ["study"] });
    },
  });
  const changeReference = (next: PassageReference) => {
    if (
      content &&
      !window.confirm("Trocar a passagem limpa os campos deste estudo. Deseja continuar?")
    )
      return;
    void navigate({ search: { livro: next.slug, capitulo: next.chapter } });
  };
  const fields = [
    {
      label: "Observação",
      hint: "Quem fala, a quem e sobre o quê? Registre palavras repetidas, ações e contrastes que aparecem no texto.",
      value: observation,
      set: setObservation,
    },
    {
      label: "Interpretação e dúvidas",
      hint: "Como o contexto ajuda a entender a passagem? Separe o que o texto diz de suas hipóteses e anote o que ainda precisa investigar.",
      value: interpretation,
      set: setInterpretation,
    },
    {
      label: "Aplicação",
      hint: "Que atitude concreta você pode considerar? Evite transformar uma situação específica do texto em regra universal sem examinar o contexto.",
      value: application,
      set: setApplication,
    },
  ];
  return (
    <ToolPage
      title="Estudo guiado"
      description="Um roteiro de observação, interpretação e aplicação. As perguntas são editoriais; as descobertas e conclusões são suas. A anotação final fica na sua conta."
    >
      <div className="mb-6 max-w-xl">
        <ReferencePicker reference={reference} label="do estudo" onChange={changeReference} />
      </div>
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <div className="min-w-0">
          <PassageCard reference={reference} />
        </div>
        <section className="paper-card min-w-0 rounded-2xl p-5 sm:p-6">
          <h2 className="font-serif text-2xl">Seu roteiro · {passageLabel(reference)}</h2>
          {!user && !loading && (
            <p className="mt-4 rounded-xl bg-secondary p-4 text-sm leading-relaxed">
              <Link to="/entrar" className="font-semibold text-primary underline">
                Entre na sua conta
              </Link>{" "}
              antes de escrever para guardar seu estudo. O texto e as perguntas estão disponíveis
              para todos.
            </p>
          )}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const verse = data?.verses[0];
              if (user && content && verse)
                mutation.mutate({
                  data: {
                    title: `Estudo guiado · ${passageLabel(reference)}`,
                    content,
                    verseId: verse.id,
                    ...(savedId ? { id: savedId } : {}),
                  },
                });
            }}
            className="mt-6 space-y-6"
          >
            {fields.map((field, index) => (
              <label key={field.label} className="block">
                <span className="text-sm font-semibold">
                  <span className="mr-2 text-gold">0{index + 1}</span>
                  {field.label}
                </span>
                <span className="mt-2 block text-xs leading-relaxed text-muted-foreground">
                  {field.hint}
                </span>
                <textarea
                  value={field.value}
                  onChange={(event) => {
                    field.set(event.target.value);
                    mutation.reset();
                  }}
                  disabled={!user || mutation.isPending}
                  rows={4}
                  maxLength={5000}
                  className="mt-3 w-full resize-y rounded-xl border border-input bg-background p-3 text-sm leading-relaxed disabled:opacity-60"
                  placeholder="Escreva suas descobertas…"
                />
              </label>
            ))}
            {mutation.isError && (
              <p role="alert" className="text-sm text-destructive">
                Não foi possível guardar seu estudo. Seus campos foram preservados; tente novamente.
              </p>
            )}
            {mutation.isSuccess && (
              <p role="status" className="rounded-xl bg-accent p-4 text-sm">
                Estudo salvo nas suas anotações.{" "}
                <Link to="/notas" className="font-semibold text-primary underline">
                  Abrir minhas anotações
                </Link>
              </p>
            )}
            <button
              type="submit"
              disabled={!user || !content || mutation.isPending || !data?.verses.length}
              className="min-h-11 w-full rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:opacity-50"
            >
              {mutation.isPending
                ? "Guardando estudo…"
                : savedId
                  ? "Atualizar estudo"
                  : "Salvar estudo nas anotações"}
            </button>
            <p className="text-xs text-muted-foreground">
              Preencha ao menos uma seção. Os campos não ficam guardados até você salvar.
            </p>
          </form>
        </section>
      </div>
    </ToolPage>
  );
}
