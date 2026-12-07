import HeroBanner from "@/components/home/HeroBanner";
import CategorySection from "@/components/product/CategorySection";
import { categories, getProductsByCategory } from "@/data/mockData";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      {categories.map((category) => {
        const allInCategory = getProductsByCategory(category.slug);
        const featured = allInCategory.slice(0, 4);
        return (
          <CategorySection
            key={category.id}
            category={category}
            products={featured}
            totalCount={allInCategory.length}
          />
        );
      })}
    </>
  );
}
