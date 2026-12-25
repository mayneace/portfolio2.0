import { Seo } from "@/components/provider/seo";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import { isRouteErrorResponse, useRouteError } from "react-router";

/**
 * Shown by React Router when a page crashes or when no page matches the address.
 * It is attached to the root route in routes/index.tsx, so it covers the whole site.
 */
export default function ErrorBoundary() {
  const error = useRouteError();

  const notFound = isRouteErrorResponse(error) && error.status === 404;

  // Real messages help you while developing, but visitors shouldn't see internals
  const details = import.meta.env.DEV
    ? error instanceof Error
      ? error.message
      : isRouteErrorResponse(error) && typeof error.data === "string"
        ? error.data
        : null
    : null;

  return (
    <div
      role="alert"
      className="flex min-h-svh flex-col items-center justify-center gap-3 px-4 text-center"
    >
      <Seo
        title={notFound ? "Page not found" : "Something went wrong"}
        noindex
      />

      {notFound ? (
        <>
          <p className="text-9xl animate-spin">🚫</p>
          <h1 className="font-sans text-6xl font-bold tracking-widest">404</h1>
          <p className="max-w-md text-muted-foreground">
            We couldn't find the page you were looking for.
          </p>
        </>
      ) : (
        <>
          <h1 className="font-heading text-3xl font-bold">
            Something went wrong
          </h1>
          <p className="max-w-md text-muted-foreground">
            An unexpected error occurred. You can reload the page, or head back
            to the home page.
          </p>
        </>
      )}

      {details && (
        <p className="max-w-md rounded-md bg-muted px-3 py-2 font-mono text-sm text-destructive">
          {details}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        {!notFound && (
          <Button onClick={() => window.location.reload()}>Reload page</Button>
        )}
        {/* A plain link (full reload) also clears any broken app state */}
        <a
          href="/"
          className={buttonVariants({
            variant: notFound ? "default" : "outline",
          })}
        >
          Go home
        </a>
      </div>
    </div>
  );
}
