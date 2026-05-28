import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

function formatCurrency(amount: number, currency: string = "IDR"): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export default async function PurchasesPage() {
  const session = await auth();
  
  if (!session?.user?.email) return null;

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      orders: {
        orderBy: { createdAt: "desc" },
        include: {
          items: {
            include: { product: true }
          }
        }
      }
    }
  });

  if (!user) return null;

  return (
    <div className="space-y-8 animate-[fade-in_0.5s_ease-out_forwards]">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
          Purchase History
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          View all your orders, invoices, and payment statuses.
        </p>
      </div>

      <div className="border-gradient rounded-xl overflow-hidden bg-[var(--color-bg-card)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[var(--color-bg-tertiary)] border-b border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] uppercase text-xs font-semibold">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Items</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-subtle)]">
              {user.orders.length > 0 ? (
                user.orders.map((order) => (
                  <tr key={order.id} className="hover:bg-[var(--color-bg-tertiary)] transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-[var(--color-text-primary)]">
                      {order.id.slice(-8).toUpperCase()}
                    </td>
                    <td className="px-6 py-4 text-[var(--color-text-secondary)]">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        {order.items.map(item => (
                          <div key={item.id} className="text-[var(--color-text-primary)]">
                            {item.product.name}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-[var(--color-text-primary)]">
                      {formatCurrency(Number(order.totalAmount), order.currency)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-xs font-semibold rounded-md ${
                        order.status === 'PAID' ? 'bg-[var(--color-success)]/10 text-[var(--color-success)] border border-[var(--color-success)]/20' :
                        order.status === 'PENDING' ? 'bg-[var(--color-warning)]/10 text-[var(--color-warning)] border border-[var(--color-warning)]/20' :
                        'bg-[var(--color-error)]/10 text-[var(--color-error)] border border-[var(--color-error)]/20'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-[var(--color-text-muted)]">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
