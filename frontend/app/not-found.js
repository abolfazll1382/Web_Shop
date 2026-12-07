import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container>
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <p className="font-display text-7xl font-bold text-signal sm:text-8xl">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-paper">Page not found</h1>
        <p className="mt-2 max-w-sm text-sm text-mute">
          The page you&apos;re looking for doesn&apos;t exist, moved, or was never in the
          catalog to begin with.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-signal-dim"
        >
          <ArrowLeft size={15} />
          Back to home
        </Link>
      </div>
    </Container>
  );
}
