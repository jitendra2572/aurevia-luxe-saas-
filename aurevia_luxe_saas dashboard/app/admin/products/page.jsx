"use client";
import ProductTable from "@/components/admin/ProductTable";
import ExportButton from "@/components/admin/ExportButton";
import { Plus, Package, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from 'react';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/products');
      if (!res.ok) throw new Error('Failed to fetch collection');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
             <Package className="h-8 w-8 text-gold" />
             Products
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage and track your luxury collection.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <ExportButton products={products} />
          <Link href="/admin/products/add" className="btn-primary w-full sm:w-auto">
             <Plus className="h-4 w-4" />
             Add New Product
          </Link>
        </div>
      </div>

      <ProductTable products={products} loading={loading} onRefresh={fetchProducts} />

      <div className="mt-12 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-8 flex flex-col items-center justify-center text-center max-w-2xl mx-auto shadow-sm">
         <div className="h-16 w-16 bg-gold/10 rounded-2xl flex items-center justify-center mb-6 shadow-glow">
            <Package className="h-8 w-8 text-gold" />
         </div>
         <h3 className="text-xl font-bold text-gray-900 dark:text-white">Collect valuable feedback</h3>
         <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-sm">Every product added will automatically sync with your frontend website and global search engine.</p>
         <div className="flex items-center gap-4 mt-8">
            <div className="flex -space-x-3">
               {[1,2,3,4].map(i => (
                 <div key={i} className="h-10 w-10 rounded-full border-4 border-white dark:border-black bg-gray-100 dark:bg-gray-800"></div>
               ))}
            </div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">Active Collections</p>
         </div>
      </div>
    </div>
  );
}
