"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import CartLineItem from "@/components/CartLineItem";

export default function CartPage() {
  const { items, subtotal } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  const shipping = subtotal > 150 ? 0 : subtotal > 0 ? 12 : 0;
  const tax = Number((subtotal * 0.08).toFixed(2));
  const total = subtotal + shipping + tax;

  const goToCheckout = () => {
    router.push(user ? "/checkout" : "/login?redirect=/checkout");
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-2xl text-paper">Your cart is empty</h1>
        <p className="mt-2 text-sm text-muted">Add a few switches or a board to get started.</p>
        <Link href="/products" className="btn-primary mt-6 inline-flex">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="font-display text-2xl text-paper">Your cart</h1>

      <div className="mt-8 grid gap-10 md:grid-cols-3">
        <div className="md:col-span-2">
          {items.map((item) => (
            <CartLineItem key={item.product} item={item} />
          ))}
        </div>

        <div className="keycap h-fit p-6">
          <p className="eyebrow mb-4">Order summary</p>
          <div className="space-y-2 font-mono text-sm">
            <div className="flex justify-between text-muted">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t border-line pt-2 text-paper">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <button onClick={goToCheckout} className="btn-primary mt-6 w-full">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
