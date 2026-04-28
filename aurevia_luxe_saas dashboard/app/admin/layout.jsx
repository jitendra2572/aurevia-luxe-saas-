import Sidebar from "@/components/admin/Sidebar";
import Navbar from "@/components/admin/Navbar";
import { Toaster } from "sonner";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-black/95">
      <Toaster position="top-right" richColors />
      <Sidebar />
      <div className="pl-64">
        <Navbar />
        <main className="min-h-[calc(100vh-4rem)] p-8 pt-24 max-w-[1400px] mx-auto animate-in">
          {children}
        </main>
      </div>
    </div>
  );
}
