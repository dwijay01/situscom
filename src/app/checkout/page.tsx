import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { CheckoutForm } from "./checkout-form";

function formatCurrency(amount: number, currency: string = "IDR"): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ product: string }>;
}) {
  const { product: productSlug } = await searchParams;

  if (!productSlug) {
    redirect("/store");
  }

  const product = await prisma.product.findUnique({
    where: { slug: productSlug },
  });

  if (!product || !product.isActive) {
    notFound();
  }

  const session = await auth();

  // If user is logged in, check if they already purchased it
  if (session?.user?.email) {
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        purchases: {
          where: { productId: product.id },
        },
      },
    });

    if (user?.purchases.length) {
      redirect("/dashboard/downloads");
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-[var(--color-bg-primary)]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-[var(--color-text-primary)] mb-4">
            Secure Checkout
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            Complete your purchase to instantly access the source code.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Checkout Form */}
          <div className="lg:col-span-7">
            <CheckoutForm 
              productId={product.id} 
              defaultEmail={session?.user?.email || ""} 
              defaultName={session?.user?.name || ""} 
            />
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="border-gradient p-6 md:p-8">
              <h2 className="text-lg font-semibold text-[var(--color-text-primary)] mb-6 pb-4 border-b border-[var(--color-border-subtle)]">
                Order Summary
              </h2>
              
              <div className="flex gap-4 mb-6">
                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[var(--color-bg-tertiary)] to-[var(--color-bg-elevated)] flex items-center justify-center border border-[var(--color-border-default)] shrink-0">
                  <span className="text-xl font-bold text-[var(--color-brand-green)]">
                    {product.name.split(" ").slice(0, 2).map((w) => w[0]).join("")}
                  </span>
                </div>
                <div>
                  <h3 className="font-medium text-[var(--color-text-primary)] mb-1">
                    {product.name}
                  </h3>
                  <div className="text-xs text-[var(--color-text-muted)] bg-[var(--color-bg-tertiary)] inline-block px-2 py-1 rounded">
                    {product.category}
                  </div>
                </div>
              </div>

              <div className="space-y-3 pb-6 border-b border-[var(--color-border-subtle)]">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-text-secondary)]">Subtotal</span>
                  <span className="text-[var(--color-text-primary)] font-medium">
                    {formatCurrency(product.price, product.currency)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-text-secondary)]">Taxes</span>
                  <span className="text-[var(--color-text-primary)] font-medium">Included</span>
                </div>
              </div>

              <div className="flex justify-between items-center mt-6">
                <span className="text-base font-semibold text-[var(--color-text-primary)]">Total</span>
                <span className="text-2xl font-bold text-gradient-green">
                  {formatCurrency(product.price, product.currency)}
                </span>
              </div>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[var(--color-text-muted)] bg-[var(--color-bg-tertiary)] p-3 rounded-xl border border-[var(--color-border-subtle)]">
                <svg className="w-4 h-4 text-[var(--color-success)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Secure payment powered by Midtrans
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
