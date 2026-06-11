"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  MessageSquare, 
  Settings, 
  LogOut,
  FolderOpen
} from "lucide-react";
import { signOut } from "next-auth/react";

const sidebarLinks = [
  { name: "Command Center", href: "/admin", icon: LayoutDashboard },
  { name: "Digital Store", href: "/admin/products", icon: Package },
  { name: "CRM Leads", href: "/admin/leads", icon: MessageSquare },
  { name: "User Accounts", href: "/admin/users", icon: Users },
  { name: "Portfolio & Frontpage", href: "/admin/portfolio", icon: FolderOpen },
  { name: "System Settings", href: "/admin/settings", icon: Settings },
] as const;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[var(--color-border-subtle)] bg-[var(--color-bg-tertiary)] hidden md:flex flex-col sticky top-0 h-screen">
        <div className="p-6 border-b border-[var(--color-border-subtle)]">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-[var(--color-brand-green)] flex items-center justify-center">
              <span className="font-bold text-[var(--color-bg-primary)]">SC</span>
            </div>
            <span className="font-bold tracking-wider text-[var(--color-text-primary)]">ADMIN</span>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/admin" && pathname.startsWith(link.href));
            const Icon = link.icon;
            
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive 
                    ? "bg-[var(--color-brand-green-glow-strong)] text-[var(--color-brand-green)] border border-[var(--color-border-hover)]" 
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-elevated)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                <Icon className="w-5 h-5" />
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-[var(--color-border-subtle)]">
          <button 
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-[var(--color-error)] hover:bg-[var(--color-error)]/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-tertiary)] sticky top-0 z-10">
          <span className="font-bold text-[var(--color-text-primary)]">SC Admin</span>
          {/* A real mobile menu would go here, simplified for this build */}
        </header>

        <div className="flex-1 overflow-y-auto bg-[var(--color-bg-primary)] p-6 lg:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}
