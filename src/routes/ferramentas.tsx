import { createFileRoute, Link } from "@tanstack/react-router";
import { ToolCards, toolHead } from "@/components/study-tools";
export const Route = createFileRoute("/ferramentas")({
  head: () =>
    toolHead(
      "Ferramentas de estudo",
      "Temas, leitura paralela, memorização e estudo guiado com a Bíblia Livre.",
    ),
  component: ToolsPage,
});
function ToolsPage() {
  return (
    <div className="page-container py-8 sm:py-12">
      <header className="mb-9 max-w-3xl">
        <p className="eyebrow text-gold">Mais do que encontrar um versículo</p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">
          Um texto. Muitos caminhos para aprofundar.
        </h1>
        <p className="mt-4 text-muted-foreground">
          Escolha o que quer fazer agora. Cada ferramenta tem um jeito próprio de ajudar a leitura a
          se tornar estudo.
        </p>
      </header>
      <ToolCards />
      <section className="mt-8 rounded-2xl bg-secondary p-6">
        <h2 className="font-serif text-2xl">Quer apenas ler ou encontrar uma expressão?</h2>
        <div className="mt-4 flex flex-wrap gap-4">
          <Link to="/biblia" className="text-sm font-semibold text-primary hover:underline">
            Biblioteca dos 66 livros →
          </Link>
          <Link to="/busca" className="text-sm font-semibold text-primary hover:underline">
            Busca por palavras →
          </Link>
          <Link to="/planos" className="text-sm font-semibold text-primary hover:underline">
            Planos de leitura →
          </Link>
          <Link to="/notas" className="text-sm font-semibold text-primary hover:underline">
            Minhas anotações →
          </Link>
        </div>
      </section>
    </div>
  );
}
