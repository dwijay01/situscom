"use client";

import { useState, useTransition } from "react";
import { Download, CheckCircle2, Lock, FileArchive } from "lucide-react";
import { getDownloadUrl } from "./actions";
import { Purchase, Product } from "@prisma/client";

interface DownloadCardProps {
  purchase: Purchase & { product: Product };
}

export function DownloadCard({ purchase }: DownloadCardProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const { product } = purchase;

  const handleDownload = () => {
    setError("");
    startTransition(async () => {
      const res = await getDownloadUrl(purchase.id);
      if (res.error) {
        setError(res.error);
      } else if (res.url) {
        // Trigger download
        window.location.href = res.url;
      }
    });
  };

  return (
    <div className="flex flex-col border-gradient p-6 bg-[var(--color-bg-card)]">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-14 h-14 rounded-xl bg-[var(--color-bg-tertiary)] flex items-center justify-center border border-[var(--color-border-subtle)] shrink-0">
          <FileArchive className="w-6 h-6 text-[var(--color-brand-green)]" />
        </div>
        <div>
          <h3 className="font-semibold text-[var(--color-text-primary)] line-clamp-1">{product.name}</h3>
          <div className="text-xs text-[var(--color-text-muted)] mt-1">
            Purchased {new Date(purchase.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>

      <div className="text-xs text-[var(--color-text-secondary)] mb-6 flex-1">
        Includes complete source code, database schemas, and documentation.
      </div>

      {error && (
        <div className="mb-4 text-xs text-[var(--color-error)] text-center">
          {error}
        </div>
      )}

      <button
        onClick={handleDownload}
        disabled={isPending}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-xl bg-[var(--color-brand-green-glow)] text-[var(--color-brand-green)] hover:bg-[var(--color-brand-green)] hover:text-[var(--color-bg-primary)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? (
          <>
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            Generating Link...
          </>
        ) : (
          <>
            <Download className="w-4 h-4" />
            Download ZIP
          </>
        )}
      </button>

      <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-[var(--color-text-muted)]">
        <Lock className="w-3 h-3 text-[var(--color-success)]" />
        Secure, expiring link (5 mins)
      </div>
    </div>
  );
}
