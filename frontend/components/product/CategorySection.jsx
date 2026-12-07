import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductGrid from "@/components/product/ProductGrid";
import Container from "@/components/ui/Container";
import { getCategoryIcon, getCategoryStyles } from "@/lib/categoryMeta";
import { cn } from "@/lib/utils";

/**
 * Renders one category's preview row on the homepage: an identity header
 * (icon, SKU-style code, live item count) plus a short product grid and a
 * link through to the full category page.
 *
 * `totalCount` is accepted separately from `products` because the
 * homepage only passes a handful of *featured* products per category -
 * the header count should reflect the true catalog size, not just how
 * many cards happen to be rendered here.
 */
export default function CategorySection({ category, products, totalCount }) {
  const styles = getCategoryStyles(category.slug);
  // getCategoryIcon() only ever returns a reference from the static
  // CATEGORY_ICONS lookup table in lib/categoryMeta.js - it never defines
  // a new component, so the reference is stable across renders even
  // though the static-components rule can't see through the indirection.
  const Icon = getCategoryIcon(category.icon);
  const count = totalCount ?? products.length;

  return (
    <section id={category.slug} className="scroll-mt-20 py-12 sm:py-16">
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div className="flex items-center gap-4">
            <div
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border",
                styles.border,
                styles.soft
              )}
            >
              {/* eslint-disable-next-line react-hooks/static-components -- stable lookup-table reference, see comment above */}
              <Icon size={20} className={styles.text} aria-hidden="true" />
            </div>
            <div>
              <p
                className={cn(
                  "font-mono text-xs font-medium uppercase tracking-widest",
                  styles.text
                )}
              >
                {category.code} · {count} listed
              </p>
              <h2 className="font-display text-xl font-bold tracking-tight text-paper sm:text-2xl">
                {category.name}
              </h2>
            </div>
          </div>

          <Link
            href={`/category/${category.slug}`}
            className="group inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-mute transition-colors hover:text-paper"
          >
            View all
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>

        <ProductGrid products={products} />
      </Container>
    </section>
  );
}
