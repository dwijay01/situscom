"use client";

import Link from "next/link";
import { ArrowRight, Code2, Cpu, Fingerprint, BarChart3 } from "lucide-react";
import { useEffect, useState, useRef } from "react";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated grid */}
      <div className="absolute inset-0 bg-grid" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(57,255,20,0.08),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_50%_at_80%_80%,rgba(57,255,20,0.04),transparent_70%)]" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[var(--color-brand-green)] opacity-[0.02] blur-3xl animate-[float_8s_ease-in-out_infinite]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[var(--color-brand-green)] opacity-[0.015] blur-3xl animate-[float_12s_ease-in-out_infinite_2s]" />

      {/* Gradient lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-[rgba(57,255,20,0.06)] to-transparent" />
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <GridBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--color-border-hover)] bg-[var(--color-brand-green-glow)] mb-8 animate-[fade-in_0.6s_ease-out_forwards]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-brand-green)] animate-pulse" />
            <span className="text-xs font-medium text-[var(--color-brand-green)]">
              Developer Agency & Digital Store
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 animate-[slide-up_0.8s_ease-out_forwards]">
            <span className="text-gradient-chrome">Automating Business</span>
            <br />
            <span className="text-gradient-chrome">Through </span>
            <span className="text-gradient-green">Intelligent Systems</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed animate-[slide-up_0.8s_ease-out_0.2s_forwards] opacity-0">
            Kami merancang solusi digital otomatis — dari integrasi AI, pengenalan wajah, hingga HRIS enterprise. 
            Atau dapatkan source code siap pakai dari digital store kami.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-[slide-up_0.8s_ease-out_0.4s_forwards] opacity-0">
            <Link
              href="/services"
              id="hero-cta-services"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-semibold rounded-xl btn-primary"
            >
              Explore Solutions
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/store"
              id="hero-cta-store"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-medium rounded-xl btn-secondary"
            >
              <Code2 className="w-5 h-5" />
              Browse Source Code
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 animate-[slide-up_0.8s_ease-out_0.6s_forwards] opacity-0">
            {[
              { value: 50, suffix: "+", label: "Projects Delivered" },
              { value: 30, suffix: "+", label: "Enterprise Clients" },
              { value: 15, suffix: "+", label: "AI Systems Deployed" },
              { value: 99, suffix: "%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="border-gradient p-4 md:p-6 group hover:bg-[var(--color-bg-card-hover)] transition-all duration-300">
                <div className="text-3xl md:text-4xl font-bold text-gradient-green mb-1">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs md:text-sm text-[var(--color-text-muted)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Feature Cards (visible on larger screens) */}
        <div className="hidden lg:block absolute top-1/3 -left-4 animate-[float_6s_ease-in-out_infinite]">
          <div className="glass p-3 rounded-xl flex items-center gap-3 glow-green">
            <div className="w-10 h-10 rounded-lg bg-[var(--color-brand-green-glow-strong)] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-[var(--color-brand-green)]" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[var(--color-text-primary)]">AI Integration</div>
              <div className="text-[10px] text-[var(--color-text-muted)]">Smart Automation</div>
            </div>
          </div>
        </div>

        <div className="hidden lg:block absolute top-1/4 -right-4 animate-[float_8s_ease-in-out_infinite_1s]">
          <div className="glass p-3 rounded-xl flex items-center gap-3 glow-green">
            <div className="w-10 h-10 rounded-lg bg-[var(--color-brand-green-glow-strong)] flex items-center justify-center">
              <Fingerprint className="w-5 h-5 text-[var(--color-brand-green)]" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[var(--color-text-primary)]">Face Recognition</div>
              <div className="text-[10px] text-[var(--color-text-muted)]">HRIS Biometric</div>
            </div>
          </div>
        </div>

        <div className="hidden lg:block absolute bottom-1/4 -right-8 animate-[float_7s_ease-in-out_infinite_2s]">
          <div className="glass p-3 rounded-xl flex items-center gap-3 glow-green">
            <div className="w-10 h-10 rounded-lg bg-[var(--color-brand-green-glow-strong)] flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-[var(--color-brand-green)]" />
            </div>
            <div>
              <div className="text-xs font-semibold text-[var(--color-text-primary)]">Enterprise SaaS</div>
              <div className="text-[10px] text-[var(--color-text-muted)]">Scalable Systems</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-bg-primary)] to-transparent pointer-events-none" />
    </section>
  );
}
