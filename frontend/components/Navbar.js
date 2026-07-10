"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ShoppingBag, User, Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { href: "/products", label: "Shop" },
    { href: "/products?category=keyboards", label: "Keyboards" },
    { href: "/products?category=keycaps", label: "Keycaps" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-xl font-bold tracking-tight">
          KEY<span className="text-accent">CRAFT</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="font-mono text-sm uppercase tracking-wide text-muted transition-colors hover:text-paper"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {user?.role === "admin" && (
            <Link href="/admin" className="hidden md:block" title="Admin dashboard">
              <LayoutDashboard size={20} className="text-muted hover:text-accent" />
            </Link>
          )}

          {user ? (
            <div className="hidden items-center gap-3 md:flex">
              <Link href="/orders" className="text-muted hover:text-paper" title="My orders">
                <User size={20} />
              </Link>
              <button onClick={logout} className="text-muted hover:text-paper" title="Log out">
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden font-mono text-sm uppercase tracking-wide text-muted hover:text-paper md:block"
            >
              Log in
            </Link>
          )}

          <Link href="/cart" className="relative">
            <ShoppingBag size={20} />
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-ink">
                {itemCount}
              </span>
            )}
          </Link>

          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-ink px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {links.map((l) => (
              <Link key={l.label} href={l.href} className="font-mono text-sm uppercase text-muted" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            {user ? (
              <>
                <Link href="/orders" className="font-mono text-sm uppercase text-muted" onClick={() => setOpen(false)}>
                  My Orders
                </Link>
                {user.role === "admin" && (
                  <Link href="/admin" className="font-mono text-sm uppercase text-muted" onClick={() => setOpen(false)}>
                    Admin
                  </Link>
                )}
                <button onClick={logout} className="text-left font-mono text-sm uppercase text-muted">
                  Log out
                </button>
              </>
            ) : (
              <Link href="/login" className="font-mono text-sm uppercase text-muted" onClick={() => setOpen(false)}>
                Log in
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
