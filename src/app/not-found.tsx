import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-primary)]">
      <div className="text-center max-w-md mx-auto px-4">
        {/* 404 Number */}
        <div className="text-8xl md:text-9xl font-bold text-gradient-green mb-4 leading-none">
          404
        </div>

        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-3">
          Page Not Found
        </h1>
        <p className="text-[var(--color-text-secondary)] mb-8">
          Halaman yang Anda cari tidak ditemukan atau telah dipindahkan.
        </p>

        <div className="flex items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl btn-primary"
          >
            <Home className="w-4 h-4" />
            Home
          </Link>
          <Link
            href="/store"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-xl btn-secondary"
          >
            Browse Store
          </Link>
        </div>
      </div>
    </div>
  );
}
