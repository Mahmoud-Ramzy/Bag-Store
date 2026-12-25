import Link from "next/link";
import type { AnnouncementItem } from "@/config/navigation";
import { AnnouncementMarquee } from "@/components/store/layout/announcement-marquee";
import { cn } from "@/lib/utils";

export interface AnnouncementBarProps {
  messages: AnnouncementItem[];
  enabled?: boolean;
  className?: string;
}

/**
 * Top announcement strip displaying one or more configurable Arabic messages.
 * Renders a static centered line for a single message and delegates to
 * `AnnouncementMarquee` when multiple messages are provided.
 *
 * Runtime: Server Component.
 */
export function AnnouncementBar({
  messages,
  enabled = true,
  className,
}: AnnouncementBarProps) {
  if (!enabled || messages.length === 0) {
    return null;
  }

  return (
    <aside
      aria-label="إعلانات المتجر"
      className={cn(
        "flex min-h-9 w-full items-center border-b border-primary/10 bg-primary text-xs font-medium tracking-wide text-primary-foreground",
        className
      )}
    >
      {messages.length === 1 ? (
        <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-4 py-2 text-center sm:px-6 lg:px-8">
          {messages[0].href ? (
            <Link
              href={messages[0].href}
              className="underline-offset-4 transition-opacity hover:underline hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
            >
              {messages[0].text.ar}
            </Link>
          ) : (
            <p>{messages[0].text.ar}</p>
          )}
        </div>
      ) : (
        <div className="w-full py-2">
          <AnnouncementMarquee messages={messages} />
        </div>
      )}
    </aside>
  );
}
