"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Heart, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Badge from "@/components/ui/Badge";
import RatingStars from "@/components/ui/RatingStars";
import { cn, formatPrice, getDiscountPercent } from "@/lib/utils";
import { getCategoryStyles } from "@/lib/categoryMeta";

export default function ProductCard({ product }) {
  const { addItem, items } = useCart();
  const [wishlisted, setWishlisted] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const styles = getCategoryStyles(product.category);
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const inCart = items.some((item) => item.id === product.id);

  function handleAddToCart() {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-panel transition-colors duration-300 hover:border-mute/40">
      {/* Category identity rule - the one place a card announces which
          taxonomy it belongs to. */}
      <div className={cn("h-0.5 w-full shrink-0", styles.bg)} aria-hidden="true" />

      <div className="relative aspect-square overflow-hidden bg-panel-2">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        <CornerBrackets />

        <div className="absolute left-3 top-3 z-20 flex flex-col items-start gap-1.5">
          <Badge variant={product.badge} />
          {discount > 0 && (
            <span className="inline-flex w-fit items-center rounded-full border border-signal/40 bg-void/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-signal-bright backdrop-blur-sm">
              -{discount}%
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setWishlisted((value) => !value)}
          aria-pressed={wishlisted}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-line/60 bg-void/70 text-paper backdrop-blur-sm transition-colors hover:border-rose-400/60 hover:text-rose-400"
        >
          <Heart size={15} className={wishlisted ? "fill-rose-500 text-rose-500" : ""} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "font-mono text-[11px] font-medium uppercase tracking-wider",
              styles.text
            )}
          >
            {product.subcategory}
          </span>
          <span className="font-mono text-[10px] text-mute">
            {product.id.toUpperCase()}
          </span>
        </div>

        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-snug text-paper">
          {product.name}
        </h3>

        <RatingStars rating={product.rating} />

        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <div className="flex flex-col">
            {discount > 0 && (
              <span className="font-mono text-xs text-mute line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className="font-mono text-lg font-semibold text-paper">
              {formatPrice(product.price)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to cart`}
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-all duration-200",
              justAdded
                ? "border-cat-sports/50 bg-cat-sports/15 text-cat-sports"
                : inCart
                ? "border-signal/50 bg-signal/15 text-signal-bright"
                : "border-line bg-panel-2 text-paper hover:border-signal/60 hover:bg-signal/10 hover:text-signal-bright"
            )}
          >
            {justAdded ? <Check size={17} /> : <ShoppingCart size={17} />}
          </button>
        </div>
      </div>
    </article>
  );
}

// Hover-revealed viewfinder framing around the product image - the small,
// repeated detail that ties every card back to the "read the spec sheet"
// concept instead of a plain photo tile.
function CornerBrackets() {
  const common =
    "pointer-events-none absolute h-5 w-5 border-transparent transition-colors duration-300 group-hover:border-signal-bright/80";
  return (
    <div className="pointer-events-none absolute inset-2 z-10" aria-hidden="true">
      <span className={cn(common, "left-0 top-0 border-l-2 border-t-2")} />
      <span className={cn(common, "right-0 top-0 border-r-2 border-t-2")} />
      <span className={cn(common, "bottom-0 left-0 border-b-2 border-l-2")} />
      <span className={cn(common, "bottom-0 right-0 border-b-2 border-r-2")} />
    </div>
  );
}
