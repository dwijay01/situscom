import type { Metadata } from "next";
import { ProductGrid } from "@/components/store/product-grid";
import { sampleProducts } from "@/types/product";

export const metadata: Metadata = {
  title: "Digital Store — Source Code Siap Pakai",
  description:
    "Beli source code premium siap pakai: HRIS, chatbot AI, e-commerce, POS, LMS, dan lainnya. Kode bersih, dokumentasi lengkap, support development.",
};

export default function StorePage() {
  // In production, this would fetch from database via Prisma
  const products = sampleProducts;

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-green)] mb-4">
            Digital Store
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-chrome mb-4">
            Source Code Siap Pakai
          </h1>
          <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed">
            Pilih dari koleksi source code premium kami. Kode bersih, arsitektur modern,
            dokumentasi lengkap, dan siap di-deploy.
          </p>
        </div>
      </div>

      {/* Product Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
