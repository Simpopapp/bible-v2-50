import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { AppShell } from "@/components/app-shell";
import { Toaster } from "@/components/ui/sonner";
import { ReadingPreferencesProvider } from "@/hooks/use-reading-preferences";
import { AuthProvider } from "@/hooks/use-auth";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-20">
      <div className="max-w-lg text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
          Página não encontrada
        </p>
        <h1 className="mt-4 font-serif text-6xl text-foreground">404</h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Esta passagem ou página não existe. Você pode voltar à biblioteca e escolher outra
          leitura.
        </p>
        <Link
          to="/biblia"
          className="mt-7 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Abrir a Bíblia
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-20">
      <div className="max-w-lg text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
          Algo interrompeu a leitura
        </p>
        <h1 className="mt-4 font-serif text-4xl text-foreground">Esta página não carregou</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Tente novamente. Seu texto bíblico continua disponível na biblioteca.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="h-11 cursor-pointer rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Tentar novamente
          </button>
          <Link
            to="/biblia"
            className="inline-flex h-11 items-center rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground hover:bg-accent"
          >
            Ir à biblioteca
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Selah — Bíblia e estudo" },
      {
        name: "description",
        content:
          "Leia a Bíblia Livre completa, encontre passagens e cultive uma jornada de estudo com calma e propósito.",
      },
      { name: "author", content: "Selah" },
      { property: "og:title", content: "Selah — Bíblia e estudo" },
      {
        property: "og:description",
        content: "A Bíblia Livre completa em uma experiência serena de leitura e estudo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,500;8..60,600;8..60,700&display=swap",
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ReadingPreferencesProvider>
          <AppShell>
            <Outlet />
          </AppShell>
          <Toaster position="bottom-right" />
        </ReadingPreferencesProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
