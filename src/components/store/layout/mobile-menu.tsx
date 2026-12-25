"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import type { NavItem } from "@/config/navigation";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export interface MobileMenuProps {
  items: NavItem[];
  onNavigate?: () => void;
  className?: string;
}

/**
 * Vertical RTL-aligned navigation list rendered inside the mobile menu drawer.
 * Highlights the active route and closes the parent sheet on navigation.
 *
 * Runtime: Client Component.
 */
export function MobileMenu({
  items,
  onNavigate,
  className,
}: MobileMenuProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="التنقل على الهاتف"
      className={cn("flex flex-col py-2", className)}
    >
      <ul className="flex flex-col">
        {items.map((item, index) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex min-h-12 items-center justify-between px-1 text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  isActive
                    ? "font-semibold text-foreground"
                    : "font-normal text-foreground/80 hover:text-foreground"
                )}
              >
                <span>{item.label.ar}</span>
                <ChevronLeft
                  className="size-4 text-muted-foreground ltr:rotate-180"
                  aria-hidden="true"
                />
              </Link>
              {index < items.length - 1 && <Separator className="bg-border/70" />}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
