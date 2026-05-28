"use client";

import { useState } from "react";
import { UserCog, Link as LinkIcon, Download, Search, CheckCircle, XCircle } from "lucide-react";

const dummyUsers = [
  { id: 1, name: "Budi Santoso", email: "budi@corporate.id", role: "USER", purchases: 2, joined: "2023-10-12" },
  { id: 2, name: "Andi Wijaya", email: "andi.w@startup.co", role: "USER", purchases: 0, joined: "2023-10-15" },
  { id: 3, name: "SitusCom Admin", email: "admin@situscom.com", role: "ADMIN", purchases: 5, joined: "2023-10-01" },
];

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");

  const filteredUsers = dummyUsers.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">User Accounts</h1>
          <p className="text-[var(--color-text-secondary)] mt-2">
            Manage your customers, licenses, and custom webhook URLs.
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-4 bg-[var(--color-bg-tertiary)] p-4 rounded-xl border border-[var(--color-border-subtle)]">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
          <input 
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[var(--color-bg-primary)] border border-[var(--color-border-default)] rounded-lg text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-green)]"
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-[var(--color-bg-tertiary)] rounded-xl border border-[var(--color-border-subtle)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[var(--color-bg-elevated)] border-b border-[var(--color-border-subtle)]">
              <tr>
                <th className="px-6 py-4 font-semibold text-[var(--color-text-secondary)]">User</th>
                <th className="px-6 py-4 font-semibold text-[var(--color-text-secondary)]">Role</th>
                <th className="px-6 py-4 font-semibold text-[var(--color-text-secondary)] text-center">Purchases</th>
                <th className="px-6 py-4 font-semibold text-[var(--color-text-secondary)]">Joined</th>
                <th className="px-6 py-4 font-semibold text-[var(--color-text-secondary)] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-subtle)]">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-[var(--color-bg-elevated)]/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[var(--color-brand-green-glow-strong)] flex items-center justify-center text-[var(--color-brand-green)] font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-[var(--color-text-primary)]">{user.name}</div>
                        <div className="text-xs text-[var(--color-text-muted)]">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      user.role === 'ADMIN' 
                        ? 'bg-purple-500/10 text-purple-400' 
                        : 'bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)]'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-1 text-[var(--color-text-primary)] font-medium">
                      <Download className="w-3 h-3 text-[var(--color-brand-green)]" />
                      {user.purchases}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[var(--color-text-secondary)]">
                    {user.joined}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        title="Configure Webhook"
                        className="p-2 rounded hover:bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] transition-colors"
                      >
                        <LinkIcon className="w-4 h-4" />
                      </button>
                      <button 
                        title="Edit User"
                        className="p-2 rounded hover:bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] transition-colors"
                      >
                        <UserCog className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
