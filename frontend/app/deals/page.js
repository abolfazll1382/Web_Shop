import { products } from "@/data/mockData";
import { getDiscountPercent } from "@/lib/utils";
import ProductGrid from "@/components/product/ProductGrid";
import Container from "@/components/ui/Container";

export const metadata = {
  title: "Today's Deals",
  description: "Every discounted listing across the Caliber catalog, in one place.",
};

export default function DealsPage() {
  const dealProducts = products
    .filter((product) => getDiscountPercent(product.price, product.originalPrice) > 0)
    .sort(
      (a, b) =>
        getDiscountPercent(b.price, b.originalPrice) -
        getDiscountPercent(a.price, a.originalPrice)
    );

  return (
    <Container>
      <div className="py-10 sm:py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-signal-bright">
          Live · {dealProducts.length} discounted listings
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-paper">Today&apos;s Deals</h1>
        <p className="mt-2 max-w-xl text-sm text-mute">
          Every product currently marked down across all four categories, sorted by
          biggest discount first.
        </p>
        <div className="mt-8">
          <ProductGrid
            products={dealProducts}
            emptyMessage="Nothing's discounted right now - check back soon."
          />
        </div>
      </div>
    </Container>
  );
}
