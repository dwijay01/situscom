"use client";

import { useState } from "react";
import { useSectionAnimation } from "@/hooks/use-animations";
import { ExternalLink, ChevronRight } from "lucide-react";

const categories = ["All", "Web App", "AI / ML", "Mobile", "Enterprise"];

const projects = [
  {
    title: "Smart Attendance HRIS",
    category: "Enterprise",
    description: "Sistem HRIS terintegrasi face recognition untuk absensi dan manajemen karyawan 500+ perusahaan.",
    techStack: ["Next.js", "Python", "TensorFlow", "PostgreSQL"],
    metrics: { users: "50K+", uptime: "99.9%", response: "<200ms" },
    image: null,
  },
  {
    title: "AI Customer Service Bot",
    category: "AI / ML",
    description: "Chatbot cerdas dengan NLP untuk layanan pelanggan e-commerce, menangani 10K+ pesan/hari secara otomatis.",
    techStack: ["Node.js", "OpenAI", "Redis", "WhatsApp API"],
    metrics: { handled: "10K+/day", accuracy: "95%", languages: "3" },
    image: null,
  },
  {
    title: "E-Commerce Platform",
    category: "Web App",
    description: "Platform marketplace multi-vendor dengan payment gateway terintegrasi dan dashboard analytics real-time.",
    techStack: ["Next.js", "Prisma", "Midtrans", "Cloudflare"],
    metrics: { transactions: "100K+", vendors: "200+", gmv: "$2M+" },
    image: null,
  },
  {
    title: "Inventory Management System",
    category: "Enterprise",
    description: "Sistem manajemen inventori untuk warehouse chain dengan barcode scanning dan prediksi stok AI.",
    techStack: ["React", "Express", "MongoDB", "TensorFlow.js"],
    metrics: { warehouses: "15+", skus: "50K+", accuracy: "99.5%" },
    image: null,
  },
  {
    title: "Telemedicine App",
    category: "Mobile",
    description: "Aplikasi kesehatan digital dengan video call, resep elektronik, dan integrasi lab online.",
    techStack: ["React Native", "WebRTC", "Node.js", "PostgreSQL"],
    metrics: { doctors: "500+", patients: "100K+", consultations: "1M+" },
    image: null,
  },
  {
    title: "Document OCR Processor",
    category: "AI / ML",
    description: "Sistem OCR cerdas untuk ekstraksi data dari KTP, SIM, dan dokumen bisnis dengan akurasi tinggi.",
    techStack: ["Python", "Tesseract", "FastAPI", "Docker"],
    metrics: { documents: "500K+", accuracy: "98%", speed: "< 2s" },
    image: null,
  },
];

export function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const sectionRef = useSectionAnimation();

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio-section" className="relative py-24 md:py-32">
      <div ref={sectionRef} className="section-animate mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-green)] mb-4">
            Our Work
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-chrome mb-4">
            Case Studies
          </h2>
          <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto text-lg">
            Proyek-proyek yang telah kami bangun dan deliver untuk klien enterprise
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                activeFilter === cat
                  ? "bg-[var(--color-brand-green)] text-[var(--color-bg-primary)] shadow-[0_0_15px_rgba(57,255,20,0.3)]"
                  : "bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] hover:text-[var(--color-brand-green)] hover:bg-[var(--color-bg-elevated)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              className="group border-gradient overflow-hidden hover:bg-[var(--color-bg-card-hover)] transition-all duration-500"
            >
              {/* Thumbnail placeholder with gradient */}
              <div className="relative h-48 bg-gradient-to-br from-[var(--color-bg-tertiary)] to-[var(--color-bg-elevated)] overflow-hidden">
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-[var(--color-brand-green)] opacity-20 group-hover:opacity-40 transition-opacity duration-500">
                    {project.title.split(" ").map(w => w[0]).join("")}
                  </span>
                </div>
                {/* Category badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-md bg-[var(--color-bg-primary)]/80 text-[var(--color-brand-green)] border border-[var(--color-border-hover)] backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[var(--color-brand-green)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-brand-green)] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[10px] font-medium rounded bg-[var(--color-bg-elevated)] text-[var(--color-text-muted)] border border-[var(--color-border-subtle)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Metrics */}
                <div className="flex items-center gap-4 pt-4 border-t border-[var(--color-border-subtle)]">
                  {Object.entries(project.metrics).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-sm font-bold text-[var(--color-brand-green)]">{value}</div>
                      <div className="text-[10px] text-[var(--color-text-muted)] capitalize">{key}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="/portfolio"
            id="portfolio-cta"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-xl btn-secondary"
          >
            View All Projects
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
