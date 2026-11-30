import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-kumi-bg px-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border-2 border-black/10 shadow-kumi-card text-center space-y-5">
        <div className="text-6xl">🗺️</div>
        <h1 className="text-3xl font-black text-kumi-text">404</h1>
        <p className="text-sm font-semibold text-kumi-muted">
          This page could not be found. Let&apos;s head back to your learning
          adventure!
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-2xl bg-kumi-yellow text-kumi-text font-black shadow-kumi-sm hover:opacity-95 transition-opacity"
          >
            Dashboard
          </Link>
          <Link
            href="/"
            className="px-6 py-3 rounded-2xl border-2 border-black/10 text-kumi-text font-black hover:bg-black/5 transition-colors"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
