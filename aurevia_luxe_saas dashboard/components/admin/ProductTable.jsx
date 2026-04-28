"use client";
import { MoreHorizontal, Edit, Trash2, Eye, Package, Search, Filter, Loader2, RefreshCw } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';
import Link from 'next/link';
import { useState } from 'react';

export default function ProductTable({ products = [], loading = false, onRefresh = () => {} }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isDeleting, setIsDeleting] = useState(null);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to remove '${name}' from your luxury collection? This action cannot be undone.`)) {
      return;
    }

    setIsDeleting(id);
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Failed to delete product');
      
      // We rely on the parent refreshing or the user manually refreshing for now
      // Or we can just let it filter locally if the parent doesn't refresh automatically
      // But refreshing is safer for consistency.
      onRefresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setIsDeleting(null);
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading && products.length === 0) {
    return (
      <div className="dashboard-card flex flex-col items-center justify-center p-20 text-center">
         <Loader2 className="h-10 w-10 text-gold animate-spin mb-4" />
         <p className="text-gray-500 font-medium">Curating your luxury inventory...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white dark:bg-black p-4 rounded-3xl border border-gray-100 dark:border-gray-900 shadow-sm relative overflow-hidden group">
        <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="flex items-center gap-3 rounded-2xl bg-gray-50 border border-gray-100 px-5 py-3 w-full md:w-[400px] dark:bg-gray-900 dark:border-gray-800 focus-within:ring-2 ring-gold/20 transition-all z-10">
          <Search className="h-5 w-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search products by name or category..." 
            className="w-full bg-transparent text-sm outline-none text-gray-900 dark:text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto z-10">
          <button 
            onClick={onRefresh}
            className="p-3 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-glow-sm dark:border-gray-800 dark:hover:bg-gray-900 transition-all group"
          >
            <RefreshCw className={cn("h-4 w-4 text-gray-400 group-hover:text-gold transition-colors", loading && "animate-spin")} />
          </button>
          <div className="h-10 w-[1px] bg-gray-100 dark:bg-gray-800 mx-1 hidden md:block"></div>
          <button className="flex items-center gap-2 rounded-2xl border border-gray-100 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-900 transition-all">
            <Filter className="h-4 w-4" />
            Filter
          </button>
        </div>
      </div>

      <div className="dashboard-card !p-0 overflow-hidden shadow-premium">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 dark:bg-gray-900/40 backdrop-blur-sm border-b border-gray-100 dark:border-gray-900">
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400 w-[40%]">Luxury Product</th>
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">Category</th>
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">Price</th>
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">Inventory</th>
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-900/50">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-20 text-center">
                     <Package className="h-12 w-12 text-gray-200 dark:text-gray-800 mx-auto mb-4" />
                     <p className="text-gray-400 font-medium">No luxury items found matching your search.</p>
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/30 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="h-14 w-14 rounded-2xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex items-center justify-center overflow-hidden flex-shrink-0 shadow-sm transition-transform group-hover:scale-105">
                           {product.image_url ? (
                             <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                           ) : (
                             <Package className="h-6 w-6 text-gold/30" />
                           )}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white group-hover:text-gold transition-colors">{product.name}</p>
                          <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase mt-1 flex items-center gap-1.5">
                            #PROD-{product.id}
                            {product.is_featured === 1 && <span className="h-1 w-1 rounded-full bg-gold"></span>}
                            {product.is_featured === 1 && <span className="text-gold tracking-normal">FEATURED</span>}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-sm font-semibold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-900 px-3 py-1.5 rounded-xl border border-gray-200/50 dark:border-gray-800/50">
                        {product.category_name || 'Uncategorized'}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                       <p className="font-bold text-gray-900 dark:text-white">{formatCurrency(product.price)}</p>
                       {product.discount_price > 0 && (
                         <p className="text-xs text-red-500 line-through opacity-70 italic">{formatCurrency(product.discount_price)}</p>
                       )}
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "h-2 w-2 rounded-full",
                          product.stock > 10 ? "bg-emerald-500 shadow-glow-sm" : product.stock > 0 ? "bg-amber-500" : "bg-red-500"
                        )}></div>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-400">{product.stock} in stock</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                       <div className="flex items-center gap-2">
                          <Link 
                            href={`/admin/products/edit/${product.id}`} 
                            className="p-3 text-gray-500 hover:text-gold hover:bg-gold/5 rounded-2xl border border-transparent hover:border-gold/10 transition-all shadow-hover-sm"
                            title="Edit Product"
                          >
                            <Edit className="h-4 w-4" />
                          </Link>
                          <button 
                            disabled={isDeleting === product.id}
                            onClick={() => handleDelete(product.id, product.name)}
                            className={cn(
                              "p-3 text-gray-500 hover:text-red-500 hover:bg-red-50/50 rounded-2xl border border-transparent hover:border-red-100 dark:hover:bg-red-950/20 dark:hover:border-red-900 transition-all",
                              isDeleting === product.id && "bg-red-50 text-red-300"
                            )}
                            title="Remove Product"
                          >
                            {isDeleting === product.id ? (
                               <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                               <Trash2 className="h-4 w-4" />
                            )}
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
    </div>
  );
}
