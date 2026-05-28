"use client";

import { MessageSquare, ExternalLink, Mail, Clock } from "lucide-react";

const dummyLeads = [
  { id: 1, name: "Budi Santoso", email: "budi@corporate.id", message: "Kami butuh HRIS custom dengan Face Recog untuk 500 karyawan.", status: "PENDING", date: "2 hours ago" },
  { id: 2, name: "Andi Wijaya", email: "andi.w@startup.co", message: "Apakah sistem e-commerce bisa integrasi dengan SAP?", status: "NEGOTIATION", date: "1 day ago" },
  { id: 3, name: "Siti Aminah", email: "siti@retail.com", message: "Tanya harga kustomisasi POS.", status: "CLOSED", date: "3 days ago" },
];

export default function AdminLeadsPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">CRM & Leads</h1>
          <p className="text-[var(--color-text-secondary)] mt-2">
            Manage incoming prospects and custom project inquiries.
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600/20 text-blue-500 hover:bg-blue-600/30 rounded-lg font-semibold transition-colors border border-blue-500/30">
          <ExternalLink className="w-5 h-5" />
          Push to n8n Workflow
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Pipeline Column: PENDING */}
        <div className="bg-[var(--color-bg-tertiary)] rounded-2xl p-4 border border-[var(--color-border-subtle)]">
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="font-semibold text-[var(--color-text-primary)]">New Inquiries</h3>
            <span className="px-2 py-0.5 rounded bg-[var(--color-bg-elevated)] text-xs text-[var(--color-text-muted)]">1</span>
          </div>
          
          <div className="space-y-3">
            {dummyLeads.filter(l => l.status === "PENDING").map(lead => (
              <div key={lead.id} className="bg-[var(--color-bg-primary)] p-4 rounded-xl border border-[var(--color-border-default)] hover:border-[var(--color-brand-green)] transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-brand-green)] transition-colors">{lead.name}</h4>
                  <span className="flex items-center text-[10px] text-[var(--color-text-muted)]">
                    <Clock className="w-3 h-3 mr-1" />
                    {lead.date}
                  </span>
                </div>
                <div className="flex items-center text-xs text-[var(--color-text-secondary)] mb-3">
                  <Mail className="w-3 h-3 mr-1" />
                  {lead.email}
                </div>
                <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2">
                  "{lead.message}"
                </p>
                <div className="mt-4 pt-3 border-t border-[var(--color-border-subtle)] flex gap-2">
                  <button className="flex-1 py-1.5 text-xs font-medium bg-[var(--color-brand-green-glow)] text-[var(--color-brand-green)] rounded hover:bg-[var(--color-brand-green)] hover:text-white transition-colors">Reply</button>
                  <button className="flex-1 py-1.5 text-xs font-medium bg-[var(--color-bg-elevated)] text-[var(--color-text-primary)] rounded hover:bg-[var(--color-border-hover)] transition-colors">Move</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pipeline Column: NEGOTIATION */}
        <div className="bg-[var(--color-bg-tertiary)] rounded-2xl p-4 border border-[var(--color-border-subtle)]">
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="font-semibold text-[var(--color-text-primary)]">In Discussion</h3>
            <span className="px-2 py-0.5 rounded bg-[var(--color-bg-elevated)] text-xs text-[var(--color-text-muted)]">1</span>
          </div>
          
          <div className="space-y-3">
            {dummyLeads.filter(l => l.status === "NEGOTIATION").map(lead => (
              <div key={lead.id} className="bg-[var(--color-bg-primary)] p-4 rounded-xl border border-[var(--color-border-default)]">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-[var(--color-text-primary)]">{lead.name}</h4>
                  <span className="flex items-center text-[10px] text-[var(--color-text-muted)]">
                    <Clock className="w-3 h-3 mr-1" />
                    {lead.date}
                  </span>
                </div>
                <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2">
                  "{lead.message}"
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Pipeline Column: CLOSED */}
        <div className="bg-[var(--color-bg-tertiary)] rounded-2xl p-4 border border-[var(--color-border-subtle)] opacity-70">
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="font-semibold text-[var(--color-text-primary)]">Closed / Won</h3>
            <span className="px-2 py-0.5 rounded bg-[var(--color-bg-elevated)] text-xs text-[var(--color-text-muted)]">1</span>
          </div>
          
          <div className="space-y-3">
            {dummyLeads.filter(l => l.status === "CLOSED").map(lead => (
              <div key={lead.id} className="bg-[var(--color-bg-primary)] p-4 rounded-xl border border-[var(--color-border-default)]">
                <h4 className="font-medium text-[var(--color-text-primary)] line-through">{lead.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
