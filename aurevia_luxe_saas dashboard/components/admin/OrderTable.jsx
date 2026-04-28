"use client";
import { formatCurrency, formatDate, cn } from '@/lib/utils';
import { ShoppingBag, Eye, Search, Filter, RefreshCw, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function OrderTable({ orders = [], loading = false, onRefresh = () => {} }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = orders.filter(o => 
    String(o.id).includes(searchTerm) || 
    o.user_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.status?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-black p-4 rounded-3xl border border-gray-100 dark:border-gray-900 shadow-sm overflow-hidden group">
        <div className="flex items-center gap-3 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-transparent px-5 py-3 w-full sm:w-96 transition-all focus-within:ring-2 ring-gold/20">
          <Search className="h-5 w-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search orders by ID, status or customer..." 
            className="w-full bg-transparent text-sm outline-none text-gray-900 dark:text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button 
            onClick={onRefresh}
            className="p-3 rounded-2xl border border-gray-100 hover:bg-white dark:border-gray-800 dark:hover:bg-gray-900 transition-all group"
          >
            <RefreshCw className={cn("h-4 w-4 text-gray-400 group-hover:text-gold transition-colors", loading && "animate-spin")} />
          </button>
          <div className="h-10 w-[1px] bg-gray-100 dark:bg-gray-800 mx-1"></div>
          <button className="flex items-center gap-2 rounded-2xl border border-gray-100 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-900 transition-all">
             <Filter className="h-4 w-4" />
             Status
          </button>
        </div>
      </div>

      <div className="dashboard-card !p-0 overflow-hidden shadow-premium">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 dark:bg-gray-900/40 backdrop-blur-sm border-b border-gray-100 dark:border-gray-900">
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">Order ID</th>
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">Customer</th>
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400 text-center">Items</th>
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">Total Amount</th>
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400 text-center">Status</th>
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">Date</th>
                <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-900/50">
              {loading && orders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-20 text-center">
                     <Loader2 className="h-10 w-10 text-gold animate-spin mx-auto mb-4" />
                     <p className="text-gray-500 font-medium">Securing order history...</p>
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-20 text-center">
                     <ShoppingBag className="h-12 w-12 text-gray-200 dark:text-gray-800 mx-auto mb-4" />
                     <p className="text-gray-400 font-medium">No orders found in the vault.</p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/30 transition-colors group">
                    <td className="px-6 py-5 font-bold text-gray-900 dark:text-white group-hover:text-gold transition-colors">#ORD-{order.id}</td>
                    <td className="px-6 py-5">
                       <p className="font-semibold">{order.user_name || 'Anonymous Guest'}</p>
                       <p className="text-[10px] text-gray-400 uppercase tracking-widest">{order.payment_method}</p>
                    </td>
                    <td className="px-6 py-5 text-center">
                       <span className="text-xs font-bold px-2.5 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-200/50 dark:border-gray-800 text-gray-500">
                          {order.items?.length || 0} Artifacts
                       </span>
                    </td>
                    <td className="px-6 py-5">
                       <p className="font-black text-gray-900 dark:text-white">{formatCurrency(order.final_amount)}</p>
                       <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">{order.payment_status}</p>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className={cn(
                        "px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.1em] shadow-sm",
                        order.status === 'delivered' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400' :
                        order.status === 'shipped' ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400' :
                        order.status === 'pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400' :
                        'bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-400'
                      )}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-xs font-semibold text-gray-500 dark:text-gray-400 whitespace-nowrap">
                       {new Date(order.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-5">
                       <div className="flex justify-center">
                          <Link href={`/admin/orders/${order.id}`} className="h-10 w-10 flex items-center justify-center rounded-2xl border border-gray-100 dark:border-gray-800 text-gray-400 hover:text-gold hover:bg-gold/5 transition-all shadow-sm">
                            <Eye className="h-4 w-4" />
                          </Link>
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
