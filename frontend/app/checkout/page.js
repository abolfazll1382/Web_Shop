import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";
import Container from "@/components/ui/Container";

export const metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <Container>
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 py-16 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-panel">
          <Construction size={24} className="text-signal-bright" aria-hidden="true" />
        </div>
        <h1 className="font-display text-2xl font-bold text-paper">
          Checkout isn&apos;t wired up yet
        </h1>
        <p className="max-w-md text-sm leading-relaxed text-mute">
          Caliber is a frontend boilerplate - there&apos;s no payment processor, order
          backend, or real transaction behind this button. Wiring up Stripe (or another
          provider) is one of the natural next steps called out in the README.
        </p>
        <Link
          href="/"
          className="mt-2 inline-flex items-center gap-2 rounded-lg border border-line bg-panel-2 px-4 py-2 text-sm font-medium text-paper transition-colors hover:border-signal/50"
        >
          <ArrowLeft size={15} />
          Continue shopping
        </Link>
      </div>
    </Container>
  );
}
