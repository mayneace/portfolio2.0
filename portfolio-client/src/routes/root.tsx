import { Seo, type SeoHandle } from "@/components/provider/seo";
import { warmUpServer } from "@/lib/api";
import { useEffect } from "react";
import { Outlet, useMatches } from "react-router";

export default function Root() {
  const matches = useMatches();

  // Pages describe themselves with `handle: { seo: {...} }` in routes/index.tsx.
  // The deepest page that has one wins. The home page has none: index.html covers it.
  const seo = [...matches]
    .reverse()
    .map((match) => (match.handle as SeoHandle | undefined)?.seo)
    .find(Boolean);

  // Wake the API in the background so the contact form responds quickly
  useEffect(() => {
    warmUpServer();
  }, []);

  return (
    <>
      <Seo {...seo} />
      <Outlet />
    </>
  );
}
