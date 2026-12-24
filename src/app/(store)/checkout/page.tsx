/**
 * Checkout route (`/checkout`).
 *
 * TODO (Phase 5 & Phase 6):
 * - Render CheckoutForm (CustomerInformationForm, AddressForm, GovernorateSelect,
 *   CityInput, ShippingSummary, OrderSummary, PaymentMethodSelector [COD only],
 *   PlaceOrderButton).
 * - Submit validated payload to `/api/orders` where prices, stock, and shipping
 *   are recomputed authoritatively on the server.
 *
 * Runtime: Server Component shell rendering future client checkout form.
 */

export default function CheckoutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold tracking-tight">
        Checkout Placeholder
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Planned for Phase 5 (Cash on Delivery checkout for Egypt).
      </p>
    </section>
  );
}
