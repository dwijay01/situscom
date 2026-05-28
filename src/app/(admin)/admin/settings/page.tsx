"use client";

import { Save, ShieldAlert, Key, Globe, Webhook, Activity } from "lucide-react";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">System Settings</h1>
        <p className="text-[var(--color-text-secondary)] mt-2">
          Configure your payment gateways, webhooks, and security settings.
        </p>
      </div>

      <div className="grid gap-8">
        
        {/* Payment Gateway */}
        <div className="bg-[var(--color-bg-tertiary)] rounded-2xl border border-[var(--color-border-subtle)] overflow-hidden">
          <div className="p-6 border-b border-[var(--color-border-subtle)] flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Payment Gateway (Midtrans)</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">Manage your Midtrans server and client keys.</p>
            </div>
          </div>
          <div className="p-6 space-y-4 bg-[var(--color-bg-primary)]">
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">Server Key</label>
              <input type="password" defaultValue="SB-Mid-server-xxxxxxxxxxxx" className="w-full px-4 py-2 bg-[var(--color-bg-tertiary)] border border-[var(--color-border-default)] rounded-lg text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-green)]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">Client Key</label>
              <input type="text" defaultValue="SB-Mid-client-xxxxxxxxxxxx" className="w-full px-4 py-2 bg-[var(--color-bg-tertiary)] border border-[var(--color-border-default)] rounded-lg text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-green)]" />
            </div>
            <div className="flex justify-end pt-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-[var(--color-brand-green)] text-[var(--color-bg-primary)] rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
                <Save className="w-4 h-4" /> Save Changes
              </button>
            </div>
          </div>
        </div>

        {/* Global n8n Webhook */}
        <div className="bg-[var(--color-bg-tertiary)] rounded-2xl border border-[var(--color-border-subtle)] overflow-hidden">
          <div className="p-6 border-b border-[var(--color-border-subtle)] flex items-center gap-3">
            <div className="p-2 bg-purple-500/10 text-purple-500 rounded-lg">
              <Webhook className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">n8n Automation Webhook</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">The endpoint where new CRM leads will be pushed to.</p>
            </div>
          </div>
          <div className="p-6 space-y-4 bg-[var(--color-bg-primary)]">
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">Webhook URL</label>
              <div className="flex rounded-lg shadow-sm">
                <span className="px-4 py-2 bg-[var(--color-bg-elevated)] border border-r-0 border-[var(--color-border-default)] rounded-l-lg text-[var(--color-text-muted)] text-sm">POST</span>
                <input type="text" placeholder="https://n8n.yourdomain.com/webhook/..." className="flex-1 min-w-0 block w-full px-4 py-2 rounded-none rounded-r-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-default)] text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-green)]" />
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-[var(--color-brand-green)] text-[var(--color-bg-primary)] rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
                <Save className="w-4 h-4" /> Save Changes
              </button>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-[var(--color-bg-tertiary)] rounded-2xl border border-[var(--color-error)]/30 overflow-hidden">
          <div className="p-6 flex items-start gap-4">
            <div className="p-2 bg-[var(--color-error)]/10 text-[var(--color-error)] rounded-lg shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] text-[var(--color-error)]">Danger Zone</h3>
              <p className="text-sm text-[var(--color-text-secondary)] mt-1 mb-4">
                These actions are irreversible. Be careful.
              </p>
              <button className="px-4 py-2 bg-[var(--color-error)]/10 text-[var(--color-error)] border border-[var(--color-error)]/30 hover:bg-[var(--color-error)] hover:text-white rounded-lg text-sm font-semibold transition-colors">
                Clear All Webhook Logs
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
