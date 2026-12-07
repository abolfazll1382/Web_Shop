import Link from "next/link";
import Container from "@/components/ui/Container";
import ProductGrid from "@/components/product/ProductGrid";
import { categories, searchProducts } from "@/data/mockData";

export const metadata = { title: "Search" };

export default async function SearchPage({ searchParams }) {
  // Next.js 16: `searchParams` is a Promise in Server Components.
  const resolved = await searchParams;
  const rawQuery = resolved?.q;
  const query = (Array.isArray(rawQuery) ? rawQuery[0] : rawQuery || "").trim();
  const results = query ? searchProducts(query) : [];

  return (
    <Container>
      <div className="py-10 sm:py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-signal-bright">
          {query ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Search"}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-paper">
          {query ? `Results for "${query}"` : "Search the catalog"}
        </h1>

        <div className="mt-8">
          {query ? (
            <ProductGrid
              products={results}
              emptyMessage={`Nothing matched "${query}" - try a broader term, or jump to a category below.`}
            />
          ) : (
            <p className="text-sm text-mute">
              Try searching for a product name, brand, or category from the nav above.
            </p>
          )}
        </div>

        {(!query || results.length === 0) && (
          <div className="mt-10 border-t border-line pt-8">
            <p className="mb-4 text-sm font-medium text-paper">Browse by category instead</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/category/${category.slug}`}
                  className="rounded-full border border-line px-3.5 py-1.5 text-xs font-medium text-mute transition-colors hover:border-mute/50 hover:text-paper"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </Container>
  );
}
