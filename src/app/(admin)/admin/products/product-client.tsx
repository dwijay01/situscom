"use client";

import { useState } from "react";
import { Plus, Search, Trash2, Link as LinkIcon, Image as ImageIcon, X } from "lucide-react";
import { createProduct, deleteProduct } from "./actions";

// @ts-ignore
export function ProductClient({ products }) {
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredProducts = products.filter((p: any) => 
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    try {
      await createProduct(formData);
      setIsModalOpen(false);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this product?")) return;
    const formData = new FormData();
    formData.append("id", id);
    await deleteProduct(formData);
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">Catalog Management</h1>
          <p className="text-[var(--color-text-secondary)] mt-2">
            Manage your digital products and S3/R2 object keys.
          </p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[var(--color-brand-green)] text-[var(--color-bg-primary)] rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-4 bg-[var(--color-bg-tertiary)] p-4 rounded-xl border border-[var(--color-border-subtle)]">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-text-muted)]" />
          <input 
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[var(--color-bg-primary)] border border-[var(--color-border-default)] rounded-lg text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-green)]"
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-[var(--color-bg-tertiary)] rounded-xl border border-[var(--color-border-subtle)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[var(--color-bg-elevated)] border-b border-[var(--color-border-subtle)]">
              <tr>
                <th className="px-6 py-4 font-semibold text-[var(--color-text-secondary)]">Product</th>
                <th className="px-6 py-4 font-semibold text-[var(--color-text-secondary)]">Price</th>
                <th className="px-6 py-4 font-semibold text-[var(--color-text-secondary)]">S3 Object Key</th>
                <th className="px-6 py-4 font-semibold text-[var(--color-text-secondary)]">Status</th>
                <th className="px-6 py-4 font-semibold text-[var(--color-text-secondary)] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-subtle)]">
              {filteredProducts.map((product: any) => (
                <tr key={product.id} className="hover:bg-[var(--color-bg-elevated)]/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-[var(--color-bg-primary)] flex items-center justify-center border border-[var(--color-border-default)] overflow-hidden">
                        {product.thumbnail ? (
                          <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon className="w-4 h-4 text-[var(--color-text-muted)]" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-[var(--color-text-primary)]">{product.name}</div>
                        <div className="text-xs text-[var(--color-text-muted)]">{product.category}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[var(--color-text-primary)]">
                    Rp {product.price.toLocaleString("id-ID")}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-[var(--color-text-secondary)] font-mono text-xs bg-[var(--color-bg-primary)] px-2 py-1 rounded">
                      <LinkIcon className="w-3 h-3" />
                      {product.fileKey}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded text-xs font-medium bg-[var(--color-success)]/10 text-[var(--color-success)]">
                      {product.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleDelete(product.id)}
                        className="p-2 rounded hover:bg-[var(--color-error)]/10 text-[var(--color-error)] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-[var(--color-text-muted)]">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)] rounded-2xl w-full max-w-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-6 border-b border-[var(--color-border-subtle)]">
              <h2 className="text-xl font-bold text-[var(--color-text-primary)]">Add New Product</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">Product Name</label>
                <input required type="text" name="name" className="w-full px-4 py-2 bg-[var(--color-bg-primary)] border border-[var(--color-border-default)] rounded-lg text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-green)]" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">Price (IDR)</label>
                  <input required type="number" name="price" className="w-full px-4 py-2 bg-[var(--color-bg-primary)] border border-[var(--color-border-default)] rounded-lg text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-green)]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">Category</label>
                  <input required type="text" name="category" placeholder="e.g. Web App" className="w-full px-4 py-2 bg-[var(--color-bg-primary)] border border-[var(--color-border-default)] rounded-lg text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-green)]" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">S3 Object Key</label>
                <input required type="text" name="fileKey" placeholder="products/app-v1.zip" className="w-full font-mono px-4 py-2 bg-[var(--color-bg-primary)] border border-[var(--color-border-default)] rounded-lg text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-green)]" />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">Description</label>
                <textarea required name="description" rows={2} className="w-full px-4 py-2 bg-[var(--color-bg-primary)] border border-[var(--color-border-default)] rounded-lg text-sm text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-green)]" />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">Thumbnail Image</label>
                <input required type="file" name="thumbnail" accept="image/*" className="w-full text-sm text-[var(--color-text-secondary)] file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[var(--color-bg-elevated)] file:text-[var(--color-text-primary)] hover:file:bg-[var(--color-border-hover)]" />
              </div>

              <div className="flex justify-end pt-4">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-[var(--color-brand-green)] text-[var(--color-bg-primary)] rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
                >
                  {isSubmitting ? "Saving..." : "Save Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
