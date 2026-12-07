import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import Container from "@/components/ui/Container";
import { getCatalogStats } from "@/data/mockData";
import { cn } from "@/lib/utils";

export default function HeroBanner() {
  const stats = getCatalogStats();

  return (
    <section className="relative overflow-hidden border-b border-line">
      {/* Restrained background texture: a quiet dot grid plus a single soft
          glow, deliberately not a wall of blurred gradient blobs. */}
      <div className="absolute inset-0 bg-grid-fade bg-grid opacity-40" aria-hidden="true" />
      <div
        className="absolute -top-40 right-0 h-[28rem] w-[28rem] rounded-full bg-signal/10 blur-[120px]"
        aria-hidden="true"
      />

      <Container className="relative py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1">
              <Sparkles size={13} className="text-signal-bright" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-mute">
                Precision retail · {stats.categoryCount} categories
              </span>
            </div>

            <h1 className="mt-6 max-w-xl font-display text-4xl font-bold leading-[1.1] tracking-tight text-paper sm:text-5xl">
              Built for people who read the spec sheet.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-mute">
              Caliber stocks the hardware, games, gear, and appliances that reward people
              who check the numbers before they buy - real specs, straight pricing, zero
              fluff.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="#pc-games"
                className="inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-signal-dim"
              >
                Browse the catalog
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/deals"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-panel px-5 py-3 text-sm font-medium text-paper transition-colors hover:border-mute/50"
              >
                See today&apos;s deals
              </Link>
            </div>
          </div>

          <div className="relative rounded-2xl border border-line bg-panel p-6 sm:p-8">
            <FrameBrackets />
            <p className="font-mono text-[11px] uppercase tracking-widest text-mute">
              {"// catalog.status"}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-6">
              <Stat label="Categories" value={stats.categoryCount} />
              <Stat label="Listings" value={`${stats.productCount}+`} />
              <Stat label="Avg. rating" value={stats.averageRating.toFixed(1)} suffix="/5" />
              <Stat label="Free shipping" value="$50+" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Stat({ label, value, suffix }) {
  return (
    <div>
      <p className="font-mono text-2xl font-bold text-paper sm:text-3xl">
        {value}
        {suffix && <span className="text-base text-mute">{suffix}</span>}
      </p>
      <p className="mt-1 text-xs text-mute">{label}</p>
    </div>
  );
}

function FrameBrackets() {
  const common = "pointer-events-none absolute h-6 w-6 border-signal/50";
  return (
    <div className="pointer-events-none absolute inset-3" aria-hidden="true">
      <span className={cn(common, "left-0 top-0 border-l-2 border-t-2")} />
      <span className={cn(common, "right-0 top-0 border-r-2 border-t-2")} />
      <span className={cn(common, "bottom-0 left-0 border-b-2 border-l-2")} />
      <span className={cn(common, "bottom-0 right-0 border-b-2 border-r-2")} />
    </div>
  );
}
