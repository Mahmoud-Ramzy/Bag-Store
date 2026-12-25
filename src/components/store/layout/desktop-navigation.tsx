import Link from "next/link";
import type { NavItem } from "@/config/navigation";
import { cn } from "@/lib/utils";

export interface DesktopNavigationProps {
  items: NavItem[];
  className?: string;
}

/**
 * Horizontal desktop storefront navigation bar (hidden below `lg`).
 * Uses logical CSS properties and subtle bottom-border hover transitions.
 *
 * Runtime: Server Component.
 */
export function DesktopNavigation({
  items,
  className,
}: DesktopNavigationProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="التنقل الرئيسي"
      className={cn("hidden lg:flex lg:items-center lg:gap-7", className)}
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="relative py-1 text-sm font-medium whitespace-nowrap text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:bg-foreground after:transition-transform after:duration-200 hover:after:scale-x-100"
        >
          {item.label.ar}
        </Link>
      ))}
    </nav>
  );
}
