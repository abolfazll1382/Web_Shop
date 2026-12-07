import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function RatingStars({ rating, size = 14, showValue = true, className = "" }) {
  const rounded = Math.round(rating);

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            size={size}
            className={
              index < rounded
                ? "fill-amber-400 text-amber-400"
                : "fill-transparent text-line"
            }
            strokeWidth={1.5}
          />
        ))}
      </div>
      {showValue && (
        <span className="font-mono text-xs text-mute">{rating.toFixed(1)}</span>
      )}
      <span className="sr-only">{rating} out of 5 stars</span>
    </div>
  );
}
