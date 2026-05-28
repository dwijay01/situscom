"use client";

import Link from "next/link";
import { ShoppingCart, Eye, Star } from "lucide-react";
import type { ProductCardProps } from "@/types/product";

function formatCurrency(amount: number, currency: string = "IDR"): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function ProductCard({ product }: ProductCardProps) {
  const techStackArray = typeof product.techStack === 'string' 
    ? JSON.parse(product.techStack || '[]') 
    : product.techStack;
  return (
    <Link
      href={`/store/${product.slug}`}
      id={`product-card-${product.slug}`}
      className="group block border-gradient overflow-hidden hover:bg-[var(--color-bg-card-hover)] transition-all duration-500"
    >
      {/* Thumbnail */}
      <div className="relative h-48 bg-gradient-to-br from-[var(--color-bg-tertiary)] to-[var(--color-bg-elevated)] overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />

        {/* Product initials as placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-2xl bg-[var(--color-brand-green-glow-strong)] flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
            <span className="text-2xl font-bold text-[var(--color-brand-green)]">
              {product.name
                .split(" ")
                .slice(0, 2)
                .map((w) => w[0])
                .join("")}
            </span>
          </div>
        </div>

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-md bg-[var(--color-bg-primary)]/80 text-[var(--color-brand-green)] border border-[var(--color-border-hover)] backdrop-blur-sm">
            {product.category}
          </span>
        </div>

        {/* Downloads count */}
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 text-[10px] font-medium rounded-md bg-[var(--color-bg-primary)]/80 text-[var(--color-text-muted)] backdrop-blur-sm">
            {product.downloads} downloads
          </span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[var(--color-brand-green)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-bg-primary)]/90 text-sm font-medium text-[var(--color-brand-green)] opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100 transition-all duration-300 delay-100">
            <Eye className="w-4 h-4" />
            View Details
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title */}
        <h3 className="text-base font-semibold text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-brand-green)] transition-colors duration-300 line-clamp-1">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1 mb-4">
          {techStackArray.slice(0, 4).map((tech: string) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-[9px] font-medium rounded bg-[var(--color-bg-elevated)] text-[var(--color-text-muted)] border border-[var(--color-border-subtle)]"
            >
              {tech}
            </span>
          ))}
          {techStackArray.length > 4 && (
            <span className="px-2 py-0.5 text-[9px] font-medium rounded bg-[var(--color-bg-elevated)] text-[var(--color-text-muted)]">
              +{techStackArray.length - 4}
            </span>
          )}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border-subtle)]">
          <div>
            <div className="text-lg font-bold text-gradient-green">
              {formatCurrency(product.price, product.currency)}
            </div>
          </div>
          <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--color-brand-green-glow)] text-[var(--color-brand-green)] text-xs font-semibold group-hover:bg-[var(--color-brand-green)] group-hover:text-[var(--color-bg-primary)] transition-all duration-300">
            <ShoppingCart className="w-3.5 h-3.5" />
            Buy
          </div>
        </div>
      </div>
    </Link>
  );
}
