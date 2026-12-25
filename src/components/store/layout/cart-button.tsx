import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface CartButtonProps {
  /**
   * Optional item count passed from future CartProvider integration.
   * When omitted or zero, no badge is displayed (no fake cart data).
   */
  itemCount?: number;
  href?: string;
  className?: string;
}

/**
 * Storefront header shopping bag trigger.
 * Currently navigates to `/cart` as a Server Component; ready to be wrapped
 * or extended with `CartDrawer` state in Phase 5.
 *
 * Runtime: Server Component.
 */
export function CartButton({
  itemCount,
  href = "/cart",
  className,
}: CartButtonProps) {
  const showCount = typeof itemCount === "number" && itemCount > 0;
  const formattedCount =
    showCount && itemCount > 99 ? "99+" : showCount ? String(itemCount) : undefined;
  const ariaLabel = showCount
    ? `سلة التسوق، ${itemCount} منتجات`
    : "سلة التسوق";

  return (
    <Button
      asChild
      variant="ghost"
      size="icon"
      className={cn(
        "relative size-9 rounded-sm text-foreground hover:bg-accent/70",
        className
      )}
    >
      <Link href={href} aria-label={ariaLabel}>
        <ShoppingBag className="size-[1.125rem] stroke-[1.5]" aria-hidden="true" />
        {showCount && (
          <Badge
            variant="default"
            className="pointer-events-none absolute -top-0.5 -end-0.5 h-4 min-w-4 rounded-full px-1 text-[0.625rem] leading-none font-semibold"
          >
            {formattedCount}
          </Badge>
        )}
      </Link>
    </Button>
  );
}
