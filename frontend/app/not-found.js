import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-6 py-32 text-center">
      <p className="font-mono text-6xl text-accent">404</p>
      <h1 className="mt-4 font-display text-2xl text-paper">Key not found</h1>
      <p className="mt-2 text-sm text-muted">
        That page doesn&apos;t exist, or it was removed.
      </p>
      <Link href="/" className="btn-primary mt-6 inline-flex">
        Back to home
      </Link>
    </div>
  );
}
