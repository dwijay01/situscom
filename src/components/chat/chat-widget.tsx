"use client";

import { useState } from "react";
import { MessageSquare, X, Send } from "lucide-react";

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("success");
        e.currentTarget.reset();
        // Auto close after 3 seconds
        setTimeout(() => setIsOpen(false), 3000);
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Box */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-80 sm:w-96 bg-[var(--color-bg-elevated)] border border-[var(--color-border-subtle)] rounded-2xl shadow-2xl overflow-hidden animate-[slide-up_0.2s_ease-out_forwards]">
          <div className="bg-[var(--color-bg-tertiary)] p-4 border-b border-[var(--color-border-subtle)] flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-[var(--color-text-primary)]">Chat with us</h3>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">We typically reply in a few minutes.</p>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4">
            {status === "success" ? (
              <div className="py-8 text-center">
                <div className="w-12 h-12 rounded-full bg-[var(--color-success)]/20 flex items-center justify-center mx-auto mb-3">
                  <CheckIcon className="w-6 h-6 text-[var(--color-success)]" />
                </div>
                <h4 className="font-medium text-[var(--color-text-primary)] mb-1">Message Sent!</h4>
                <p className="text-sm text-[var(--color-text-secondary)]">We&apos;ll get back to you shortly via email.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {status === "error" && (
                  <div className="p-2 text-xs text-center text-[var(--color-error)] bg-[var(--color-error)]/10 rounded-lg">
                    Failed to send message. Please try again.
                  </div>
                )}
                
                <div>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full px-3 py-2 text-sm rounded-lg bg-[var(--color-bg-primary)] border border-[var(--color-border-default)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-brand-green)] transition-all"
                  />
                </div>
                <div>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="Email Address"
                    className="w-full px-3 py-2 text-sm rounded-lg bg-[var(--color-bg-primary)] border border-[var(--color-border-default)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-brand-green)] transition-all"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    required
                    rows={3}
                    placeholder="How can we help you?"
                    className="w-full px-3 py-2 text-sm rounded-lg bg-[var(--color-bg-primary)] border border-[var(--color-border-default)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-brand-green)] transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg btn-primary disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-[var(--color-brand-green)] text-[var(--color-bg-primary)] shadow-lg shadow-[var(--color-brand-green)]/30 flex items-center justify-center hover:scale-105 transition-transform"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>
    </div>
  );
}

function CheckIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
