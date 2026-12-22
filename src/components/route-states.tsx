import { Link, useRouter } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { AlertCircle, ArrowLeft } from "lucide-react";

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  console.error(error);
  return (
    <div className="page-container flex min-h-[65vh] items-center justify-center py-16">
      <div className="max-w-md text-center">
        <AlertCircle className="mx-auto size-8 text-gold" strokeWidth={1.5} />
        <h1 className="mt-5 font-serif text-4xl">Não foi possível carregar</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Verifique sua conexão e tente novamente. A biblioteca continua disponível.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              void router.invalidate();
              reset();
            }}
            className="h-10 cursor-pointer rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
          >
            Tentar novamente
          </button>
          <Link
            to="/biblia"
            className="inline-flex h-10 items-center rounded-full border border-border px-5 text-sm font-semibold"
          >
            Biblioteca
          </Link>
        </div>
      </div>
    </div>
  );
}

export function RouteNotFound() {
  return (
    <div className="page-container flex min-h-[65vh] items-center justify-center py-16">
      <div className="max-w-md text-center">
        <p className="eyebrow text-gold">Referência não encontrada</p>
        <h1 className="mt-4 font-serif text-4xl">Esta passagem não existe</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Confira o livro e o capítulo, ou volte à biblioteca para escolher outra leitura.
        </p>
        <Link
          to="/biblia"
          className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
        >
          <ArrowLeft className="size-4" /> Voltar à Bíblia
        </Link>
      </div>
    </div>
  );
}
