"use client";
import ProductForm from "@/components/admin/ProductForm";
import Link from "next/link";
import { ChevronLeft, Info } from "lucide-react";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function AddProductPage() {
  const router = useRouter();

  const handleAddProduct = async (data) => {
    try {
      const response = await fetch("/api/admin/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to save product");
      }

      toast.success("Product saved successfully!");
      router.push("/admin/products");
    } catch (error) {
      console.error("Error saving product:", error);
      toast.error("Failed to save product. Please try again.");
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/products" className="h-10 w-10 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gold hover:text-white transition-all text-gray-500 dark:bg-gray-900">
             <ChevronLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create New Luxury Item</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Design and publish your next masterpiece to Aurevia Luxe.</p>
          </div>
        </div>
        <div className="bg-amber-100 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border border-amber-200 dark:border-amber-900/50">
           <Info className="h-4 w-4" />
           Live Preview Enabled
        </div>
      </div>

      <ProductForm onSubmit={handleAddProduct} />
    </div>
  );
}
