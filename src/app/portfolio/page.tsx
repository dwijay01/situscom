"use client";

import { useState } from "react";
import { ExternalLink, ChevronRight } from "lucide-react";
import Link from "next/link";

const categories = ["All", "Web App", "AI / ML", "Mobile", "Enterprise"];

const projects = [
  {
    title: "Smart Attendance HRIS",
    category: "Enterprise",
    description: "Sistem HRIS terintegrasi face recognition untuk absensi dan manajemen karyawan 500+ perusahaan. Modul lengkap: payroll, cuti, rekrutmen, dan performance review.",
    techStack: ["Next.js", "Python", "TensorFlow", "PostgreSQL", "Redis", "Docker"],
    metrics: { users: "50K+", uptime: "99.9%", response: "<200ms" },
    challenge: "Perusahaan manufaktur dengan 15 cabang membutuhkan sistem absensi terpusat yang bisa menangani ribuan karyawan secara real-time.",
    solution: "Kami membangun sistem HRIS dengan face recognition menggunakan model deep learning custom, terintegrasi dengan dashboard analytics untuk monitoring real-time.",
    results: "Waktu proses absensi berkurang 80%, eliminasi buddy-punching, dan otomasi payroll menghemat 40 jam kerja HR per bulan.",
  },
  {
    title: "AI Customer Service Bot",
    category: "AI / ML",
    description: "Chatbot cerdas dengan NLP untuk layanan pelanggan e-commerce, menangani 10K+ pesan/hari secara otomatis dengan akurasi 95%.",
    techStack: ["Node.js", "OpenAI", "Redis", "MongoDB", "WhatsApp API", "Docker"],
    metrics: { handled: "10K+/day", accuracy: "95%", languages: "3" },
    challenge: "E-commerce dengan 50K+ customer daily messages yang tidak bisa ditangani oleh tim CS manual.",
    solution: "Chatbot AI dengan NLP yang belajar dari historical conversations dan knowledge base produk.",
    results: "70% reduction in CS workload, 24/7 availability, dan customer satisfaction meningkat dari 3.2 ke 4.7/5.",
  },
  {
    title: "E-Commerce Platform",
    category: "Web App",
    description: "Platform marketplace multi-vendor dengan payment gateway terintegrasi, dashboard analytics real-time, dan sistem logistik otomatis.",
    techStack: ["Next.js", "Prisma", "PostgreSQL", "Midtrans", "Cloudflare", "Redis"],
    metrics: { transactions: "100K+", vendors: "200+", gmv: "$2M+" },
    challenge: "Startup membutuhkan marketplace yang bisa scale dari 0 ke ribuan vendor dengan multi-payment support.",
    solution: "Arsitektur Next.js dengan ISR untuk performa optimal, Midtrans untuk payment, dan Cloudflare R2 untuk aset management.",
    results: "Platform berhasil onboard 200+ vendor dalam 6 bulan dengan GMV $2M+ dan zero downtime.",
  },
  {
    title: "Inventory Management System",
    category: "Enterprise",
    description: "Sistem manajemen inventori untuk warehouse chain dengan barcode scanning, prediksi stok AI, dan multi-branch management.",
    techStack: ["React", "Express", "MongoDB", "TensorFlow.js", "React Native"],
    metrics: { warehouses: "15+", skus: "50K+", accuracy: "99.5%" },
    challenge: "Chain retail dengan 15 warehouse membutuhkan sistem inventori terpusat dengan prediksi demand.",
    solution: "Web dashboard + mobile app untuk stock opname dengan AI-powered demand forecasting.",
    results: "Stockout berkurang 60%, overstock turun 45%, dan efisiensi operasional meningkat 35%.",
  },
  {
    title: "Telemedicine App",
    category: "Mobile",
    description: "Aplikasi kesehatan digital dengan video call, resep elektronik, integrasi lab online, dan manajemen rekam medis.",
    techStack: ["React Native", "WebRTC", "Node.js", "PostgreSQL", "Firebase"],
    metrics: { doctors: "500+", patients: "100K+", consultations: "1M+" },
    challenge: "Healthtech startup membutuhkan platform telemedicine yang reliable untuk video consultation di koneksi internet Indonesia.",
    solution: "React Native app dengan adaptive bitrate video call, offline-first architecture, dan e-prescription system.",
    results: "1M+ konsultasi berhasil dilayani, rata-rata rating dokter 4.8/5, dan crash rate <0.1%.",
  },
  {
    title: "Document OCR Processor",
    category: "AI / ML",
    description: "Sistem OCR cerdas untuk ekstraksi data dari KTP, SIM, NPWP, dan dokumen bisnis dengan akurasi 98%+ untuk dokumen Indonesia.",
    techStack: ["Python", "FastAPI", "TensorFlow", "OpenCV", "Docker", "Redis"],
    metrics: { documents: "500K+", accuracy: "98%", speed: "< 2s" },
    challenge: "Perusahaan fintech membutuhkan KYC verification otomatis yang bisa memproses ribuan dokumen per jam.",
    solution: "Custom OCR model yang dilatih khusus untuk dokumen Indonesia (KTP, SIM, NPWP) dengan liveness detection.",
    results: "Waktu verifikasi KYC turun dari 24 jam ke <2 detik, false positive rate <2%.",
  },
];

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const expandedProject = projects.find((p) => p.title === selectedProject);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-green)] mb-4">
            Portfolio
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-chrome mb-4">
            Our Case Studies
          </h1>
          <p className="text-[var(--color-text-secondary)] text-lg">
            Proyek-proyek yang telah kami bangun dan deliver untuk klien enterprise di berbagai industri
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveFilter(cat);
                setSelectedProject(null);
              }}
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

        {/* Project Detail Modal/Expanded */}
        {expandedProject && (
          <div className="border-gradient p-6 md:p-10 mb-12 animate-[scale-in_0.3s_ease-out_forwards]">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-lg bg-[var(--color-brand-green-glow-strong)] text-[var(--color-brand-green)]">
                  {expandedProject.category}
                </span>
                <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">
                  {expandedProject.title}
                </h2>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] text-sm"
              >
                Close ✕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-brand-green)] mb-2">
                  Challenge
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {expandedProject.challenge}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-brand-green)] mb-2">
                  Solution
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {expandedProject.solution}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-brand-green)] mb-2">
                  Results
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {expandedProject.results}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-[var(--color-border-subtle)]">
              {expandedProject.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-medium rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] border border-[var(--color-border-subtle)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              onClick={() => setSelectedProject(selectedProject === project.title ? null : project.title)}
              className={`group border-gradient overflow-hidden cursor-pointer transition-all duration-500 hover:bg-[var(--color-bg-card-hover)] ${
                selectedProject === project.title ? "ring-1 ring-[var(--color-brand-green)]" : ""
              }`}
            >
              {/* Thumbnail */}
              <div className="relative h-48 bg-gradient-to-br from-[var(--color-bg-tertiary)] to-[var(--color-bg-elevated)] overflow-hidden">
                <div className="absolute inset-0 bg-grid opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-[var(--color-brand-green)] opacity-20 group-hover:opacity-40 transition-opacity">
                    {project.title.split(" ").map((w) => w[0]).join("")}
                  </span>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-md bg-[var(--color-bg-primary)]/80 text-[var(--color-brand-green)] border border-[var(--color-border-hover)] backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-brand-green)] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[10px] font-medium rounded bg-[var(--color-bg-elevated)] text-[var(--color-text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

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

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-xl btn-primary"
          >
            Discuss Your Project
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
