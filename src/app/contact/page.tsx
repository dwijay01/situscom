"use client";

import { useState } from "react";
import { Send, Mail, Phone, MapPin, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    budget: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call - in production, this would hit a Server Action
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 rounded-full bg-[var(--color-brand-green-glow-strong)] flex items-center justify-center mx-auto mb-6">
            <Send className="w-8 h-8 text-[var(--color-brand-green)]" />
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-3">
            Message Sent!
          </h1>
          <p className="text-[var(--color-text-secondary)] mb-6">
            Terima kasih! Tim kami akan menghubungi Anda dalam 1x24 jam melalui email atau WhatsApp.
          </p>
          <a href="/" className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl btn-primary">
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-green)] mb-4">
            Get in Touch
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-chrome mb-4">
            Start Your Project
          </h1>
          <p className="text-[var(--color-text-secondary)] text-lg">
            Konsultasikan kebutuhan teknologi Anda. Free consultation, NDA protected.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="border-gradient p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-4 py-3 text-sm rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-default)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-border-active)] focus:ring-1 focus:ring-[var(--color-brand-green)]/20 transition-all duration-200"
                    placeholder="Nama lengkap"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-3 text-sm rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-default)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-border-active)] focus:ring-1 focus:ring-[var(--color-brand-green)]/20 transition-all duration-200"
                    placeholder="email@company.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full px-4 py-3 text-sm rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-default)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-border-active)] focus:ring-1 focus:ring-[var(--color-brand-green)]/20 transition-all duration-200"
                    placeholder="+62 812 3456 7890"
                  />
                </div>
                <div>
                  <label htmlFor="contact-company" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
                    Company
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={formState.company}
                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                    className="w-full px-4 py-3 text-sm rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-default)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-border-active)] focus:ring-1 focus:ring-[var(--color-brand-green)]/20 transition-all duration-200"
                    placeholder="Nama perusahaan"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-budget" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
                  Estimated Budget
                </label>
                <select
                  id="contact-budget"
                  value={formState.budget}
                  onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                  className="w-full px-4 py-3 text-sm rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-default)] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-border-active)] appearance-none cursor-pointer"
                >
                  <option value="">Select budget range</option>
                  <option value="< 10 Juta">&lt; Rp 10 Juta</option>
                  <option value="10-50 Juta">Rp 10 - 50 Juta</option>
                  <option value="50-100 Juta">Rp 50 - 100 Juta</option>
                  <option value="100-500 Juta">Rp 100 - 500 Juta</option>
                  <option value="> 500 Juta">&gt; Rp 500 Juta</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
                  Project Details *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 text-sm rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-default)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-border-active)] focus:ring-1 focus:ring-[var(--color-brand-green)]/20 transition-all duration-200 resize-none"
                  placeholder="Ceritakan tentang proyek Anda, kebutuhan teknis, timeline, dan hal lain yang relevan..."
                />
              </div>

              <button
                type="submit"
                id="contact-submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 text-base font-semibold rounded-xl btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-[var(--color-bg-primary)] border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Info Sidebar */}
          <div className="space-y-6">
            {/* Direct Contact */}
            <div className="border-gradient p-6 space-y-5">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                Direct Contact
              </h3>
              <div className="space-y-4">
                <a
                  href="mailto:hello@situscom.com"
                  className="flex items-center gap-3 p-3 rounded-xl bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-bg-elevated)] transition-all duration-200 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[var(--color-brand-green-glow-strong)] flex items-center justify-center group-hover:shadow-[0_0_10px_rgba(57,255,20,0.2)] transition-shadow">
                    <Mail className="w-5 h-5 text-[var(--color-brand-green)]" />
                  </div>
                  <div>
                    <div className="text-xs text-[var(--color-text-muted)]">Email</div>
                    <div className="text-sm font-medium text-[var(--color-text-primary)]">hello@situscom.com</div>
                  </div>
                </a>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-bg-elevated)] transition-all duration-200 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[var(--color-brand-green-glow-strong)] flex items-center justify-center group-hover:shadow-[0_0_10px_rgba(57,255,20,0.2)] transition-shadow">
                    <MessageSquare className="w-5 h-5 text-[var(--color-brand-green)]" />
                  </div>
                  <div>
                    <div className="text-xs text-[var(--color-text-muted)]">WhatsApp</div>
                    <div className="text-sm font-medium text-[var(--color-text-primary)]">+62 812 3456 7890</div>
                  </div>
                </a>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--color-bg-tertiary)]">
                  <div className="w-10 h-10 rounded-lg bg-[var(--color-brand-green-glow-strong)] flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[var(--color-brand-green)]" />
                  </div>
                  <div>
                    <div className="text-xs text-[var(--color-text-muted)]">Location</div>
                    <div className="text-sm font-medium text-[var(--color-text-primary)]">Indonesia (Remote-first)</div>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="border-gradient p-6 space-y-4">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
                FAQ
              </h3>
              {[
                {
                  q: "Berapa lama proses development?",
                  a: "Tergantung kompleksitas. MVP bisa 2-4 minggu, enterprise 2-6 bulan.",
                },
                {
                  q: "Apakah ada garansi?",
                  a: "Ya, kami memberikan garansi bug-fix 3 bulan setelah delivery.",
                },
                {
                  q: "Bagaimana dengan NDA?",
                  a: "Kami siap menandatangani NDA sebelum memulai diskusi teknis.",
                },
              ].map((faq) => (
                <div key={faq.q} className="space-y-1">
                  <div className="text-sm font-medium text-[var(--color-text-primary)]">{faq.q}</div>
                  <div className="text-xs text-[var(--color-text-muted)] leading-relaxed">{faq.a}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
