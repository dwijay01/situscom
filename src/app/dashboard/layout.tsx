import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import {
  LayoutDashboard,
  Download,
  Receipt,
  Settings,
  LogOut,
} from "lucide-react";
import { SignOutButton } from "./sign-out-button";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const navItems = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Downloads", href: "/dashboard/downloads", icon: Download },
    { name: "Purchases", href: "/dashboard/purchases", icon: Receipt },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ] as const;

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] pt-16">
      <div className="flex flex-col md:flex-row max-w-7xl mx-auto">
        {/* Sidebar */}
        <aside className="w-full md:w-64 p-4 md:p-6 md:h-[calc(100vh-4rem)] md:sticky md:top-16 border-r border-[var(--color-border-subtle)] flex flex-col">
          <div className="mb-8 hidden md:block">
            <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
              Dashboard
            </h2>
            <p className="text-sm text-[var(--color-text-muted)] truncate mt-1">
              {session.user.email}
            </p>
          </div>

          <nav className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-4 md:pb-0 flex-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-brand-green)] hover:bg-[var(--color-bg-elevated)] transition-all shrink-0"
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto hidden md:block border-t border-[var(--color-border-subtle)] pt-4">
            <SignOutButton />
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 min-h-[calc(100vh-4rem)]">
          {children}
        </main>
      </div>
    </div>
  );
}
