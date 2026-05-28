"use client";

import { useState } from "react";
import { Plus, Edit2, Trash2, FolderOpen, Search, Eye, X } from "lucide-react";
import { createPortfolio, deletePortfolio, togglePortfolioStatus } from "./actions";

// @ts-ignore
export function PortfolioClient({ portfolios }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [search, setSearch] = useState("");

  const filteredPortfolios = portfolios.filter((p: any) => 
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    try {
      await createPortfolio(formData);
      setIsModalOpen(false);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this case study?")) return;
    await deletePortfolio(id);
  }

  async function handleToggle(id: string, currentStatus: boolean) {
    await togglePortfolioStatus(id, !currentStatus);
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">Portfolio & CMS</h1>
          <p className="text-[var(--color-text-secondary)] mt-2">
            Manage your case studies and frontpage services.
          </p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[var(--color-brand-green)] text-[var(--color-bg-primary)] rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          <Plus className="w-5 h-5" />
          Add Case Study
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content: Portfolios */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between bg-[var(--color-bg-tertiary)] p-4 rounded-xl border border-[var(--color-border-subtle)]">
            <h3 className="font-semibold text-[var(--color-text-primary)] flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-[var(--color-brand-green)]" />
              Published Portfolios
            </h3>
            <div className="relative max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
              <input 
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 bg-[var(--color-bg-primary)] border border-[var(--color-border-default)] rounded-lg text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-green)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredPortfolios.map((item: any) => (
              <div key={item.id} className="bg-[var(--color-bg-tertiary)] p-5 rounded-xl border border-[var(--color-border-subtle)] group flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <button 
                      onClick={() => handleToggle(item.id, item.isActive)}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold transition-colors ${
                      item.isActive 
                        ? "bg-[var(--color-success)]/10 text-[var(--color-success)] hover:bg-[var(--color-success)]/20" 
                        : "bg-[var(--color-text-muted)]/10 text-[var(--color-text-muted)] hover:bg-[var(--color-text-muted)]/20"
                    }`}>
                      {item.isActive ? 'PUBLISHED' : 'DRAFT'}
                    </button>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleDelete(item.id)} className="p-1.5 rounded hover:bg-[var(--color-error)]/10 text-[var(--color-error)]"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                  <h4 className="font-bold text-[var(--color-text-primary)] mb-1">{item.title}</h4>
                  <p className="text-sm text-[var(--color-text-secondary)]">{item.category}</p>
                </div>
                
                {item.imageUrl && (
                  <div className="mt-4 h-32 rounded-lg overflow-hidden border border-[var(--color-border-subtle)]">
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            ))}
            {filteredPortfolios.length === 0 && (
              <div className="col-span-1 sm:col-span-2 py-8 text-center text-[var(--color-text-muted)] border border-dashed border-[var(--color-border-subtle)] rounded-xl">
                No case studies found. Create one!
              </div>
            )}
          </div>
        </div>

        {/* Side Panel: Services Toggle */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-[var(--color-bg-tertiary)] p-6 rounded-xl border border-[var(--color-border-subtle)]">
            <h3 className="font-semibold text-[var(--color-text-primary)] mb-4">Frontpage Services</h3>
            <p className="text-sm text-[var(--color-text-secondary)] mb-6">
              Toggle which services are visible on your agency landing page.
            </p>
            
            <div className="space-y-4">
              {['Web Development', 'Mobile Apps', 'UI/UX Design', 'Cloud DevOps'].map((service, i) => (
                <div key={service} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[var(--color-text-primary)]">{service}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={i !== 3} />
                    <div className="w-9 h-5 bg-[var(--color-bg-elevated)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[var(--color-brand-green)]"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)] rounded-2xl w-full max-w-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-6 border-b border-[var(--color-border-subtle)]">
              <h2 className="text-xl font-bold text-[var(--color-text-primary)]">Add Case Study</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleCreate} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">Project Title</label>
                <input required type="text" name="title" className="w-full px-4 py-2 bg-[var(--color-bg-primary)] border border-[var(--color-border-default)] rounded-lg text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-green)]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">Category</label>
                <input required type="text" name="category" placeholder="e.g. Web Development" className="w-full px-4 py-2 bg-[var(--color-bg-primary)] border border-[var(--color-border-default)] rounded-lg text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-green)]" />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">Short Description</label>
                <textarea required name="description" rows={2} className="w-full px-4 py-2 bg-[var(--color-bg-primary)] border border-[var(--color-border-default)] rounded-lg text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-green)]" />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">Content (Markdown)</label>
                <textarea required name="content" rows={5} placeholder="# Project Overview\n\nWe built..." className="w-full px-4 py-2 bg-[var(--color-bg-primary)] border border-[var(--color-border-default)] rounded-lg text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-green)] font-mono" />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">Cover Image</label>
                <input required type="file" name="image" accept="image/*" className="w-full text-sm text-[var(--color-text-secondary)] file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[var(--color-bg-elevated)] file:text-[var(--color-text-primary)] hover:file:bg-[var(--color-border-hover)]" />
              </div>

              <div className="flex justify-end pt-4">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-[var(--color-brand-green)] text-[var(--color-bg-primary)] rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
                >
                  {isSubmitting ? "Publishing..." : "Publish Case Study"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
