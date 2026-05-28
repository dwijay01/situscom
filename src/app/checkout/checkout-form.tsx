"use client";

import { useState, useTransition } from "react";
import { createCheckout } from "./actions";

interface CheckoutFormProps {
  productId: string;
  defaultEmail: string;
  defaultName: string;
}

export function CheckoutForm({ productId, defaultEmail, defaultName }: CheckoutFormProps) {
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);
    formData.append("productId", productId);

    startTransition(async () => {
      const res = await createCheckout(formData);
      
      if (res?.error) {
        setError(res.error);
      } else if (res?.redirectUrl) {
        // Redirect to Midtrans Snap UI
        window.location.href = res.redirectUrl;
      }
    });
  };

  return (
    <div className="border-gradient p-6 md:p-8">
      <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6">
        Customer Information
      </h2>
      
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-[var(--color-error)]/10 border border-[var(--color-error)]/20 text-sm text-[var(--color-error)]">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            defaultValue={defaultName}
            className="w-full px-4 py-3 text-sm rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-default)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-border-active)] focus:ring-1 focus:ring-[var(--color-brand-green)]/20 transition-all duration-200"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            defaultValue={defaultEmail}
            readOnly={!!defaultEmail}
            className={`w-full px-4 py-3 text-sm rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-default)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-border-active)] focus:ring-1 focus:ring-[var(--color-brand-green)]/20 transition-all duration-200 ${defaultEmail ? 'opacity-70 cursor-not-allowed' : ''}`}
            placeholder="you@example.com"
          />
          {!defaultEmail && (
            <p className="mt-2 text-xs text-[var(--color-text-muted)]">
              We&apos;ll create an account for you using this email to access your downloads.
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full mt-8 flex items-center justify-center gap-2 px-6 py-4 text-base font-semibold rounded-xl btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? (
            <>
              <div className="w-5 h-5 border-2 border-[var(--color-bg-primary)] border-t-transparent rounded-full animate-spin" />
              Initializing Payment...
            </>
          ) : (
            "Pay Now"
          )}
        </button>
      </form>
    </div>
  );
}
