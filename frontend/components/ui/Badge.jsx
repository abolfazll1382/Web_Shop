import { cn } from "@/lib/utils";

// Deliberately NOT using the taxonomy accent colors here (cat.games,
// cat.hardware, ...) - those are reserved for category identity, so a
// "Best Seller" badge means the same thing whether it's on a GPU or a
// yoga mat instead of borrowing whatever color that product's category
// happens to own.
const VARIANTS = {
  sale: {
    label: "Sale",
    className: "bg-signal/15 text-signal-bright border-signal/40",
  },
  new: {
    label: "New",
    className: "bg-paper/10 text-paper border-paper/25",
  },
  "best-seller": {
    label: "Best Seller",
    className: "bg-amber-400/15 text-amber-300 border-amber-400/30",
  },
  hot: {
    label: "Hot",
    className: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  },
};

export default function Badge({ variant, className = "" }) {
  const config = VARIANTS[variant];
  if (!config) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm",
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}
