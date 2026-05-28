"use client";

import { useSectionAnimation } from "@/hooks/use-animations";
import {
  Cpu,
  Fingerprint,
  Globe,
  Building2,
  Smartphone,
  Bot,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Cpu,
    title: "AI Integration & Automation",
    description:
      "Integrasikan kecerdasan buatan ke dalam operasional bisnis Anda. Dari chatbot cerdas hingga sistem prediksi otomatis yang menghemat waktu dan biaya.",
    features: ["Machine Learning", "NLP Chatbots", "Predictive Analytics"],
  },
  {
    icon: Fingerprint,
    title: "Face Recognition & Biometric",
    description:
      "Sistem pengenalan wajah untuk absensi, akses kontrol, dan verifikasi identitas. Terintegrasi dengan HRIS enterprise.",
    features: ["Attendance System", "Access Control", "Identity Verification"],
  },
  {
    icon: Building2,
    title: "Enterprise HRIS",
    description:
      "Sistem manajemen SDM terpadu: payroll otomatis, manajemen cuti, rekrutmen, hingga performance review terintegrasi.",
    features: ["Payroll Automation", "Leave Management", "Performance Review"],
  },
  {
    icon: Globe,
    title: "Custom Web Applications",
    description:
      "Aplikasi web kustom dengan arsitektur modern, performa tinggi, dan skala enterprise. Next.js, React, Node.js, dan cloud-native.",
    features: ["Next.js / React", "API Development", "Cloud Architecture"],
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description:
      "Aplikasi mobile cross-platform dengan React Native atau Flutter. UI/UX premium dengan performa native.",
    features: ["React Native", "Flutter", "Cross-Platform"],
  },
  {
    icon: Bot,
    title: "Chatbot & Automation",
    description:
      "Bot otomatis untuk WhatsApp, Telegram, dan platform lainnya. Customer service 24/7 tanpa intervensi manual.",
    features: ["WhatsApp Bot", "Telegram Bot", "Auto-Reply System"],
  },
];

export function ServicesSection() {
  const sectionRef = useSectionAnimation();

  return (
    <section
      id="services-section"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[var(--color-bg-secondary)]" />
      <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />

      <div ref={sectionRef} className="section-animate relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-green)] mb-4">
            What We Build
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-chrome mb-4">
            Premium Solutions
          </h2>
          <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto text-lg">
            Solusi digital end-to-end yang dirancang untuk mengotomatisasi dan menskalakan bisnis Anda
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group border-gradient p-6 md:p-8 hover:bg-[var(--color-bg-card-hover)] transition-all duration-500 cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-[var(--color-brand-green-glow-strong)] flex items-center justify-center mb-5 group-hover:shadow-[0_0_20px_rgba(57,255,20,0.2)] transition-all duration-500">
                  <Icon className="w-6 h-6 text-[var(--color-brand-green)]" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3 group-hover:text-[var(--color-brand-green)] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Feature tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="inline-flex px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider rounded-md bg-[var(--color-bg-elevated)] text-[var(--color-text-muted)] border border-[var(--color-border-subtle)]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Learn more link */}
                <div className="flex items-center gap-1 text-sm font-medium text-[var(--color-brand-green)] opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  Learn more
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Link
            href="/services"
            id="services-cta"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-xl btn-secondary"
          >
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
