import Link from "next/link";
import type { FooterNavGroup, StoreFooterConfig } from "@/config/navigation";
import { Separator } from "@/components/ui/separator";

export interface StoreFooterProps {
  storeName: string;
  groups: FooterNavGroup[];
  content: StoreFooterConfig;
}

/**
 * Minimal editorial storefront footer driven entirely by centralized configuration.
 * Displays clearly marked placeholder fields for contact info, policies, and social
 * channels until final client details are approved.
 *
 * Runtime: Server Component.
 */
export function StoreFooter({
  storeName,
  groups,
  content,
}: StoreFooterProps) {
  // Static year fallback avoids dynamic runtime reads under Next.js 16 Cache Components.
  const currentYear = 2026;

  return (
    <footer className="border-t border-border bg-secondary/40 text-foreground">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand placeholder introduction */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="inline-block text-lg font-semibold tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {storeName}
            </Link>
            <p className="max-w-sm text-sm leading-7 text-muted-foreground">
              {content.brandIntro.ar}
            </p>
            <div className="pt-2">
              <p className="text-xs font-medium text-foreground">
                {content.social.title.ar}
              </p>
              <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                {content.social.items.map((item) => (
                  <li key={item.id}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {item.platform.ar}
                      </a>
                    ) : (
                      <span
                        title="سيتم إضافة الرابط لاحقًا"
                        className="cursor-default opacity-75"
                      >
                        {item.platform.ar}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Configured navigation groups */}
          {groups.map((group) => (
            <div key={group.id} className="space-y-4 lg:col-span-2">
              <h2 className="text-sm font-semibold text-foreground">
                {group.title.ar}
              </h2>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      {item.label.ar}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Shipping & returns + contact placeholders */}
          <div className="space-y-6 sm:col-span-2 lg:col-span-4">
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-foreground">
                {content.shippingSummary.title.ar}
              </h2>
              <p className="text-sm leading-7 text-muted-foreground">
                {content.shippingSummary.description.ar}
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-foreground">
                {content.contact.title.ar}
              </h2>
              <dl className="space-y-2 text-sm">
                {content.contact.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5"
                  >
                    <dt className="font-medium text-foreground/85">
                      {item.label.ar}:
                    </dt>
                    <dd className="text-muted-foreground">{item.value.ar}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {storeName} — {content.copyrightNotice.ar}
          </p>
          <p className="text-muted-foreground/80">
            الأسعار بالجنيه المصري (EGP) · الدفع عند الاستلام
          </p>
        </div>
      </div>
    </footer>
  );
}
