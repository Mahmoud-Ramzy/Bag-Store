/**
 * Storefront homepage route (`/`).
 *
 * TODO (Phase 2):
 * - Compose HeroSection, CategorySection, FeaturedProductsSection,
 *   BestSellersSection, NewArrivalsSection, PromotionalBanner,
 *   WhyChooseUsSection, TestimonialsSection, FAQSection.
 * - Fetch featured catalog sections via server-side services in Phase 6.
 *
 * Runtime: Server Component.
 */

export default function HomePage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">Architecture Foundation</p>
        <h1 className="text-2xl font-semibold tracking-tight">
          Storefront Homepage Placeholder
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          This route is scaffolded and ready for Phase 2 storefront layout and
          homepage implementation. See <code>docs/ROADMAP.md</code> and{" "}
          <code>docs/COMPONENTS.md</code>.
        </p>
      </div>
    </section>
  );
}
