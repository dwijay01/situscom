import Link from "next/link";
import Image from "next/image";
import { siteConfig, navConfig } from "@/config/site";
import { Code2, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="site-footer" className="relative border-t border-[var(--color-border-default)] bg-[var(--color-bg-secondary)]">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-dots opacity-30 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid grid-cols-1 gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo.png"
                alt="SitusCom"
                width={140}
                height={40}
                className="h-9 w-auto"
              />
            </Link>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-xs">
              {siteConfig.description.slice(0, 120)}...
            </p>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] hover:text-[var(--color-brand-green)] hover:bg-[var(--color-bg-elevated)] transition-all duration-200"
                aria-label="GitHub"
              >
                <Code2 className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] hover:text-[var(--color-brand-green)] hover:bg-[var(--color-bg-elevated)] transition-all duration-200"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="mailto:hello@situscom.com"
                className="p-2 rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] hover:text-[var(--color-brand-green)] hover:bg-[var(--color-bg-elevated)] transition-all duration-200"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-text-primary)] uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <ul className="space-y-3">
              {navConfig.mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-brand-green)] transition-colors duration-200"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-text-primary)] uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              {[
                "AI Integration",
                "Face Recognition",
                "Custom Web Apps",
                "Enterprise SaaS",
                "HRIS Systems",
                "Mobile Development",
              ].map((service) => (
                <li key={service}>
                  <Link
                    href={"/services" as any}
                    className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-brand-green)] transition-colors duration-200"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-text-primary)] uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[var(--color-brand-green)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--color-text-secondary)]">hello@situscom.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[var(--color-brand-green)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--color-text-secondary)]">+62 812 3456 7890</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[var(--color-brand-green)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--color-text-secondary)]">Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[var(--color-border-subtle)] py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--color-text-muted)]">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href={"/privacy" as any} className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] transition-colors">
              Privacy Policy
            </Link>
            <Link href={"/terms" as any} className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
