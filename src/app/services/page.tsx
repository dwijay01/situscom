import type { Metadata } from "next";
import {
  Cpu,
  Fingerprint,
  Building2,
  Globe,
  Smartphone,
  Bot,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services — Solusi Digital Premium",
  description:
    "Layanan pengembangan software premium: AI integration, face recognition, HRIS, custom web apps, mobile development, dan chatbot automation.",
};

const services = [
  {
    icon: Cpu,
    title: "AI Integration & Automation",
    description:
      "Integrasikan kecerdasan buatan ke dalam operasional bisnis Anda. Dari chatbot cerdas hingga sistem prediksi otomatis yang menghemat waktu dan biaya operasional.",
    features: [
      "Machine Learning model development & deployment",
      "Natural Language Processing (NLP) chatbots",
      "Predictive analytics & recommendation systems",
      "Computer vision & image recognition",
      "AI-powered document processing (OCR)",
      "Integration with OpenAI, Claude, Gemini APIs",
    ],
    caseStudy: "Reduced customer service workload by 70% for a fintech client",
  },
  {
    icon: Fingerprint,
    title: "Face Recognition & Biometric",
    description:
      "Sistem pengenalan wajah untuk absensi, akses kontrol, dan verifikasi identitas. Terintegrasi dengan HRIS enterprise untuk manajemen karyawan yang efisien.",
    features: [
      "Real-time face detection & recognition",
      "Liveness detection (anti-spoofing)",
      "Multi-camera support",
      "Attendance tracking integration",
      "Access control system (door/gate)",
      "Identity verification for KYC",
    ],
    caseStudy: "99.5% accuracy rate across 500+ employee deployments",
  },
  {
    icon: Building2,
    title: "Enterprise HRIS",
    description:
      "Sistem manajemen SDM terpadu: payroll otomatis, manajemen cuti, rekrutmen, performance review, dan training management terintegrasi dalam satu platform.",
    features: [
      "Automated payroll calculation (PPh 21, BPJS)",
      "Leave & attendance management",
      "Recruitment pipeline & ATS",
      "Performance review & KPI tracking",
      "Training management system",
      "Employee self-service portal",
    ],
    caseStudy: "Managed 5,000+ employees across 15 branches for a manufacturing company",
  },
  {
    icon: Globe,
    title: "Custom Web Applications",
    description:
      "Aplikasi web kustom dengan arsitektur modern, performa tinggi, dan skala enterprise. Dibangun dengan tech stack terkini dan best practices industri.",
    features: [
      "Next.js / React SPA & SSR applications",
      "RESTful & GraphQL API development",
      "Microservices architecture",
      "Cloud-native deployment (AWS, GCP, Cloudflare)",
      "Real-time features (WebSocket, SSE)",
      "Progressive Web Apps (PWA)",
    ],
    caseStudy: "Built a marketplace handling 100K+ monthly transactions",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description:
      "Aplikasi mobile cross-platform dengan React Native atau Flutter. UI/UX premium dengan performa mendekati native di iOS dan Android.",
    features: [
      "React Native & Flutter development",
      "iOS & Android native modules",
      "Offline-first architecture",
      "Push notifications & deep linking",
      "In-app purchases & subscriptions",
      "App Store & Play Store deployment",
    ],
    caseStudy: "Telemedicine app with 100K+ patients and 500+ doctors",
  },
  {
    icon: Bot,
    title: "Chatbot & Automation",
    description:
      "Bot otomatis untuk WhatsApp, Telegram, dan platform lainnya. Customer service 24/7, broadcast, auto-reply, dan integrasi CRM tanpa intervensi manual.",
    features: [
      "WhatsApp Business API bot",
      "Telegram bot development",
      "Auto-reply & template messages",
      "Broadcast & campaign management",
      "CRM/ERP integration",
      "Analytics & conversation tracking",
    ],
    caseStudy: "Handled 10K+ daily messages automatically for an e-commerce client",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-green)] mb-4">
            Our Services
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-chrome mb-4">
            Premium Development Solutions
          </h1>
          <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed">
            End-to-end digital solutions yang dirancang untuk mengotomatisasi, menskalakan, dan mentransformasi bisnis Anda
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={service.title}
                className="border-gradient p-6 md:p-10"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 ${!isEven ? 'lg:[direction:rtl] lg:[&>*]:[direction:ltr]' : ''}`}>
                  {/* Content */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-[var(--color-brand-green-glow-strong)] flex items-center justify-center">
                        <Icon className="w-7 h-7 text-[var(--color-brand-green)]" />
                      </div>
                      <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-[var(--color-text-secondary)] leading-relaxed">
                      {service.description}
                    </p>

                    {/* Case Study highlight */}
                    <div className="p-4 rounded-xl bg-[var(--color-brand-green-glow)] border border-[var(--color-border-hover)]">
                      <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-green)] mb-1">
                        Case Study
                      </div>
                      <p className="text-sm text-[var(--color-text-secondary)]">
                        {service.caseStudy}
                      </p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-4">
                      What&apos;s Included
                    </h3>
                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-3 p-3 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-brand-green)] mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-[var(--color-text-secondary)]">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="border-gradient p-8 md:p-12 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-3">
              Ready to Build?
            </h2>
            <p className="text-[var(--color-text-secondary)] mb-6">
              Konsultasikan kebutuhan teknologi Anda secara gratis. Kami siap membantu dari konsep hingga deployment.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-xl btn-primary"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
