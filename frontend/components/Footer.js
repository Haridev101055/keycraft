import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <p className="font-display text-lg font-bold">
            KEY<span className="text-accent">CRAFT</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-muted">
            Mechanical keyboards, artisan keycaps, and hand-lubed switches for people who type for a living.
          </p>
        </div>

        <div>
          <p className="eyebrow mb-4">Shop</p>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="/products" className="hover:text-paper">All Products</Link></li>
            <li><Link href="/products?category=keyboards" className="hover:text-paper">Keyboards</Link></li>
            <li><Link href="/products?category=keycaps" className="hover:text-paper">Keycaps</Link></li>
            <li><Link href="/products?category=switches" className="hover:text-paper">Switches</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Account</p>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="/login" className="hover:text-paper">Log in</Link></li>
            <li><Link href="/register" className="hover:text-paper">Create account</Link></li>
            <li><Link href="/orders" className="hover:text-paper">Order history</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Project</p>
          <ul className="space-y-2 text-sm text-muted">
            <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-paper">Source on GitHub</a></li>
            <li className="text-muted/70">Built with Next.js, Express &amp; MongoDB</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line px-6 py-6 text-center font-mono text-xs text-muted/60">
        © {new Date().getFullYear()} KEYCRAFT — a demo e-commerce project.
      </div>
    </footer>
  );
}
