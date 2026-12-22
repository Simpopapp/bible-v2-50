import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ExternalLink, FileCheck2, Scale } from "lucide-react";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre o Selah e a Bíblia Livre" },
      {
        name: "description",
        content: "Conheça a fonte, a autoria e a licença da Bíblia Livre utilizada no Selah.",
      },
      { property: "og:title", content: "Sobre o Selah e a Bíblia Livre" },
      {
        property: "og:description",
        content: "Informações completas sobre a tradução e sua licença Creative Commons.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="page-container py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-3xl">
        <header>
          <p className="eyebrow text-gold">Transparência e cuidado</p>
          <h1 className="mt-3 font-serif text-5xl tracking-[-0.035em]">
            Sobre o Selah e sua fonte.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            O Selah foi desenhado para aproximar você do texto bíblico com uma leitura calma, uma
            busca precisa e roteiros claros de estudo.
          </p>
        </header>

        <div className="mt-9 space-y-5">
          <section className="paper-card rounded-2xl p-6 sm:p-8">
            <BookOpen className="size-6 text-gold" strokeWidth={1.5} />
            <h2 className="mt-4 font-serif text-2xl">Bíblia Livre (BLIVRE)</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Todo o conteúdo bíblico exibido no Selah vem da Bíblia Livre, edição de fevereiro de
              2018. A coleção contém 66 livros, 1.189 capítulos e 31.102 versículos. As inscrições
              presentes nos Salmos também foram preservadas.
            </p>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              O texto exibido não é parafraseado nem reescrito pelo aplicativo. A normalização usada
              na busca serve apenas para encontrar palavras sem diferenciar acentos e maiúsculas.
            </p>
          </section>

          <section className="paper-card rounded-2xl p-6 sm:p-8">
            <FileCheck2 className="size-6 text-gold" strokeWidth={1.5} />
            <h2 className="mt-4 font-serif text-2xl">Autoria e atribuição</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Bíblia Livre (BLIVRE), Copyright © Diego Santos, Mario Sérgio e Marco Teles, fevereiro
              de 2018.
            </p>
            <a
              href="http://sites.google.com/site/biblialivre/"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Página da Bíblia Livre <ExternalLink className="size-3.5" />
            </a>
          </section>

          <section className="paper-card rounded-2xl p-6 sm:p-8">
            <Scale className="size-6 text-gold" strokeWidth={1.5} />
            <h2 className="mt-4 font-serif text-2xl">Licença de uso</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              A fonte informa a licença Creative Commons Atribuição 3.0 Brasil. Essa licença permite
              o uso e o compartilhamento do conteúdo com a devida atribuição, preservada nesta
              página e no rodapé do aplicativo.
            </p>
            <a
              href="https://creativecommons.org/licenses/by/3.0/br/"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Ler a licença Creative Commons <ExternalLink className="size-3.5" />
            </a>
          </section>
        </div>

        <Link
          to="/biblia"
          className="mt-8 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground"
        >
          Abrir a Bíblia
        </Link>
      </div>
    </div>
  );
}
