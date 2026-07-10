"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import api from "@/lib/api";
import Loader from "@/components/Loader";

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<Loader label="Confirming payment" />}>
      <CheckoutSuccessInner />
    </Suspense>
  );
}

function CheckoutSuccessInner() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { clearCart } = useCart();
  const [status, setStatus] = useState("verifying");
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (!sessionId) {
      setStatus("error");
      return;
    }
    api
      .get(`/orders/checkout-session/${sessionId}`)
      .then((res) => {
        setOrder(res.data.data);
        setStatus("success");
        clearCart();
      })
      .catch(() => setStatus("error"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  if (status === "verifying") return <Loader label="Confirming payment" />;

  if (status === "error") {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <h1 className="font-display text-2xl text-paper">We couldn&apos;t confirm that payment</h1>
        <p className="mt-2 text-sm text-muted">
          If you were charged, check your order history — it may still be processing.
        </p>
        <Link href="/orders" className="btn-primary mt-6 inline-flex">
          View orders
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-6 py-24 text-center">
      <h1 className="font-display text-2xl text-paper">Payment confirmed</h1>
      <p className="mt-2 text-sm text-muted">
        Order #{order?._id?.slice(-8)} — total ${order?.totalPrice?.toFixed(2)}
      </p>
      <Link href="/orders" className="btn-primary mt-6 inline-flex">
        View order details
      </Link>
    </div>
  );
}
