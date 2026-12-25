import ErrorBoundary from "@/components/provider/error-boundary";
import PageLoader from "@/components/page-loader";
import { createBrowserRouter, type RouteObject } from "react-router";
import Home from "./home";
import Root from "./root";

export const routes: RouteObject[] = [
  {
    path: "/",
    Component: Root,
    // Catches crashes in any page, and addresses that match no page (404)
    ErrorBoundary,
    // Shown while the first page is still loading (only matters for lazy pages)
    hydrateFallbackElement: <PageLoader />,
    children: [
      { index: true, Component: Home },

      // Add new pages here. Example of a lazy-loaded page with its own SEO:
      // {
      //   path: 'projects/:slug',
      //   handle: { seo: { title: 'Project', description: 'A project I built.' } },
      //   lazy: async () => {
      //     const { default: Component } = await import('./project-details')
      //     return { Component }
      //   },
      // },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
