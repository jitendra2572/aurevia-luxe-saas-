"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Package, Plus, Search, Edit, Trash2, RefreshCw, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SellerProductsView() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const deleteProduct = async (id) => {
    if (!confirm('Are you sure you want to remove this piece from your collection?')) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProducts(products.filter(p => p.id !== id));
      }
    } catch (error) {
      console.error('Delete error');
    }
  };

  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            My <span className="text-amber-500">Collection</span>
          </h1>
          <p className="text-slate-500 font-medium text-lg mt-2">Manage your luxury jewelry and apparel inventory.</p>
        </div>
        <Link 
          href="/products/new" 
          className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-xl shadow-amber-900/20 transition-all hover:scale-105 active:scale-95"
        >
          <Plus size={20} /> Add New Design
        </Link>
      </header>

      <div className="flex flex-col md:flex-row items-center gap-4 bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden relative group">
        <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/50 px-6 py-4 rounded-2xl flex-1 border border-slate-100 dark:border-slate-800 focus-within:ring-2 ring-amber-500/20 transition-all">
          <Search className="text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search your collection..." 
            className="bg-transparent border-none outline-none w-full text-slate-900 dark:text-white font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={fetchProducts}
          className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 transition-all border border-slate-100 dark:border-slate-800"
        >
          <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 dark:bg-slate-800/30 border-b border-slate-100 dark:border-slate-800">
              <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-400">Luxury Product</th>
              <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-400">Category</th>
              <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-400">Price</th>
              <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-400">Status</th>
              <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-slate-400 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {loading ? (
              <tr>
                <td colSpan="5" className="px-8 py-20 text-center">
                  <Loader2 className="animate-spin h-10 w-10 text-amber-500 mx-auto" />
                  <p className="mt-4 text-slate-400 font-medium">Loading your masterpieces...</p>
                </td>
              </tr>
            ) : filteredProducts.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-8 py-20 text-center">
                  <Package className="h-16 w-16 text-slate-200 dark:text-slate-800 mx-auto mb-4" />
                  <p className="text-slate-400 font-bold text-lg">No designs found.</p>
                  <Link href="/products/new" className="text-amber-500 font-bold hover:underline mt-2 inline-block">Create your first product</Link>
                </td>
              </tr>
            ) : (
              filteredProducts.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center overflow-hidden shadow-sm group-hover:scale-105 transition-transform">
                        {p.image_url ? (
                           <img src={p.image_url} alt={p.name} className="w-full h-full object-cover" />
                        ) : (
                           <Package className="text-slate-300" size={24} />
                        )}
                      </div>
                      <div>
                        <p className="font-black text-slate-900 dark:text-white group-hover:text-amber-600 transition-colors">{p.name}</p>
                        <p className="text-[10px] font-black text-slate-400 tracking-tighter uppercase mt-1">PROD-{p.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-200/50 dark:border-slate-700/50">
                      {p.category_name || 'Jewelry'}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <p className="font-black text-slate-900 dark:text-white">${parseFloat(p.price).toLocaleString()}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{p.sku}</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col gap-2">
                       {/* Inventory Status */}
                       <div className="flex items-center gap-2">
                          <div className={cn(
                            "w-2 h-2 rounded-full", 
                            p.status === 'ACTIVE' ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" : 
                            p.status === 'OUT_OF_STOCK' ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" :
                            p.status === 'PREORDER' ? "bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" : "bg-slate-400"
                          )} />
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-white">
                            {p.status || 'ACTIVE'} ({p.stock_quantity || 0})
                          </span>
                       </div>
                       {/* Approval Status */}
                       <div className={cn(
                         "text-[9px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded-md border w-fit",
                         p.is_approved ? "text-emerald-500 border-emerald-500/20 bg-emerald-500/5" : "text-amber-500 border-amber-500/20 bg-amber-500/5"
                       )}>
                         {p.is_approved ? 'Verified by Admin' : 'Awaiting Approval'}
                       </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href={`/products/${p.id}`} className="p-3 bg-slate-50 dark:bg-slate-800 text-slate-500 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-500/10 rounded-xl transition-all border border-transparent hover:border-amber-100">
                        <Edit size={18} />
                      </Link>
                      <button 
                        onClick={() => deleteProduct(p.id)}
                        className="p-3 bg-slate-50 dark:bg-slate-800 text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all border border-transparent hover:border-red-100"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
