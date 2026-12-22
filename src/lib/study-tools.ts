import { getBook, normalizeBibleText, type BibleVerse } from "@/lib/bible";

export interface PassageReference {
  slug: string;
  chapter: number;
  start?: number;
  end?: number;
}
export interface StudyTopic {
  id: string;
  title: string;
  description: string;
  question: string;
  references: PassageReference[];
}
const ref = (slug: string, chapter: number, start: number, end = start): PassageReference => ({
  slug,
  chapter,
  start,
  end,
});
export const studyTopics: StudyTopic[] = [
  {
    id: "esperanca",
    title: "Esperança",
    description: "Atravessar a espera sem perder o horizonte.",
    question:
      "Em que se apoia a esperança em cada passagem? Observe também o que vem antes e depois.",
    references: [ref("romanos", 8, 24, 28), ref("salmos", 42, 5, 8), ref("apocalipse", 21, 1, 5)],
  },
  {
    id: "ansiedade",
    title: "Ansiedade e cuidado",
    description: "Ler sobre preocupação, oração e cuidado.",
    question:
      "Que convite o texto faz diante da preocupação? A leitura pode acompanhar, mas não substituir, ajuda profissional.",
    references: [ref("mateus", 6, 25, 34), ref("filipenses", 4, 4, 9), ref("1-pedro", 5, 6, 10)],
  },
  {
    id: "perdao",
    title: "Perdão",
    description: "Considerar misericórdia, reconciliação e responsabilidade.",
    question:
      "Como cada texto descreve o perdão? Perdoar não exige permanecer em uma situação de violência.",
    references: [ref("mateus", 18, 21, 35), ref("efesios", 4, 25, 32), ref("salmos", 51, 1, 12)],
  },
  {
    id: "sabedoria",
    title: "Sabedoria",
    description: "Discernir caminhos e reconhecer limites.",
    question: "Que diferença há entre conhecer uma orientação e colocá-la em prática?",
    references: [ref("proverbios", 3, 1, 8), ref("tiago", 1, 5, 8), ref("mateus", 7, 24, 27)],
  },
  {
    id: "oracao",
    title: "Oração",
    description: "Escuta, pedidos e perseverança diante de Deus.",
    question: "O que estas passagens ensinam sobre a postura de quem ora?",
    references: [ref("mateus", 6, 5, 13), ref("lucas", 11, 1, 13), ref("salmos", 63, 1, 8)],
  },
  {
    id: "gratidao",
    title: "Gratidão",
    description: "Reconhecer dádivas sem negar as dificuldades.",
    question: "Por quais motivos o texto expressa gratidão? Que motivos você identifica hoje?",
    references: [
      ref("salmos", 103, 1, 5),
      ref("lucas", 17, 11, 19),
      ref("1-tessalonicenses", 5, 16, 22),
    ],
  },
  {
    id: "luto",
    title: "Lamento e consolo",
    description: "Dar espaço às lágrimas e à presença que consola.",
    question: "Como a dor aparece no texto, sem ser minimizada ou apressada?",
    references: [ref("salmos", 13, 1, 6), ref("joao", 11, 32, 36), ref("2-corintios", 1, 3, 7)],
  },
  {
    id: "justica",
    title: "Justiça e compaixão",
    description: "Olhar para o próximo com responsabilidade.",
    question: "Que ações concretas cada passagem pede em relação às outras pessoas?",
    references: [ref("miqueias", 6, 6, 8), ref("isaias", 58, 6, 12), ref("lucas", 10, 25, 37)],
  },
  {
    id: "amor",
    title: "Amor ao próximo",
    description: "Um amor que se torna ação e serviço.",
    question: "Quais características do amor você encontra nos textos, além do sentimento?",
    references: [ref("1-corintios", 13, 1, 13), ref("joao", 13, 1, 17), ref("1-joao", 4, 7, 21)],
  },
  {
    id: "fe",
    title: "Fé e confiança",
    description: "Aprender a confiar sem esconder perguntas.",
    question: "Como a confiança se relaciona com a incerteza nestas passagens?",
    references: [ref("hebreus", 11, 1, 6), ref("marcos", 9, 20, 27), ref("salmos", 23, 1, 6)],
  },
  {
    id: "descanso",
    title: "Descanso",
    description: "Reconhecer cansaço, limites e renovação.",
    question: "Que tipo de descanso é descrito? O que ele muda na maneira de viver?",
    references: [ref("mateus", 11, 25, 30), ref("salmos", 127, 1, 2), ref("marcos", 6, 30, 32)],
  },
  {
    id: "comunidade",
    title: "Vida em comunidade",
    description: "Aprender a partilhar, ouvir e cuidar.",
    question: "Que atitudes sustentam a comunidade? Que desafios o texto reconhece?",
    references: [ref("atos", 2, 42, 47), ref("romanos", 12, 9, 21), ref("colossenses", 3, 12, 17)],
  },
];
export const parallelEpisodes = [
  {
    id: "tempestade",
    title: "A tempestade acalmada",
    left: ref("mateus", 8, 23, 27),
    right: ref("marcos", 4, 35, 41),
    question:
      "Compare a descrição do medo, a pergunta de Jesus e a reação dos discípulos. O que cada relato enfatiza?",
  },
  {
    id: "semeador",
    title: "O semeador",
    left: ref("mateus", 13, 1, 23),
    right: ref("marcos", 4, 1, 20),
    question:
      "Compare a parábola e sua explicação. Que obstáculos à escuta são nomeados em cada relato?",
  },
  {
    id: "paes",
    title: "A multiplicação dos pães",
    left: ref("marcos", 6, 30, 44),
    right: ref("joao", 6, 1, 15),
    question:
      "Observe as iniciativas de Jesus e dos discípulos. Quais detalhes aparecem somente em um relato?",
  },
  {
    id: "ressurreicao",
    title: "O túmulo vazio",
    left: ref("lucas", 24, 1, 12),
    right: ref("joao", 20, 1, 18),
    question:
      "Quem chega ao túmulo? O que encontra e como reage? Não apague as diferenças entre os relatos.",
  },
];
export const memoryReferences = [
  ref("salmos", 23, 1),
  ref("joao", 3, 16),
  ref("salmos", 119, 105),
  ref("proverbios", 3, 5),
  ref("1-tessalonicenses", 5, 16),
  ref("filipenses", 4, 13),
];
export function safeReference(
  slug: string | undefined,
  chapter: number | undefined,
  fallback: PassageReference,
): PassageReference {
  const book = getBook(slug ?? "") ?? getBook(fallback.slug)!;
  const value = Number.isFinite(chapter) ? Math.trunc(chapter!) : fallback.chapter;
  return { slug: book.slug, chapter: Math.max(1, Math.min(book.chapters, value)) };
}
export function passageLabel(reference: PassageReference): string {
  const book = getBook(reference.slug);
  return `${book?.name ?? reference.slug} ${reference.chapter}${reference.start ? `:${reference.start}${reference.end && reference.end !== reference.start ? `–${reference.end}` : ""}` : ""}`;
}
export function selectPassage(verses: BibleVerse[], reference: PassageReference): BibleVerse[] {
  return verses.filter(
    (verse) =>
      verse.chapter === reference.chapter &&
      (!reference.start || verse.verse >= reference.start) &&
      (!reference.end || verse.verse <= reference.end),
  );
}
export function normalizeAnswer(value: string): string {
  return normalizeBibleText(value)
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}
export function isMemoryAnswerCorrect(answer: string, original: string): boolean {
  const normalized = normalizeAnswer(answer);
  return normalized.length > 0 && normalized === normalizeAnswer(original);
}
export function composeGuidedStudy(
  observation: string,
  interpretation: string,
  application: string,
): string {
  return [
    ["Observação", observation],
    ["Interpretação e dúvidas", interpretation],
    ["Aplicação", application],
  ]
    .filter(([, value]) => value?.trim())
    .map(([label, value]) => `${label}\n${value?.trim()}`)
    .join("\n\n");
}
