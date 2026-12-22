import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/use-auth";
import { nextPlanDay, planProgress, readingPlans, type ReadingPlan } from "@/lib/plans";
import { plansStateQueryOptions } from "@/lib/study-queries";
import { setPlanDay, startPlan, type PlanEnrollmentState } from "@/lib/study.functions";

export const Route = createFileRoute("/planos")({
  head: () => ({
    meta: [
      { title: "Planos de leitura bíblica — Selah" },
      {
        name: "description",
        content:
          "Percorra o Evangelho de João, salmos selecionados e passagens das cartas com roteiros de leitura.",
      },
      { property: "og:title", content: "Planos de leitura bíblica — Selah" },
      {
        property: "og:description",
        content: "Roteiros claros para ler a Bíblia com continuidade e no seu ritmo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReadingPlansPage,
});

function ReadingPlansPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { data: enrollments = [] } = useQuery({
    ...plansStateQueryOptions(user?.id ?? "anonymous"),
    enabled: Boolean(user),
  });
  const startPlanFn = useServerFn(startPlan);
  const setPlanDayFn = useServerFn(setPlanDay);
  const invalidate = () => void queryClient.invalidateQueries({ queryKey: ["plans-state"] });
  const startMutation = useMutation({
    mutationFn: (input: { data: { planSlug: string } }) => startPlanFn(input),
    onSuccess: () => {
      invalidate();
      toast.success("Plano iniciado", { description: "Sua primeira leitura já está pronta." });
    },
    onError: (error) => toast.error(error.message),
  });
  const dayMutation = useMutation({
    mutationFn: (input: { data: { planSlug: string; day: number; completed: boolean } }) =>
      setPlanDayFn(input),
    onSuccess: (result) => {
      invalidate();
      toast.success(result.completed ? "Leitura concluída" : "Conclusão desfeita");
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <div className="page-container py-8 sm:py-10 lg:py-12">
      <header className="max-w-2xl">
        <p className="eyebrow text-gold">Um passo de cada vez</p>
        <h1 className="mt-3 font-serif text-5xl tracking-[-0.035em]">
          Leitura com propósito, sem pressa.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Escolha um roteiro e veja exatamente o que ler em cada dia. O calendário é uma orientação,
          não uma cobrança.
        </p>
        {!user && (
          <Link
            to="/entrar"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            Entre para salvar seu progresso <ArrowRight className="size-4" />
          </Link>
        )}
      </header>

      <div className="mt-9 grid gap-5 lg:grid-cols-3">
        {readingPlans.map((plan, index) => (
          <PlanCard
            key={plan.slug}
            plan={plan}
            featured={index === 0}
            signedIn={Boolean(user)}
            enrollment={enrollments.find((item) => item.planSlug === plan.slug)}
            starting={
              startMutation.isPending && startMutation.variables?.data.planSlug === plan.slug
            }
            changingDay={
              dayMutation.isPending && dayMutation.variables?.data.planSlug === plan.slug
                ? dayMutation.variables.data.day
                : null
            }
            onStart={() => startMutation.mutate({ data: { planSlug: plan.slug } })}
            onToggle={(day, completed) =>
              dayMutation.mutate({ data: { planSlug: plan.slug, day, completed } })
            }
          />
        ))}
      </div>

      <section className="mt-10 rounded-[1.5rem] bg-secondary/65 p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-card text-primary">
            <CalendarCheck className="size-5" />
          </span>
          <div>
            <h2 className="font-serif text-2xl">Constância vale mais que velocidade.</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Você pode abrir qualquer leitura do roteiro, pausar quando precisar e retomar pelo
              próximo capítulo pendente. As conclusões são suas: marque ou desfaça quando quiser.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

interface PlanCardProps {
  plan: ReadingPlan;
  featured: boolean;
  signedIn: boolean;
  enrollment: PlanEnrollmentState | undefined;
  starting: boolean;
  changingDay: number | null;
  onStart: () => void;
  onToggle: (day: number, completed: boolean) => void;
}

function PlanCard({
  plan,
  featured,
  signedIn,
  enrollment,
  starting,
  changingDay,
  onStart,
  onToggle,
}: PlanCardProps) {
  const firstReading = plan.readings[0]!;
  const completed = new Set(enrollment?.completedDays ?? []);
  const progress = planProgress(plan, enrollment?.completedDays ?? []);
  const nextDay = nextPlanDay(plan, enrollment?.completedDays ?? []);
  const nextReading = plan.readings.find((reading) => reading.day === nextDay) ?? firstReading;

  return (
    <article
      className={`paper-card relative flex flex-col overflow-hidden rounded-[1.5rem] p-6 ${featured ? "border-primary/25" : ""}`}
    >
      {featured && (
        <span className="absolute right-0 top-0 rounded-bl-xl bg-primary px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-wider text-primary-foreground">
          Para começar
        </span>
      )}
      <span className="grid size-11 place-items-center rounded-2xl bg-accent text-primary">
        <BookOpen className="size-5" strokeWidth={1.6} />
      </span>
      <p className="eyebrow mt-6 text-gold">{plan.category}</p>
      <h2 className="mt-2 font-serif text-3xl">{plan.title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{plan.description}</p>
      <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Clock3 className="size-3.5" /> {plan.duration} dias
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="size-3.5" /> {plan.readings.length} leituras
        </span>
      </div>
      {enrollment && (
        <div className="mt-6 rounded-xl bg-secondary/70 p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-primary">
              {progress === 100
                ? "Plano concluído"
                : `${completed.size} de ${plan.duration} leituras`}
            </span>
            <span className="text-muted-foreground">{progress}%</span>
          </div>
          <Progress
            value={progress}
            className="mt-3 h-1.5"
            aria-label={`Progresso em ${plan.title}`}
          />
        </div>
      )}
      <div className="mt-auto pt-7">
        <Dialog>
          <DialogTrigger asChild>
            <button
              type="button"
              className="inline-flex h-11 w-full cursor-pointer items-center justify-between rounded-xl border border-primary/20 px-4 text-sm font-semibold text-primary hover:bg-accent"
            >
              Ver roteiro <ArrowRight className="size-4" />
            </button>
          </DialogTrigger>
          <DialogContent className="flex max-h-[85vh] flex-col rounded-2xl sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl">{plan.title}</DialogTitle>
              <DialogDescription>
                {plan.duration} dias · abra uma passagem ou marque sua conclusão.
              </DialogDescription>
            </DialogHeader>
            {enrollment && (
              <div className="flex items-center gap-3 rounded-xl bg-secondary p-3 text-xs">
                <Progress value={progress} className="h-1.5" />
                <span className="shrink-0 font-semibold">{progress}%</span>
              </div>
            )}
            <div className="space-y-1 overflow-y-auto pr-1">
              {plan.readings.map((reading) => {
                const isComplete = completed.has(reading.day);
                return (
                  <div
                    key={reading.day}
                    className="flex items-center gap-1 rounded-xl hover:bg-accent"
                  >
                    {enrollment ? (
                      <button
                        type="button"
                        onClick={() => onToggle(reading.day, !isComplete)}
                        disabled={changingDay !== null}
                        className="grid size-11 shrink-0 cursor-pointer place-items-center text-primary disabled:opacity-50"
                        aria-label={`${isComplete ? "Desfazer conclusão do" : "Marcar como concluído o"} dia ${reading.day}`}
                      >
                        {changingDay === reading.day ? (
                          <Loader2 className="size-4 animate-spin" />
                        ) : isComplete ? (
                          <CheckCircle2 className="size-5 fill-primary text-primary-foreground" />
                        ) : (
                          <Circle className="size-5" />
                        )}
                      </button>
                    ) : (
                      <span className="ml-3 grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-xs font-semibold text-primary">
                        {reading.day}
                      </span>
                    )}
                    <DialogClose asChild>
                      <Link
                        to="/biblia/$livro/$capitulo"
                        params={{ livro: reading.slug, capitulo: String(reading.chapter) }}
                        className="flex min-w-0 flex-1 items-center gap-3 px-2 py-3 text-sm"
                      >
                        <span
                          className={`flex-1 truncate font-medium ${isComplete ? "text-muted-foreground" : ""}`}
                        >
                          {reading.label}
                        </span>
                        {isComplete && (
                          <span className="hidden text-[0.65rem] text-muted-foreground sm:inline">
                            Concluído
                          </span>
                        )}
                        <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
                      </Link>
                    </DialogClose>
                  </div>
                );
              })}
            </div>
          </DialogContent>
        </Dialog>
        {enrollment ? (
          <Link
            to="/biblia/$livro/$capitulo"
            params={{ livro: nextReading.slug, capitulo: String(nextReading.chapter) }}
            className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {nextDay ? `Continuar no dia ${nextDay}` : "Revisitar o plano"}
            <ArrowRight className="size-4" />
          </Link>
        ) : signedIn ? (
          <button
            type="button"
            onClick={onStart}
            disabled={starting}
            className="mt-2 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
          >
            {starting ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />}{" "}
            Iniciar plano
          </button>
        ) : (
          <Link
            to="/biblia/$livro/$capitulo"
            params={{ livro: firstReading.slug, capitulo: String(firstReading.chapter) }}
            className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Abrir a primeira leitura
          </Link>
        )}
      </div>
    </article>
  );
}
