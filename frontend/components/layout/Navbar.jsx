"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { categories, getSubcategories } from "@/data/mockData";
import { useCart } from "@/context/CartContext";
import Container from "@/components/ui/Container";
import MegaMenu from "@/components/layout/MegaMenu";
import CartDropdown from "@/components/layout/CartDropdown";
import { getCategoryIcon, getCategoryStyles } from "@/lib/categoryMeta";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null); // category id whose mega menu is open
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [query, setQuery] = useState("");

  const router = useRouter();
  const shellRef = useRef(null);
  const { totalItems } = useCart();

  // Close mega menu / cart on outside click or Escape.
  useEffect(() => {
    function handlePointerDown(event) {
      if (shellRef.current && !shellRef.current.contains(event.target)) {
        setOpenMenu(null);
        setCartOpen(false);
      }
    }
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setCartOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close everything on route change intent (link clicks call this directly
  // too, but this covers back/forward navigation).
  function closeAllMenus() {
    setOpenMenu(null);
    setCartOpen(false);
    setMobileOpen(false);
    setMobileExpanded(null);
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    closeAllMenus();
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-void/90 backdrop-blur-md">
      <div className="hidden border-b border-line/60 bg-panel sm:block">
        <Container className="flex h-9 items-center justify-center">
          <p className="font-mono text-[11px] uppercase tracking-wider text-mute">
            Free shipping on orders over $50 · Demo storefront, no real orders are placed
          </p>
        </Container>
      </div>

      <Container>
        <div ref={shellRef} className="relative flex h-16 items-center justify-between gap-3">
          <Link
            href="/"
            onClick={closeAllMenus}
            className="flex shrink-0 items-center gap-2"
            aria-label="Caliber home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-signal font-display text-sm font-bold text-white">
              C
            </span>
            <span className="hidden font-display text-lg font-bold tracking-wide text-paper sm:block">
              CALIBER
            </span>
          </Link>

          {/* Desktop category nav with mega menus */}
          <nav className="hidden items-center lg:flex" aria-label="Product categories">
            {categories.map((category) => {
              const isOpen = openMenu === category.id;
              const styles = getCategoryStyles(category.slug);
              return (
                <div
                  key={category.id}
                  className="relative"
                  onMouseEnter={() => {
                    setOpenMenu(category.id);
                    setCartOpen(false);
                  }}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenMenu(isOpen ? null : category.id)}
                    aria-expanded={isOpen}
                    className={cn(
                      "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      isOpen ? "text-paper" : "text-mute hover:text-paper"
                    )}
                  >
                    {category.name}
                    <ChevronDown
                      size={14}
                      className={cn("transition-transform duration-200", isOpen && "rotate-180")}
                    />
                  </button>
                  <div
                    className={cn(
                      "mx-3 h-0.5 rounded-full transition-colors duration-200",
                      isOpen ? styles.bg : "bg-transparent"
                    )}
                    aria-hidden="true"
                  />
                  {isOpen && (
                    <MegaMenu category={category} subcategories={getSubcategories(category.slug)} />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Search - desktop */}
          <form onSubmit={handleSearchSubmit} className="hidden max-w-xs flex-1 lg:block">
            <div className="relative">
              <Search
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mute"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the catalog..."
                aria-label="Search products"
                className="w-full rounded-lg border border-line bg-panel py-2 pl-9 pr-3 text-sm text-paper placeholder:text-mute transition-colors focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal"
              />
            </div>
          </form>

          {/* Right-side icons */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Account"
              className="hidden h-10 w-10 items-center justify-center rounded-lg text-mute transition-colors hover:bg-panel-2 hover:text-paper sm:flex"
            >
              <User size={19} />
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setCartOpen((value) => !value);
                  setOpenMenu(null);
                }}
                aria-expanded={cartOpen}
                aria-label={`Cart, ${totalItems} item${totalItems === 1 ? "" : "s"}`}
                className="relative flex h-10 w-10 items-center justify-center rounded-lg text-mute transition-colors hover:bg-panel-2 hover:text-paper"
              >
                <ShoppingCart size={19} />
                {totalItems > 0 && (
                  <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-signal px-1 font-mono text-[10px] font-bold text-white">
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </button>
              {cartOpen && <CartDropdown onClose={() => setCartOpen(false)} />}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-mute transition-colors hover:bg-panel-2 hover:text-paper lg:hidden"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[calc(4rem+1px)] z-40 overflow-y-auto bg-void lg:hidden">
          <Container className="flex flex-col py-4">
            <form onSubmit={handleSearchSubmit} className="mb-4">
              <div className="relative">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mute"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search the catalog..."
                  aria-label="Search products"
                  className="w-full rounded-lg border border-line bg-panel py-2.5 pl-9 pr-3 text-sm text-paper placeholder:text-mute focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal"
                />
              </div>
            </form>

            {categories.map((category) => {
              const expanded = mobileExpanded === category.id;
              const Icon = getCategoryIcon(category.icon);
              const styles = getCategoryStyles(category.slug);
              const subcats = getSubcategories(category.slug);

              return (
                <div key={category.id} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(expanded ? null : category.id)}
                    aria-expanded={expanded}
                    className="flex w-full items-center justify-between py-3.5 text-left"
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={18} className={styles.text} aria-hidden="true" />
                      <span className="text-base font-medium text-paper">{category.name}</span>
                    </span>
                    <ChevronDown
                      size={16}
                      className={cn("text-mute transition-transform duration-200", expanded && "rotate-180")}
                    />
                  </button>
                  {expanded && (
                    <div className="flex flex-col gap-0.5 pb-3 pl-9">
                      <Link
                        href={`/category/${category.slug}`}
                        onClick={closeAllMenus}
                        className={cn("py-2 text-sm font-semibold", styles.text)}
                      >
                        Browse all
                      </Link>
                      {subcats.map((sub) => (
                        <Link
                          key={sub}
                          href={`/category/${category.slug}?filter=${encodeURIComponent(sub)}`}
                          onClick={closeAllMenus}
                          className="py-2 text-sm text-mute transition-colors hover:text-paper"
                        >
                          {sub}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </Container>
        </div>
      )}
    </header>
  );
}
