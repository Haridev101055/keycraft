"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import Rating from "./Rating";

export default function ReviewSection({ productId, reviews }) {
  const { user } = useAuth();
  const router = useRouter();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submitReview = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await api.post(`/reviews/${productId}`, { rating, comment });
      setComment("");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-16 border-t border-line pt-10">
      <h2 className="font-display text-xl text-paper">Customer reviews</h2>

      <div className="mt-6 space-y-6">
        {reviews.length === 0 && (
          <p className="text-sm text-muted">No reviews yet — be the first to leave one.</p>
        )}
        {reviews.map((r) => (
          <div key={r._id} className="border-b border-line pb-6">
            <div className="flex items-center justify-between">
              <p className="font-display text-sm text-paper">{r.name}</p>
              <Rating value={r.rating} />
            </div>
            <p className="mt-2 text-sm text-muted">{r.comment}</p>
          </div>
        ))}
      </div>

      {user ? (
        <form onSubmit={submitReview} className="mt-8 max-w-md space-y-4">
          <p className="eyebrow">Leave a review</p>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button type="button" key={n} onClick={() => setRating(n)}>
                <Star size={20} className={n <= rating ? "fill-amber text-amber" : "text-line"} />
              </button>
            ))}
          </div>
          <textarea
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your thoughts on the sound, feel, and build quality..."
            className="input-field min-h-24"
          />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button type="submit" disabled={submitting} className="btn-ghost">
            {submitting ? "Submitting..." : "Submit review"}
          </button>
        </form>
      ) : (
        <p className="mt-8 text-sm text-muted">
          <a href="/login" className="text-accent hover:underline">Log in</a> to leave a review.
        </p>
      )}
    </section>
  );
}
