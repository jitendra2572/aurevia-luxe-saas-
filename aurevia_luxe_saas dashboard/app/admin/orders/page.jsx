"use client";
import OrderTable from "@/components/admin/OrderTable";
import { ShoppingBag, TrendingUp, AlertTriangle, Loader2 } from "lucide-react";
import { useState, useEffect } from 'react';
import UniversalExportButton from "@/components/admin/UniversalExportButton";
import { formatCurrency } from "@/lib/utils";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/orders');
      if (!res.ok) throw new Error('Failed to fetch orders');
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const stats = {
    total: orders.length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    pending: orders.filter(o => o.status === 'pending').length,
    revenue: orders.reduce((sum, o) => sum + Number(o.final_amount || 0), 0)
  };

  const exportColumns = [
    { header: 'Order ID', key: 'id', format: (val) => `#ORD-${val}` },
    { header: 'Customer', key: 'user_name' },
    { header: 'Total Amount', key: 'final_amount', format: (val) => formatCurrency(val) },
    { header: 'Status', key: 'status' },
    { header: 'Payment', key: 'payment_status' },
    { header: 'Date', key: 'created_at', format: (val) => new Date(val).toLocaleDateString() }
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
             <ShoppingBag className="h-8 w-8 text-gold" />
             Orders
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage and track your customer orders.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <UniversalExportButton 
            data={orders} 
            columns={exportColumns} 
            filename="Aurevia_Orders_Report"
            title="Aurevia Luxe Order Master List"
            subtitle={`Total Revenue: ${formatCurrency(stats.revenue)}`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="dashboard-card group bg-blue-50/50 dark:bg-blue-950/10 border-blue-100 dark:border-blue-900/50">
           <div className="flex items-center gap-3 mb-2">
             <div className="h-10 w-10 bg-blue-500/10 rounded-xl flex items-center justify-center">
                <ShoppingBag className="h-5 w-5 text-blue-500" />
             </div>
             <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">Total Orders</p>
           </div>
           <h3 className="text-2xl font-bold">{loading ? '...' : stats.total}</h3>
        </div>

        <div className="dashboard-card group bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-100 dark:border-emerald-900/50">
           <div className="flex items-center gap-3 mb-2">
             <div className="h-10 w-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-emerald-500" />
             </div>
             <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">Delivered</p>
           </div>
           <h3 className="text-2xl font-bold">{loading ? '...' : stats.delivered}</h3>
        </div>

        <div className="dashboard-card group bg-amber-50/50 dark:bg-amber-950/10 border-amber-100 dark:border-amber-900/50">
           <div className="flex items-center gap-3 mb-2">
             <div className="h-10 w-10 bg-amber-500/10 rounded-xl flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
             </div>
             <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">Pending</p>
           </div>
           <h3 className="text-2xl font-bold">{loading ? '...' : stats.pending}</h3>
        </div>
      </div>

      <OrderTable orders={orders} loading={loading} onRefresh={fetchOrders} />
    </div>
  );
}
