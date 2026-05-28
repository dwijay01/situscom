"use client";

import { useState, useEffect, useCallback } from "react";
import { useSectionAnimation } from "@/hooks/use-animations";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Ahmad Fauzi",
    role: "CTO, PT Teknologi Maju",
    content:
      "SitusCom berhasil mengintegrasikan face recognition ke sistem HRIS kami dalam waktu 3 minggu. Akurasi 99.5% dan sistem berjalan stabil sejak hari pertama deployment.",
    avatar: "AF",
  },
  {
    name: "Rina Sari Dewi",
    role: "CEO, StartupKu.id",
    content:
      "Platform e-commerce yang dibangun SitusCom mampu menangani 100K transaksi/bulan tanpa downtime. Arsitekturnya scalable dan timnya sangat profesional.",
    avatar: "RS",
  },
  {
    name: "Budi Santoso",
    role: "VP Engineering, FinanceApp",
    content:
      "AI chatbot yang dibangun SitusCom mengurangi beban customer service kami hingga 70%. ROI tercapai dalam bulan pertama setelah launch.",
    avatar: "BS",
  },
  {
    name: "Diana Putri",
    role: "Product Manager, HealthTech Corp",
    content:
      "Source code dari digital store SitusCom menghemat waktu development kami 2 bulan. Kode bersih, well-documented, dan mudah dikustomisasi.",
    avatar: "DP",
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const sectionRef = useSectionAnimation();

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  return (
    <section
      id="testimonials-section"
      className="relative py-24 md:py-32 overflow-hidden bg-[var(--color-bg-secondary)]"
    >
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />

      <div ref={sectionRef} className="section-animate relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-green)] mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-chrome mb-4">
            Trusted by Leaders
          </h2>
          <p className="text-[var(--color-text-secondary)] max-w-xl mx-auto text-lg">
            Apa kata klien kami tentang kolaborasi bersama SitusCom
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div
          className="relative max-w-3xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Main Card */}
          <div className="border-gradient p-8 md:p-12 text-center">
            {/* Quote Icon */}
            <div className="w-12 h-12 rounded-full bg-[var(--color-brand-green-glow-strong)] flex items-center justify-center mx-auto mb-6">
              <Quote className="w-6 h-6 text-[var(--color-brand-green)]" />
            </div>

            {/* Testimonial Text */}
            <p className="text-lg md:text-xl text-[var(--color-text-primary)] leading-relaxed mb-8 transition-all duration-500">
              &ldquo;{testimonials[currentIndex].content}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-brand-green)] to-[var(--color-brand-green-dark)] flex items-center justify-center text-sm font-bold text-[var(--color-bg-primary)]">
                {testimonials[currentIndex].avatar}
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-[var(--color-text-primary)]">
                  {testimonials[currentIndex].name}
                </div>
                <div className="text-xs text-[var(--color-text-muted)]">
                  {testimonials[currentIndex].role}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] hover:text-[var(--color-brand-green)] hover:bg-[var(--color-bg-elevated)] transition-all duration-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-[var(--color-brand-green)] w-6 shadow-[0_0_8px_rgba(57,255,20,0.4)]"
                      : "bg-[var(--color-bg-elevated)] hover:bg-[var(--color-text-muted)]"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] hover:text-[var(--color-brand-green)] hover:bg-[var(--color-bg-elevated)] transition-all duration-200"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
