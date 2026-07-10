import { Star } from "lucide-react";

export default function Rating({ value = 0, count, size = 14 }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          className={n <= Math.round(value) ? "fill-amber text-amber" : "text-line"}
        />
      ))}
      {typeof count === "number" && (
        <span className="ml-1 font-mono text-xs text-muted">({count})</span>
      )}
    </div>
  );
}
