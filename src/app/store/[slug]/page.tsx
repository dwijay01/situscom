import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ShoppingCart,
  ExternalLink,
  Download,
  Server,
  CheckCircle2,
  MessageSquare,
  ChevronRight,
} from "lucide-react";
import { sampleProducts } from "@/types/product";
import { ProductCard } from "@/components/store/product-card";

function formatCurrency(amount: number, currency: string = "IDR"): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Generate static params for all products
export function generateStaticParams() {
  return sampleProducts.map((product) => ({
    slug: product.slug,
  }));
}

// Generate metadata dynamically
export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const product = sampleProducts.find((p) => p.slug === slug);
    if (!product) return { title: "Product Not Found" };

    return {
      title: `${product.name} — Source Code`,
      description: product.description,
      openGraph: {
        title: product.name,
        description: product.description,
        type: "website",
      },
    };
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = sampleProducts.find((p) => p.slug === slug);

  if (!product) notFound();

  const relatedProducts = sampleProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] mb-8">
          <Link href="/store" className="hover:text-[var(--color-brand-green)] transition-colors">
            Store
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[var(--color-text-secondary)]">{product.name}</span>
        </nav>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left: Product Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Product Header */}
            <div>
              {/* Category + Downloads */}
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-lg bg-[var(--color-brand-green-glow-strong)] text-[var(--color-brand-green)] border border-[var(--color-border-hover)]">
                  {product.category}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
                  <Download className="w-3.5 h-3.5" />
                  {product.downloads} downloads
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-4">
                {product.name}
              </h1>

              <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed">
                {product.longDescription || product.description}
              </p>
            </div>

            {/* Hero Image / Preview */}
            <div className="relative h-64 md:h-80 rounded-2xl bg-gradient-to-br from-[var(--color-bg-tertiary)] to-[var(--color-bg-elevated)] overflow-hidden border border-[var(--color-border-default)]">
              <div className="absolute inset-0 bg-grid opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-3xl bg-[var(--color-brand-green-glow-strong)] flex items-center justify-center">
                  <span className="text-4xl font-bold text-[var(--color-brand-green)]">
                    {product.name
                      .split(" ")
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join("")}
                  </span>
                </div>
              </div>
              {product.demoUrl && (
                <a
                  href={product.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-bg-primary)]/80 backdrop-blur-sm text-sm font-medium text-[var(--color-brand-green)] border border-[var(--color-border-hover)] hover:bg-[var(--color-bg-primary)] transition-all duration-200"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}
            </div>

            {/* Tech Stack */}
            <div>
              <h2 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
                Tech Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {product.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-sm font-medium rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] border border-[var(--color-border-subtle)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-brand-green)] transition-all duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Features */}
            <div>
              <h2 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
                Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 p-3 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[var(--color-brand-green)] flex-shrink-0" />
                    <span className="text-sm text-[var(--color-text-secondary)]">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Server Requirements */}
            {product.serverRequirements && (
              <div>
                <h2 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
                  Server Requirements
                </h2>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)]">
                  <Server className="w-5 h-5 text-[var(--color-brand-green)] mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {product.serverRequirements}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right: Pricing Sidebar (Sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="border-gradient p-6 space-y-6">
                {/* Price */}
                <div>
                  <div className="text-sm text-[var(--color-text-muted)] mb-1">Price</div>
                  <div className="text-3xl font-bold text-gradient-green">
                    {formatCurrency(product.price, product.currency)}
                  </div>
                </div>

                {/* Buy Button */}
                <Link
                  href={`/checkout?product=${product.slug}`}
                  id={`buy-now-${product.slug}`}
                  className="flex items-center justify-center gap-2 w-full px-6 py-4 text-base font-semibold rounded-xl btn-primary"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Buy Now
                </Link>

                {/* What's Included */}
                <div className="space-y-3 pt-4 border-t border-[var(--color-border-subtle)]">
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                    What&apos;s Included
                  </h3>
                  {[
                    "Complete Source Code",
                    "Database Schema & Migrations",
                    "Documentation",
                    "Free Updates (6 months)",
                    "Email Support",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-brand-green)]" />
                      <span className="text-xs text-[var(--color-text-secondary)]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Upselling */}
                <div className="pt-4 border-t border-[var(--color-border-subtle)]">
                  <div className="p-4 rounded-xl bg-[var(--color-brand-green-glow)] border border-[var(--color-border-hover)]">
                    <h3 className="text-sm font-semibold text-[var(--color-brand-green)] mb-2">
                      Need Customization?
                    </h3>
                    <p className="text-xs text-[var(--color-text-secondary)] mb-3">
                      Tim kami siap mengkustomisasi source code ini sesuai kebutuhan bisnis Anda.
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-brand-green)] hover:underline"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Contact Agency
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">
              Related Products
            </h2>
            <Link
              href="/store"
              className="text-sm font-medium text-[var(--color-brand-green)] hover:underline flex items-center gap-1"
            >
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
