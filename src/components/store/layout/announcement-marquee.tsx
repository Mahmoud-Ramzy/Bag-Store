import Link from "next/link";
import type { AnnouncementItem } from "@/config/navigation";
import { cn } from "@/lib/utils";

export interface AnnouncementMarqueeProps {
  messages: AnnouncementItem[];
  className?: string;
}

function AnnouncementList({
  messages,
  duplicate = false,
}: {
  messages: AnnouncementItem[];
  duplicate?: boolean;
}) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={cn(
        "flex shrink-0 items-center gap-10 pe-10",
        duplicate && "motion-reduce:hidden",
        !duplicate && "motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-6 motion-reduce:gap-y-1 motion-reduce:pe-0"
      )}
    >
      {messages.map((item) => (
        <li
          key={duplicate ? `dup-${item.id}` : item.id}
          className="flex shrink-0 items-center gap-10 whitespace-nowrap"
        >
          {item.href && !duplicate ? (
            <Link
              href={item.href}
              className="underline-offset-4 transition-opacity hover:underline hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
            >
              {item.text.ar}
            </Link>
          ) : (
            <span>{item.text.ar}</span>
          )}
          <span
            aria-hidden="true"
            className="size-1 rounded-full bg-current opacity-40 motion-reduce:hidden"
          />
        </li>
      ))}
    </ul>
  );
}

/**
 * Pure CSS marquee strip for multiple announcement messages.
 *
 * Uses zero client JavaScript, pauses on hover/focus, and automatically falls
 * back to a static centered list when `prefers-reduced-motion: reduce` is active.
 *
 * Runtime: Server Component.
 */
export function AnnouncementMarquee({
  messages,
  className,
}: AnnouncementMarqueeProps) {
  return (
    <div
      className={cn(
        "storefront-marquee relative w-full overflow-hidden",
        className
      )}
    >
      <div className="storefront-marquee-track flex w-max items-center motion-reduce:w-full motion-reduce:justify-center">
        <AnnouncementList messages={messages} />
        <AnnouncementList messages={messages} duplicate />
      </div>
    </div>
  );
}
