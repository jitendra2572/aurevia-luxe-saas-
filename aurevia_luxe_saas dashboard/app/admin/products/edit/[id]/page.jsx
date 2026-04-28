"use client";
import ProductForm from "@/components/admin/ProductForm";
import { ChevronLeft, Loader2, Package } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function EditProductPage() {
  const router = useRouter();
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/admin/products/${id}`);
        if (!res.ok) throw new Error('Product not found');
        const data = await res.json();
        
        // Transform variants if needed for the form
        if (data.variants) {
          data.variants = data.variants.map(v => ({
            ...v,
            name: v.variant_name || v.name,
            value: v.variant_value || v.value
          }));
        }
        
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  const handleUpdate = async (formData) => {
    setIsUpdating(true);
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Failed to update product');
      
      router.push('/admin/products');
      router.refresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="h-10 w-10 text-gold animate-spin mb-4" />
        <p className="text-gray-500 font-medium">Retrieving luxury item details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="bg-red-50 dark:bg-red-950/20 p-8 rounded-3xl border border-red-100 dark:border-red-900/30 text-center max-w-md">
           <Package className="h-12 w-12 text-red-400 mx-auto mb-4" />
           <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Error Loading Product</h3>
           <p className="text-gray-500 dark:text-gray-400 mb-6">{error}</p>
           <Link href="/admin/products" className="btn-secondary">Back to Collection</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link 
            href="/admin/products" 
            className="flex items-center justify-center h-12 w-12 rounded-2xl bg-white dark:bg-black border border-gray-100 dark:border-gray-900 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-900 transition-all group"
          >
            <ChevronLeft className="h-5 w-5 text-gray-500 group-hover:-translate-x-0.5 transition-transform" />
          </Link>
          <div>
            <div className="flex items-center gap-2 mb-1">
               <span className="text-xs font-bold tracking-widest text-gold uppercase">Manage Collection</span>
               <span className="h-1 w-1 rounded-full bg-gray-300 dark:bg-gray-700"></span>
               <span className="text-xs text-gray-400">ID: #PROD-{id}</span>
            </div>
            <h1 className="text-3xl font-black text-gray-900 dark:text-white">Edit Product</h1>
          </div>
        </div>
      </div>

      <ProductForm initialData={product} onSubmit={handleUpdate} isLoading={isUpdating} />
    </div>
  );
}
