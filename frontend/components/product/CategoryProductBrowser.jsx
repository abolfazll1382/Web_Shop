"use client";

// A small Client Component boundary: the category page itself stays a
// Server Component (it reads mock data directly, no client JS needed for
// that part), and only this filter interaction - which needs useState -
// ships as client-side JavaScript. Keeping the boundary this tight is the
// main reason App Router Server Components exist.

import { useMemo, useState } from "react";
import ProductGrid from "@/components/product/ProductGrid";
import { getCategoryStyles } from "@/lib/categoryMeta";
import { cn } from "@/lib/utils";

export default function CategoryProductBrowser({
  products,
  subcategories,
  categorySlug,
  initialFilter = "all",
}) {
  const [activeFilter, setActiveFilter] = useState(
    subcategories.includes(initialFilter) ? initialFilter : "all"
  );
  const styles = getCategoryStyles(categorySlug);

  const filtered = useMemo(() => {
    if (activeFilter === "all") return products;
    return products.filter((product) => product.subcategory === activeFilter);
  }, [products, activeFilter]);

  return (
    <div>
      <div
        className="mb-8 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by subcategory"
      >
        <FilterPill active={activeFilter === "all"} styles={styles} onClick={() => setActiveFilter("all")}>
          All ({products.length})
        </FilterPill>
        {subcategories.map((sub) => {
          const subCount = products.filter((product) => product.subcategory === sub).length;
          return (
            <FilterPill
              key={sub}
              active={activeFilter === sub}
              styles={styles}
              onClick={() => setActiveFilter(sub)}
            >
              {sub} ({subCount})
            </FilterPill>
          );
        })}
      </div>

      <ProductGrid
        products={filtered}
        emptyMessage="Nothing in this filter yet - try a different one."
      />
    </div>
  );
}

function FilterPill({ active, styles, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors",
        active
          ? cn(styles.border, styles.soft, styles.text)
          : "border-line text-mute hover:border-mute/50 hover:text-paper"
      )}
    >
      {children}
    </button>
  );
}
