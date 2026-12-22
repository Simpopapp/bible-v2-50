export interface PlanReading {
  day: number;
  slug: string;
  chapter: number;
  label: string;
}

export interface ReadingPlan {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  duration: number;
  category: string;
  readings: PlanReading[];
}

function readingsForBook(slug: string, name: string, chapters: number): PlanReading[] {
  return Array.from({ length: chapters }, (_, index) => ({
    day: index + 1,
    slug,
    chapter: index + 1,
    label: `${name} ${index + 1}`,
  }));
}

const psalmChapters = [1, 8, 15, 19, 23, 27, 34, 42, 46, 51, 63, 91, 103, 121, 139];
const letterReferences = [
  ["romanos", 8, "Romanos 8"],
  ["1-corintios", 13, "1 Coríntios 13"],
  ["2-corintios", 5, "2 Coríntios 5"],
  ["galatas", 5, "Gálatas 5"],
  ["efesios", 2, "Efésios 2"],
  ["filipenses", 4, "Filipenses 4"],
  ["colossenses", 3, "Colossenses 3"],
  ["1-tessalonicenses", 5, "1 Tessalonicenses 5"],
  ["2-timoteo", 3, "2 Timóteo 3"],
  ["hebreus", 11, "Hebreus 11"],
  ["tiago", 1, "Tiago 1"],
  ["1-pedro", 1, "1 Pedro 1"],
  ["1-joao", 4, "1 João 4"],
  ["apocalipse", 21, "Apocalipse 21"],
] as const;

export const readingPlans: ReadingPlan[] = [
  {
    slug: "joao-21-dias",
    title: "João em 21 dias",
    shortTitle: "João",
    description:
      "Um capítulo por dia para percorrer o Evangelho de João com atenção, pausa e continuidade.",
    duration: 21,
    category: "Evangelhos",
    readings: readingsForBook("joao", "João", 21),
  },
  {
    slug: "salmos-para-o-coracao",
    title: "Salmos para o coração",
    shortTitle: "Salmos",
    description:
      "Quinze salmos selecionados para momentos de gratidão, lamento, confiança, arrependimento e esperança.",
    duration: 15,
    category: "Oração",
    readings: psalmChapters.map((chapter, index) => ({
      day: index + 1,
      slug: "salmos",
      chapter,
      label: `Salmos ${chapter}`,
    })),
  },
  {
    slug: "cartas-e-esperanca",
    title: "Cartas & esperança",
    shortTitle: "Cartas",
    description:
      "Quatorze passagens das cartas e do Apocalipse sobre fé, comunidade, perseverança e vida nova.",
    duration: 14,
    category: "Vida cristã",
    readings: letterReferences.map(([slug, chapter, label], index) => ({
      day: index + 1,
      slug,
      chapter,
      label,
    })),
  },
];

export function getPlan(slug: string): ReadingPlan | undefined {
  return readingPlans.find((plan) => plan.slug === slug);
}

export function nextPlanDay(plan: ReadingPlan, completedDays: number[]): number | null {
  const completed = new Set(completedDays);
  return plan.readings.find((reading) => !completed.has(reading.day))?.day ?? null;
}

export function planProgress(plan: ReadingPlan, completedDays: number[]): number {
  const validDays = new Set(completedDays.filter((day) => day >= 1 && day <= plan.duration));
  return Math.round((validDays.size / plan.duration) * 100);
}
