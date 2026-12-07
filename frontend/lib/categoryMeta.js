// lib/categoryMeta.js
//
// Presentation metadata for the taxonomy accent system, kept separate from
// data/mockData.js on purpose: mockData describes *what the catalog is*,
// this file describes *how it looks*.
//
// Important: Tailwind's content scanner only picks up class names that
// appear as complete, literal strings somewhere in the scanned source - it
// can't see a runtime-built string like `text-cat-${accent}` and will
// silently drop that class from the production build. So instead of
// building class names dynamically, every className below is written out
// in full and looked up by category slug.

import { Cpu, Dumbbell, Gamepad2, Home } from "lucide-react";

export const CATEGORY_ICONS = {
  Gamepad2,
  Cpu,
  Dumbbell,
  Home,
};

const STYLES = {
  "pc-games": {
    text: "text-cat-games",
    border: "border-cat-games",
    bg: "bg-cat-games",
    soft: "bg-cat-games/10",
    ring: "ring-cat-games/40",
  },
  "pc-hardware": {
    text: "text-cat-hardware",
    border: "border-cat-hardware",
    bg: "bg-cat-hardware",
    soft: "bg-cat-hardware/10",
    ring: "ring-cat-hardware/40",
  },
  sports: {
    text: "text-cat-sports",
    border: "border-cat-sports",
    bg: "bg-cat-sports",
    soft: "bg-cat-sports/10",
    ring: "ring-cat-sports/40",
  },
  "home-appliances": {
    text: "text-cat-appliances",
    border: "border-cat-appliances",
    bg: "bg-cat-appliances",
    soft: "bg-cat-appliances/10",
    ring: "ring-cat-appliances/40",
  },
};

const FALLBACK = STYLES["pc-games"];

export function getCategoryStyles(slug) {
  return STYLES[slug] || FALLBACK;
}

export function getCategoryIcon(iconName) {
  return CATEGORY_ICONS[iconName] || Home;
}
