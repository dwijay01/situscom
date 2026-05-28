"use client";

import Link from "next/link";
import { useSectionAnimation } from "@/hooks/use-animations";
import { ArrowRight, Sparkles } from "lucide-react";

export function CTASection() {
  const sectionRef = useSectionAnimation();

  return (
    <section id="cta-section" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg-primary)] via-[var(--color-bg-secondary)] to-[var(--color-bg-primary)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(57,255,20,0.06),transparent_70%)]" />
      </div>

      <div ref={sectionRef} className="section-animate relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Decorative element */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--color-border-hover)] bg-[var(--color-brand-green-glow)] mb-8">
          <Sparkles className="w-3.5 h-3.5 text-[var(--color-brand-green)]" />
          <span className="text-xs font-medium text-[var(--color-brand-green)]">
            Start Building Today
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
          <span className="text-gradient-chrome">Siap Mengotomatisasi</span>
          <br />
          <span className="text-gradient-green">Bisnis Anda?</span>
        </h2>

        <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed">
          Konsultasikan kebutuhan teknologi Anda dengan tim kami, atau mulai dengan source code siap pakai dari digital store.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            id="cta-contact"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-xl btn-primary"
          >
            Mulai Proyek Anda
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/store"
            id="cta-store"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium rounded-xl btn-secondary"
          >
            Jelajahi Source Code
          </Link>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex items-center justify-center gap-8 text-xs text-[var(--color-text-muted)]">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" />
            Free Consultation
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" />
            NDA Protected
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" />
            24/7 Support
          </div>
        </div>
      </div>
    </section>
  );
}
