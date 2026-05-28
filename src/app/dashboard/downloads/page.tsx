import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { DownloadCard } from "./download-card";

export default async function DownloadsPage() {
  const session = await auth();
  
  if (!session?.user?.email) return null;

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      purchases: {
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
          Your Downloads
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          Access and download the source code you&apos;ve purchased. Links are generated securely and expire after 5 minutes.
        </p>
      </div>

      {user.purchases.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {user.purchases.map((purchase) => (
            <DownloadCard key={purchase.id} purchase={purchase} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-[var(--color-bg-tertiary)] rounded-xl border border-[var(--color-border-subtle)] text-[var(--color-text-muted)]">
          You don&apos;t have any available downloads yet.
        </div>
      )}
    </div>
  );
}
