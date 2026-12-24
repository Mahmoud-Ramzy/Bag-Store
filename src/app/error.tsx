"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

/**
 * Root application error boundary.
 *
 * Runtime: Client Component (required by Next.js App Router for error boundaries).
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // TODO: Forward unexpected runtime errors to an error monitoring service in Phase 9.
    console.error("Unhandled route error:", error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">
        حدث خطأ غير متوقع
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        يرجى المحاولة مرة أخرى. إذا استمرت المشكلة تواصل معنا.
      </p>
      <Button className="mt-6" onClick={reset}>
        إعادة المحاولة
      </Button>
    </main>
  );
}
