import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export default async function SettingsPage() {
  const session = await auth();
  
  if (!session?.user?.email) return null;

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) return null;

  return (
    <div className="space-y-8 animate-[fade-in_0.5s_ease-out_forwards]">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
          Account Settings
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          Manage your profile, email preferences, and developer API keys.
        </p>
      </div>

      <div className="border-gradient p-6 md:p-8 bg-[var(--color-bg-card)]">
        <h2 className="text-lg font-semibold text-[var(--color-text-primary)] mb-6">
          Profile Information
        </h2>
        
        <form className="space-y-6 max-w-xl">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              defaultValue={user.name || ""}
              className="w-full px-4 py-3 text-sm rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-default)] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-border-active)] focus:ring-1 focus:ring-[var(--color-brand-green)]/20 transition-all"
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
              Email Address (Cannot be changed)
            </label>
            <input
              id="email"
              type="email"
              defaultValue={user.email ?? ""}
              readOnly
              className="w-full px-4 py-3 text-sm rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-default)] text-[var(--color-text-muted)] opacity-70 cursor-not-allowed"
            />
          </div>

          <button
            type="button"
            className="px-6 py-3 text-sm font-semibold rounded-xl btn-primary"
          >
            Save Changes
          </button>
        </form>
      </div>

      <div className="border-gradient p-6 md:p-8 bg-[var(--color-bg-card)]">
        <h2 className="text-lg font-semibold text-[var(--color-text-primary)] mb-6">
          Developer Settings
        </h2>
        
        <div className="space-y-6 max-w-xl">
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
              Webhook URL (For update notifications)
            </label>
            <input
              type="url"
              placeholder="https://your-domain.com/webhook"
              className="w-full px-4 py-3 text-sm rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-default)] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-border-active)] focus:ring-1 focus:ring-[var(--color-brand-green)]/20 transition-all"
            />
            <p className="mt-2 text-xs text-[var(--color-text-muted)]">
              We will send a POST request to this URL when source code you own receives an update.
            </p>
          </div>
          
          <button
            type="button"
            className="px-6 py-3 text-sm font-semibold rounded-xl bg-[var(--color-bg-tertiary)] text-[var(--color-text-primary)] border border-[var(--color-border-subtle)] hover:bg-[var(--color-bg-elevated)] transition-all"
          >
            Update Webhook
          </button>
        </div>
      </div>
    </div>
  );
}
