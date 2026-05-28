import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { Package, Download, Receipt, ArrowRight } from "lucide-react";

export default async function DashboardOverview() {
  const session = await auth();
  
  if (!session?.user?.email) return null;

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      _count: {
        select: { purchases: true, orders: true }
      },
      purchases: {
        take: 3,
        orderBy: { createdAt: "desc" },
        include: { product: true }
      }
    }
  });

  if (!user) return null;

  return (
    <div className="space-y-8 animate-[fade-in_0.5s_ease-out_forwards]">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
          Welcome back, {user.name || "Developer"}
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          Here is an overview of your account and recent purchases.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="p-6 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-[var(--color-brand-green-glow-strong)] flex items-center justify-center">
              <Package className="w-6 h-6 text-[var(--color-brand-green)]" />
            </div>
            <div>
              <div className="text-sm text-[var(--color-text-muted)]">Source Codes Owned</div>
              <div className="text-2xl font-bold text-[var(--color-text-primary)]">{user._count.purchases}</div>
            </div>
          </div>
        </div>
        
        <div className="p-6 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-[var(--color-bg-elevated)] flex items-center justify-center">
              <Receipt className="w-6 h-6 text-[var(--color-text-secondary)]" />
            </div>
            <div>
              <div className="text-sm text-[var(--color-text-muted)]">Total Orders</div>
              <div className="text-2xl font-bold text-[var(--color-text-primary)]">{user._count.orders}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Purchases */}
      <div className="border-gradient p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
            Recent Purchases
          </h2>
          <Link href="/dashboard/purchases" className="text-sm font-medium text-[var(--color-brand-green)] hover:underline flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {user.purchases.length > 0 ? (
          <div className="space-y-4">
            {user.purchases.map((purchase) => (
              <div key={purchase.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)] hover:border-[var(--color-border-hover)] transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg-primary)] flex items-center justify-center shrink-0">
                    <span className="font-bold text-[var(--color-text-primary)]">
                      {purchase.product.name.substring(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium text-[var(--color-text-primary)]">{purchase.product.name}</h3>
                    <p className="text-xs text-[var(--color-text-muted)]">Purchased on {new Date(purchase.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <Link
                  href="/dashboard/downloads"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-[var(--color-brand-green-glow)] text-[var(--color-brand-green)] hover:bg-[var(--color-brand-green)] hover:text-[var(--color-bg-primary)] transition-all shrink-0"
                >
                  <Download className="w-4 h-4" />
                  Go to Download
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-[var(--color-bg-tertiary)] rounded-xl border border-[var(--color-border-subtle)] text-[var(--color-text-muted)]">
            You haven&apos;t purchased any source code yet.
            <div className="mt-4">
              <Link href="/store" className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg btn-primary">
                Browse Store
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
