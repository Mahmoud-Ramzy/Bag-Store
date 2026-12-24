/**
 * Shopping cart route (`/cart`).
 *
 * TODO (Phase 5):
 * - Render CartPageContent (Client Component) backed by `useCart` / CartProvider.
 * - Display CartItem list, CartQuantityControl, CartSummary, and EmptyCart state.
 *
 * Runtime: Server Component shell rendering future client cart UI.
 */

export default function CartPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold tracking-tight">
        Shopping Cart Placeholder
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Planned for Phase 5 (cart management and checkout flow).
      </p>
    </section>
  );
}
