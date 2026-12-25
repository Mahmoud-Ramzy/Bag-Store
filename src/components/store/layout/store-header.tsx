import Link from "next/link";
import type { NavItem } from "@/config/navigation";
import { DesktopNavigation } from "@/components/store/layout/desktop-navigation";
import { MobileNavigation } from "@/components/store/layout/mobile-navigation";
import { SearchDialog } from "@/components/store/layout/search-dialog";
import { CartButton } from "@/components/store/layout/cart-button";

export interface StoreHeaderProps {
  navItems: NavItem[];
  storeName: string;
  /** Optional item count for future CartProvider integration (no fake data). */
  cartItemCount?: number;
}

/**
 * Primary sticky storefront header.
 *
 * RTL layout:
 * - Desktop (`lg+`): Brand placeholder (start/right), navigation (center), search + cart (end/left).
 * - Mobile (`< lg`): Menu trigger (start/right), brand placeholder (center), search + cart (end/left).
 *
 * Runtime: Server Component shell composing minimal client islands for menu and search.
 */
export function StoreHeader({
  navItems,
  storeName,
  cartItemCount,
}: StoreHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-xs supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto grid h-16 w-full max-w-7xl grid-cols-3 items-center gap-4 px-4 sm:h-[4.5rem] sm:px-6 lg:flex lg:justify-between lg:px-8">
        {/* Start side (Right in RTL): Mobile menu on small screens, brand placeholder on desktop */}
        <div className="flex items-center justify-start gap-2">
          <MobileNavigation items={navItems} storeName={storeName} />
          <Link
            href="/"
            className="hidden items-center text-lg font-semibold tracking-tight whitespace-nowrap text-foreground transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:inline-flex"
          >
            {storeName}
          </Link>
        </div>

        {/* Center: Brand placeholder on mobile, horizontal navigation on desktop */}
        <div className="flex items-center justify-center">
          <Link
            href="/"
            className="inline-flex items-center text-base font-semibold tracking-tight whitespace-nowrap text-foreground transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-lg lg:hidden"
          >
            {storeName}
          </Link>
          <DesktopNavigation items={navItems} />
        </div>

        {/* End side (Left in RTL): Search & Cart triggers */}
        <div className="flex items-center justify-end gap-1 sm:gap-2">
          <SearchDialog />
          <CartButton itemCount={cartItemCount} />
        </div>
      </div>
    </header>
  );
}
