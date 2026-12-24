import Link from "next/link";
import { Button } from "@/components/ui/button";

/**
 * Root 404 Not Found page.
 *
 * Runtime: Server Component.
 */
export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">
        الصفحة غير موجودة
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        عذرًا، لم نتمكن من العثور على الصفحة التي تبحث عنها.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">العودة إلى الرئيسية</Link>
      </Button>
    </main>
  );
}
