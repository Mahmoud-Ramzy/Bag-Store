import {
  storeAnnouncements,
  storeFooterContent,
  storeFooterNavigation,
  storeMainNavigation,
} from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { AnnouncementBar } from "@/components/store/layout/announcement-bar";
import { StoreHeader } from "@/components/store/layout/store-header";
import { StoreFooter } from "@/components/store/layout/store-footer";

/**
 * Storefront route group layout.
 *
 * Wraps only customer-facing routes under `src/app/(store)/` so `/admin`
 * never inherits storefront navigation, announcement bar, or footer.
 *
 * TODO (Phase 5): Connect `CartProvider` and `CartDrawer` around header/main
 * while keeping this layout a Server Component.
 *
 * Runtime: Server Component.
 */
export default function StoreLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        تخطي إلى المحتوى الرئيسي
      </a>

      <AnnouncementBar messages={storeAnnouncements} />

      <StoreHeader
        navItems={storeMainNavigation}
        storeName={siteConfig.nameAr}
      />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <StoreFooter
        storeName={siteConfig.nameAr}
        groups={storeFooterNavigation}
        content={storeFooterContent}
      />
    </div>
  );
}
