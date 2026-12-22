import { Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BookOpen,
  Columns2,
  Compass,
  Lightbulb,
  NotebookPen,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { bibleBooks, getBook } from "@/lib/bible";
import { chapterQueryOptions } from "@/lib/queries";
import { passageLabel, selectPassage, type PassageReference } from "@/lib/study-tools";

export const tools: {
  to: "/temas" | "/paralelos" | "/memorizar" | "/estudo";
  title: string;
  action: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    to: "/temas",
    title: "Temas para a vida",
    action: "Explorar 12 temas",
    description:
      "Esperança, perdão, descanso e mais. Leia conjuntos de passagens com perguntas para aprofundar.",
    icon: Compass,
  },
  {
    to: "/paralelos",
    title: "Leitura paralela",
    action: "Comparar passagens",
    description:
      "Veja relatos dos Evangelhos lado a lado ou compare livremente dois capítulos da Bíblia.",
    icon: Columns2,
  },
  {
    to: "/memorizar",
    title: "Guardar na memória",
    action: "Praticar um versículo",
    description:
      "Leia, oculte e escreva de memória. Confira sua tentativa com o texto original, sem pressão.",
    icon: Lightbulb,
  },
  {
    to: "/estudo",
    title: "Estudo guiado",
    action: "Preparar um estudo",
    description:
      "Observe, interprete e aplique um capítulo. Com sua conta, guarde as descobertas nas anotações.",
    icon: NotebookPen,
  },
];
export function toolHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Selah` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Selah` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
export function ToolPage({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="page-container py-8 sm:py-10">
      <Link
        to="/ferramentas"
        className="text-xs font-semibold text-muted-foreground hover:text-primary"
      >
        ← Todas as ferramentas
      </Link>
      <header className="mb-8 mt-5 max-w-3xl">
        <p className="eyebrow text-gold">Ler · compreender · viver</p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      </header>
      {children}
    </div>
  );
}
export function ToolCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {tools.map((tool, index) => (
        <Link
          key={tool.to}
          to={tool.to}
          className="paper-card group flex flex-col rounded-2xl p-6 transition-colors hover:border-primary/40"
        >
          <div className="flex items-center justify-between">
            <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary">
              <tool.icon className="size-5" aria-hidden="true" />
            </span>
            <span className="font-serif text-xl text-muted-foreground/60">0{index + 1}</span>
          </div>
          <h3 className="mt-5 font-serif text-2xl">{tool.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tool.description}</p>
          <span className="mt-auto flex items-center justify-between pt-6 text-sm font-semibold text-primary">
            {tool.action}
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}
export function ReferencePicker({
  reference,
  label,
  onChange,
}: {
  reference: PassageReference;
  label: string;
  onChange: (reference: PassageReference) => void;
}) {
  const book = getBook(reference.slug)!;
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_100px] gap-2">
      <Select value={reference.slug} onValueChange={(slug) => onChange({ slug, chapter: 1 })}>
        <SelectTrigger aria-label={`Livro ${label}`} className="h-11 min-w-0 bg-background">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {bibleBooks.map((item) => (
            <SelectItem key={item.slug} value={item.slug}>
              {item.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        value={String(reference.chapter)}
        onValueChange={(value) => onChange({ slug: reference.slug, chapter: Number(value) })}
      >
        <SelectTrigger aria-label={`Capítulo ${label}`} className="h-11 bg-background">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {Array.from({ length: book.chapters }, (_, i) => (
            <SelectItem key={i + 1} value={String(i + 1)}>
              {i + 1}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
export function PassageCard({ reference, label }: { reference: PassageReference; label?: string }) {
  const { data } = useSuspenseQuery(chapterQueryOptions(reference.slug, reference.chapter));
  const verses = selectPassage(data?.verses ?? [], reference);
  return (
    <article className="paper-card min-w-0 rounded-2xl p-5 sm:p-6">
      {label && <p className="eyebrow mb-2 text-gold">{label}</p>}
      <h2 className="font-serif text-2xl">{passageLabel(reference)}</h2>
      {verses.length ? (
        <div className="mt-5 space-y-3 font-serif text-lg leading-relaxed">
          {verses.map((verse) => (
            <p key={verse.id}>
              <sup className="mr-2 font-sans text-xs text-gold">{verse.verse}</sup>
              {verse.text}
            </p>
          ))}
        </div>
      ) : (
        <p role="alert" className="mt-4 text-sm text-muted-foreground">
          Esta passagem não está disponível.
        </p>
      )}
      <Link
        to="/biblia/$livro/$capitulo"
        params={{ livro: reference.slug, capitulo: String(reference.chapter) }}
        {...(reference.start ? { hash: `versiculo-${reference.start}` } : {})}
        className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
      >
        Ler capítulo completo
        <BookOpen className="size-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
