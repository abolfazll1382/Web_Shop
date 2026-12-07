import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import CategoryProductBrowser from "@/components/product/CategoryProductBrowser";
import { getCategoryIcon, getCategoryStyles } from "@/lib/categoryMeta";
import { cn } from "@/lib/utils";
import {
  categories,
  getCategoryBySlug,
  getProductsByCategory,
  getSubcategories,
} from "@/data/mockData";

// Pre-render all four category pages at build time.
export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({ params, searchParams }) {
  // Next.js 16: `params` and `searchParams` are Promises in Server
  // Components and must be awaited before use.
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const resolvedSearchParams = await searchParams;
  const rawFilter = resolvedSearchParams?.filter;
  const initialFilter = Array.isArray(rawFilter) ? rawFilter[0] : rawFilter;

  const categoryProducts = getProductsByCategory(slug);
  const subcategories = getSubcategories(slug);
  const styles = getCategoryStyles(slug);
  // See the matching comment in components/product/CategorySection.jsx -
  // this is a stable lookup-table reference, not a component defined
  // during render.
  const Icon = getCategoryIcon(category.icon);

  return (
    <Container>
      <div className="py-10 sm:py-14">
        <div className="mb-6 flex items-center gap-4">
          <div
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border",
              styles.border,
              styles.soft
            )}
          >
            {/* eslint-disable-next-line react-hooks/static-components -- stable lookup-table reference, see comment above */}
            <Icon size={22} className={styles.text} aria-hidden="true" />
          </div>
          <div>
            <p className={cn("font-mono text-xs uppercase tracking-widest", styles.text)}>
              {category.code} · {categoryProducts.length} listed
            </p>
            <h1 className="font-display text-3xl font-bold text-paper">{category.name}</h1>
          </div>
        </div>

        <p className="mb-8 max-w-2xl text-sm leading-relaxed text-mute">
          {category.description}
        </p>

        <CategoryProductBrowser
          products={categoryProducts}
          subcategories={subcategories}
          categorySlug={slug}
          initialFilter={initialFilter}
        />
      </div>
    </Container>
  );
}
