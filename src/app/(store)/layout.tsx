/**
 * Storefront route group layout.
 *
 * TODO (Phase 2):
 * - Compose AnnouncementBar, StoreHeader (with SearchDialog & CartButton),
 *   CartDrawer, main content area, and StoreFooter.
 * - Wrap with CartProvider (Client Component boundary kept low inside the tree).
 * - Keep this layout as a Server Component so shell markup streams efficiently.
 *
 * Runtime: Server Component.
 */

export default function StoreLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh flex-col">
      {/* TODO: StoreHeader / AnnouncementBar */}
      <main className="flex-1">{children}</main>
      {/* TODO: StoreFooter */}
    </div>
  );
}
