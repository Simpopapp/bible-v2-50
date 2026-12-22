import { createFileRoute, Link } from "@tanstack/react-router";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { ArrowRight, BookOpen, CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { lovable } from "@/integrations/lovable";

export const Route = createFileRoute("/entrar")({
  head: () => ({
    meta: [
      { title: "Entrar no Selah" },
      {
        name: "description",
        content: "Entre para guardar notas, favoritos, destaques e seu progresso de leitura.",
      },
      { property: "og:title", content: "Entrar no Selah" },
      { property: "og:description", content: "Seu espaço pessoal e privado de estudo bíblico." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SignInPage,
});

type Provider = "google" | "lovable";

function SignInPage() {
  const { user, loading } = useAuth();
  const [pending, setPending] = useState<Provider | null>(null);
  const navigate = Route.useNavigate();

  const signIn = async (provider: Provider) => {
    setPending(provider);
    try {
      const result = await lovable.auth.signInWithOAuth(provider, {
        redirect_uri: window.location.origin,
      });
      if (result.error) {
        toast.error("Não foi possível entrar", {
          description: "Tente novamente ou escolha outra forma de acesso.",
        });
        setPending(null);
        return;
      }
      if (result.redirected) return;
      await navigate({ to: "/notas" });
    } catch {
      toast.error("A entrada foi interrompida", {
        description: "Verifique sua conexão e tente novamente.",
      });
      setPending(null);
    }
  };

  return (
    <div className="page-container py-10 sm:py-16">
      <div className="mx-auto grid max-w-4xl overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-lg lg:grid-cols-[0.9fr_1.1fr]">
        <section className="relative hidden bg-primary p-9 text-primary-foreground lg:block">
          <BookOpen className="size-8 text-gold-light" strokeWidth={1.4} />
          <p className="eyebrow mt-10 text-gold-light">Seu espaço de estudo</p>
          <p className="mt-4 font-serif text-4xl leading-tight">
            A Palavra fica. Suas descobertas também.
          </p>
          <div className="mt-9 space-y-4 text-sm text-primary-foreground/85">
            {[
              "Anote o que chamou sua atenção.",
              "Guarde passagens para reler.",
              "Continue de onde parou.",
            ].map((item) => (
              <p key={item} className="flex items-center gap-3">
                <CheckCircle2 className="size-4 text-gold-light" />
                {item}
              </p>
            ))}
          </div>
        </section>
        <section className="p-6 sm:p-10">
          <p className="eyebrow text-gold">Bem-vindo ao Selah</p>
          <h1 className="mt-3 font-serif text-4xl">Entre para guardar sua jornada.</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            A Bíblia continua aberta a todos. A conta é necessária apenas para seus registros
            pessoais.
          </p>

          {loading ? (
            <div className="mt-9 flex h-12 items-center justify-center">
              <Loader2 className="size-5 animate-spin text-primary" />
              <span className="sr-only">Verificando sua sessão</span>
            </div>
          ) : user ? (
            <div className="mt-8 rounded-2xl bg-secondary p-5">
              <p className="text-sm font-medium">Você já está conectado.</p>
              <p className="mt-1 truncate text-xs text-muted-foreground">{user.email}</p>
              <Link
                to="/notas"
                className="mt-4 inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground"
              >
                Ir para meu estudo <ArrowRight className="size-4" />
              </Link>
            </div>
          ) : (
            <div className="mt-8 space-y-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => void signIn("google")}
                disabled={pending !== null}
                className="h-12 w-full rounded-xl border-google-border bg-google-background px-3 text-sm font-medium text-google-foreground hover:bg-google-background/90"
              >
                {pending === "google" ? (
                  <Loader2 className="size-[18px] animate-spin" />
                ) : (
                  <GoogleLogo />
                )}
                Continuar com Google
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => void signIn("lovable")}
                disabled={pending !== null}
                className="h-12 w-full rounded-xl text-sm font-medium"
              >
                {pending === "lovable" ? (
                  <Loader2 className="size-[18px] animate-spin" />
                ) : (
                  <LovableMark className="size-[18px]" />
                )}
                Continuar com Lovable
              </Button>
            </div>
          )}
          <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
            Suas anotações e marcações são privadas e ficam associadas à sua conta.
          </p>
        </section>
      </div>
    </div>
  );
}

function GoogleLogo() {
  return (
    <svg
      aria-hidden="true"
      className="size-[18px]"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}
