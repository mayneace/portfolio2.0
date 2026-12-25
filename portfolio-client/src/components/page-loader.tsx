import { LoaderCircle } from "lucide-react";

/** Shown while a lazy page is loading. Used as hydrateFallbackElement in routes/index.tsx. */
export default function PageLoader() {
  return (
    <div role="status" className="flex min-h-svh items-center justify-center">
      <LoaderCircle className="size-8 animate-spin text-primary" aria-hidden="true" />
      <span className="sr-only">Loading</span>
    </div>
  );
}