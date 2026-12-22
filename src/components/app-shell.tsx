import { Link, useHydrated, useLocation } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarDays,
  Home,
  Compass,
  Library,
  LogOut,
  Moon,
  NotebookPen,
  Search,
  Sun,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "@/components/logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/use-auth";
import { useReadingPreferences } from "@/hooks/use-reading-preferences";
import { cn } from "@/lib/utils";

const navigation: Array<{
  to: "/" | "/biblia" | "/busca" | "/planos" | "/notas" | "/ferramentas";
  label: string;
  icon: LucideIcon;
}> = [
  { to: "/", label: "Início", icon: Home },
  { to: "/biblia", label: "Bíblia", icon: Library },
  { to: "/busca", label: "Busca", icon: Search },
  { to: "/ferramentas", label: "Ferramentas", icon: Compass },
  { to: "/planos", label: "Planos", icon: CalendarDays },
  { to: "/notas", label: "Notas", icon: NotebookPen },
];

const pageNames: Record<string, string> = {
  "/": "Sua jornada bíblica",
  "/biblia": "Biblioteca bíblica",
  "/busca": "Busca nas Escrituras",
  "/planos": "Planos de leitura",
  "/notas": "Meu estudo",
  "/entrar": "Entrar no Selah",
  "/sobre": "Sobre o Selah",
  "/ferramentas": "Ferramentas de estudo",
  "/temas": "Temas para a vida",
  "/paralelos": "Leitura paralela",
  "/memorizar": "Guardar na memória",
  "/estudo": "Estudo guiado",
};

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useLocation({ select: (location) => location.pathname });
  const hydrated = useHydrated();
  const { theme, setTheme } = useReadingPreferences();
  const { user, loading: authLoading, signOut } = useAuth();
  const pageName = pathname.startsWith("/biblia/")
    ? "Leitura bíblica"
    : (pageNames[pathname] ?? "Selah");

  const isActive = (to: string) =>
    to === "/"
      ? pathname === "/"
      : to === "/ferramentas"
        ? ["/ferramentas", "/temas", "/paralelos", "/memorizar", "/estudo"].includes(pathname)
        : pathname.startsWith(to);

  return (
    <div className="min-h-screen bg-background" data-app-ready={hydrated ? "true" : undefined}>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-sidebar-border bg-sidebar px-5 py-7 lg:flex">
        <div className="px-2">
          <Logo />
        </div>
        <nav className="mt-12 space-y-1.5" aria-label="Navegação principal">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                isActive(item.to) && "bg-sidebar-accent text-primary shadow-xs",
              )}
            >
              <item.icon className="size-[1.1rem]" strokeWidth={1.8} aria-hidden="true" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto">
          <div className="relative overflow-hidden rounded-2xl bg-primary p-5 text-primary-foreground">
            <BookOpen
              className="absolute -right-4 -top-4 size-24 text-primary-foreground/5"
              strokeWidth={1}
              aria-hidden="true"
            />
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold-light">
              Plano em destaque
            </p>
            <p className="mt-3 font-serif text-2xl leading-tight">João em 21 dias</p>
            <p className="mt-2 text-xs leading-relaxed text-primary-foreground/80">
              Um capítulo por dia, no ritmo da sua jornada.
            </p>
            <Link
              to="/planos"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-gold-light hover:underline"
            >
              Conhecer o plano <span aria-hidden="true">→</span>
            </Link>
          </div>
          <p className="mt-5 px-2 text-[0.65rem] leading-relaxed text-muted-foreground">
            Bíblia Livre · CC BY 3.0 BR
          </p>
        </div>
      </aside>

      <div className="lg:pl-60">
        <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-xl">
          <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center gap-4 px-4 sm:px-7 lg:px-10">
            <div className="lg:hidden">
              <Logo compact />
            </div>
            <p className="hidden min-w-0 truncate text-sm font-medium text-muted-foreground sm:block lg:text-[0.8rem]">
              {pageName}
            </p>
            <div className="ml-auto flex items-center gap-2">
              <Link
                to="/busca"
                className="flex h-11 items-center gap-2 rounded-full border border-border bg-card px-3 text-xs text-muted-foreground shadow-xs transition-colors hover:border-primary/25 hover:text-foreground sm:h-10 sm:min-w-52 sm:px-4"
              >
                <Search className="size-4" strokeWidth={1.8} aria-hidden="true" />
                <span className="hidden sm:inline">Buscar na Bíblia</span>
                <span className="sr-only sm:hidden">Abrir busca bíblica</span>
              </Link>
              {!authLoading &&
                (user ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        className="flex h-11 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-2.5 text-sm font-medium shadow-xs hover:bg-accent sm:h-10"
                        aria-label={`Conta de ${user.email ?? "usuário"}`}
                      >
                        <span className="flex size-6 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                          <UserRound className="size-3.5" />
                        </span>
                        <span className="hidden max-w-24 truncate xl:block">
                          {user.email?.split("@")[0]}
                        </span>
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 rounded-xl">
                      <DropdownMenuLabel className="truncate text-xs font-normal">
                        {user.email}
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild className="cursor-pointer">
                        <Link to="/notas">
                          <NotebookPen /> Meu estudo
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer" onSelect={() => void signOut()}>
                        <LogOut /> Sair
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link
                    to="/entrar"
                    className="inline-flex h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-primary hover:bg-accent sm:h-10"
                  >
                    <UserRound className="size-4" />
                    <span className="hidden sm:inline">Entrar</span>
                  </Link>
                ))}
              <button
                type="button"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-border bg-card text-muted-foreground shadow-xs transition-colors hover:text-foreground sm:size-10"
                aria-label={theme === "light" ? "Ativar tema escuro" : "Ativar tema claro"}
              >
                {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />}
              </button>
            </div>
          </div>
        </header>

        <main id="conteudo" className="min-h-[calc(100vh-4.5rem)] pb-24 lg:pb-0">
          {children}
        </main>

        <footer className="border-t border-border bg-card/50 px-6 py-8 lg:px-10">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 text-xs leading-relaxed text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>Texto: Bíblia Livre (BLIVRE), fevereiro de 2018.</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link to="/sobre" className="hover:text-foreground hover:underline">
                Sobre e licença
              </Link>
              <a
                href="https://creativecommons.org/licenses/by/3.0/br/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground hover:underline"
              >
                Creative Commons Atribuição 3.0 Brasil
              </a>
            </div>
          </div>
        </footer>
      </div>

      <nav
        className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-5 rounded-2xl border border-border bg-card/95 p-1.5 shadow-xl backdrop-blur-xl lg:hidden"
        aria-label="Navegação móvel"
      >
        {navigation
          .filter((item) => item.to !== "/busca")
          .map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-[0.65rem] font-medium text-muted-foreground",
                isActive(item.to) && "bg-accent text-primary",
              )}
            >
              <item.icon className="size-[1.05rem]" strokeWidth={1.8} aria-hidden="true" />
              {item.label}
            </Link>
          ))}
      </nav>
    </div>
  );
}
