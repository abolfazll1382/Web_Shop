// lib/utils.js
// Small, dependency-free helpers shared across components.

/**
 * Merge class name strings, skipping falsy values. A lightweight stand-in
 * for `clsx`/`cn` so the project doesn't need an extra dependency for
 * simple conditional class composition.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Format a number as USD currency, e.g. 1299.9 -> "$1,299.90".
 */
export function formatPrice(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

/**
 * Percentage discount between an original and current price, rounded to
 * the nearest whole number. Returns 0 when there's no discount, so callers
 * can render conditionally on `discount > 0` rather than checking types.
 */
export function getDiscountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

/**
 * Compact large numbers for UI display, e.g. 24310 -> "24.3k".
 */
export function formatCompactNumber(value) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}
