import Link from "next/link";
import Container from "@/components/ui/Container";
import { categories } from "@/data/mockData";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-panel">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-signal font-display text-sm font-bold text-white">
              C
            </span>
            <span className="font-display text-lg font-bold tracking-wide text-paper">
              CALIBER
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-mute">
            Precision retail for people who read the spec sheet - PC games, hardware,
            sports gear, and home appliances, treated with the same instrumented
            attention.
          </p>
        </div>

        <FooterColumn title="Shop">
          {categories.map((category) => (
            <FooterLink key={category.id} href={`/category/${category.slug}`}>
              {category.name}
            </FooterLink>
          ))}
          <FooterLink href="/deals">Today&apos;s Deals</FooterLink>
        </FooterColumn>

        <FooterColumn title="Support">
          <FooterLink href="#">Shipping &amp; Returns</FooterLink>
          <FooterLink href="#">Track an Order</FooterLink>
          <FooterLink href="#">Warranty</FooterLink>
          <FooterLink href="#">Contact Us</FooterLink>
        </FooterColumn>

        <FooterColumn title="Company">
          <FooterLink href="#">About Caliber</FooterLink>
          <FooterLink href="#">Careers</FooterLink>
          <FooterLink href="#">Press</FooterLink>
          <FooterLink href="#">Sustainability</FooterLink>
        </FooterColumn>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <p className="font-mono text-xs text-mute">
            © {new Date().getFullYear()} Caliber. Demo storefront built for portfolio
            purposes.
          </p>
          <p className="font-mono text-xs text-mute">Built with Next.js, React &amp; Tailwind CSS</p>
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-paper">
        {title}
      </h3>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }) {
  return (
    <Link href={href} className="text-sm text-mute transition-colors hover:text-paper">
      {children}
    </Link>
  );
}
