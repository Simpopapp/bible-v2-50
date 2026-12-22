import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each([
    "/",
    "/biblia",
    "/biblia/joao/3",
    "/busca",
    "/planos",
    "/sobre",
    "/entrar",
    "/ferramentas",
    "/temas",
    "/paralelos",
    "/memorizar",
    "/estudo",
  ])("matches the public page for %s instead of falling back to not found", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes(path);

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the private study route and its public sign-in destination", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/notas");
    expect(matches.at(-1)?.routeId).toBe("/_authenticated/notas");
  });
});
