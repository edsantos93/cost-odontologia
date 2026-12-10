import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    basepath: typeof window !== "undefined" && window.location.hostname === "edsantos93.github.io"
      ? "/cost-odontologia"
      : "/",
    routeTree,
    context: { queryClient },
    trailingSlash: "always",
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
