"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { user, loading } = useAuth();
  const router = useRouter();

  const [address, setAddress] = useState({
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loading && !user) router.push("/login?redirect=/checkout");
  }, [loading, user, router]);

  useEffect(() => {
    if (!loading && items.length === 0) router.push("/cart");
  }, [loading, items, router]);

  const shipping = subtotal > 150 ? 0 : 12;
  const tax = Number((subtotal * 0.08).toFixed(2));
  const total = subtotal + shipping + tax;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const orderItems = items.map((i) => ({ product: i.product, quantity: i.quantity }));

    try {
      if (paymentMethod === "stripe") {
        const res = await api.post("/orders/create-checkout-session", {
          items: orderItems,
        });
        window.location.href = res.data.data.url;
        return;
      }

      // Cash on delivery — creates the order immediately
      await api.post("/orders", {
        items: orderItems,
        shippingAddress: address,
        paymentMethod: "cod",
      });
      clearCart();
      router.push("/orders?placed=1");
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  if (loading || !user || items.length === 0) return null;

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="font-display text-2xl text-paper">Checkout</h1>

      <form onSubmit={handleSubmit} className="mt-8 space-y-8">
        <div>
          <p className="eyebrow mb-4">Shipping address</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              placeholder="Street address"
              className="input-field sm:col-span-2"
              value={address.street}
              onChange={(e) => setAddress({ ...address, street: e.target.value })}
            />
            <input
              required
              placeholder="City"
              className="input-field"
              value={address.city}
              onChange={(e) => setAddress({ ...address, city: e.target.value })}
            />
            <input
              placeholder="State / Province"
              className="input-field"
              value={address.state}
              onChange={(e) => setAddress({ ...address, state: e.target.value })}
            />
            <input
              required
              placeholder="Postal code"
              className="input-field"
              value={address.postalCode}
              onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
            />
            <input
              required
              placeholder="Country"
              className="input-field"
              value={address.country}
              onChange={(e) => setAddress({ ...address, country: e.target.value })}
            />
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4">Payment method</p>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setPaymentMethod("cod")}
              className={`keycap flex-1 p-4 text-left ${paymentMethod === "cod" ? "border-accent" : ""}`}
            >
              <p className="font-display text-sm text-paper">Cash on delivery</p>
              <p className="mt-1 text-xs text-muted">Pay when your order arrives</p>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod("stripe")}
              className={`keycap flex-1 p-4 text-left ${paymentMethod === "stripe" ? "border-accent" : ""}`}
            >
              <p className="font-display text-sm text-paper">Card (Stripe)</p>
              <p className="mt-1 text-xs text-muted">Secure checkout via Stripe</p>
            </button>
          </div>
        </div>

        <div className="keycap p-6">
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
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? "Placing order..." : paymentMethod === "stripe" ? "Continue to payment" : "Place order"}
        </button>
      </form>
    </div>
  );
}
