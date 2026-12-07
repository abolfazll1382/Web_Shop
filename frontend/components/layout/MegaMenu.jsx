import Link from "next/link";
import { getCategoryStyles } from "@/lib/categoryMeta";
import { cn } from "@/lib/utils";

export default function MegaMenu({ category, subcategories }) {
  const styles = getCategoryStyles(category.slug);

  return (
    <div className="absolute inset-x-0 top-full z-40 animate-fade-up border-b border-line bg-panel shadow-2xl shadow-void/60">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-8 sm:px-6 md:grid-cols-[1.1fr_1.4fr] lg:px-8">
        <div className="flex flex-col justify-between gap-6">
          <div>
            <p className={cn("font-mono text-xs uppercase tracking-widest", styles.text)}>
              {category.code}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-paper">
              {category.name}
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-mute">
              {category.description}
            </p>
          </div>
          <Link
            href={`/category/${category.slug}`}
            className={cn(
              "inline-flex w-fit items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-panel-2",
              styles.border,
              styles.text
            )}
          >
            Browse all {category.name}
          </Link>
        </div>

        <div className="grid grid-cols-2 content-start gap-x-6 gap-y-1 sm:grid-cols-3">
          {subcategories.map((sub) => (
            <Link
              key={sub}
              href={`/category/${category.slug}?filter=${encodeURIComponent(sub)}`}
              className="rounded-md px-2 py-2.5 text-sm text-paper/90 transition-colors hover:bg-panel-2 hover:text-paper"
            >
              {sub}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
