"use client";
import React, { useEffect, useState } from 'react';
import { DollarSign, CheckCircle, XCircle, Clock, ExternalLink, Loader2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function AdminPayouts() {
  const [payouts, setPayouts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPayouts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/payouts');
      const data = await res.json();
      setPayouts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching payouts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayouts();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      const res = await fetch(`/api/admin/payouts/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        toast.success(`Fund deployment ${status === 'paid' ? 'authorized' : 'vetoed'}`);
        fetchPayouts();
      }
    } catch (err) {
      toast.error('Transaction Processing Fault');
    }
  };

  return (
    <div className="space-y-16 py-10">
      <header className="flex flex-col gap-4">
        <h1 className="text-7xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
          Fund <span className="text-amber-600 italic">Disbursements</span>
        </h1>
        <p className="text-slate-500 font-medium text-xl max-w-2xl border-l-[6px] border-amber-500/30 pl-6 border-b border-slate-100 dark:border-slate-800 pb-10">
           Manage the ecosystem's liquidity by auditing and authorizing capital deployments for verified merchants.
        </p>
      </header>

      <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-premium-lg border border-slate-100 dark:border-slate-800 overflow-hidden relative border-t-8 border-t-amber-500/10">
         <table className="w-full text-left">
           <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                <th className="px-10 py-8 text-[11px] font-black uppercase tracking-[0.35em] text-slate-400">Transaction ID</th>
                <th className="px-10 py-8 text-[11px] font-black uppercase tracking-[0.35em] text-slate-400">Merchant Brand</th>
                <th className="px-10 py-8 text-[11px] font-black uppercase tracking-[0.35em] text-slate-400">Capital Value</th>
                <th className="px-10 py-8 text-[11px] font-black uppercase tracking-[0.35em] text-slate-400">Current Status</th>
                <th className="px-10 py-8 text-[11px] font-black uppercase tracking-[0.35em] text-slate-400 text-right">Audit Action</th>
              </tr>
           </thead>
           <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-sans">
             {loading ? (
                <tr><td colSpan="5" className="py-32 text-center"><Loader2 className="animate-spin h-14 w-14 text-amber-500 mx-auto" /><p className="mt-6 text-slate-400 font-black text-xs uppercase tracking-widest">Auditing Global Transactions...</p></td></tr>
             ) : payouts.length === 0 ? (
                <tr><td colSpan="5" className="py-32 text-center"><AlertCircle className="h-20 w-20 text-slate-100 dark:text-slate-800 mx-auto" /><p className="text-slate-400 font-black text-2xl uppercase tracking-tighter mt-6 italic">Secure Vault Idle.</p></td></tr>
             ) : (
                payouts.map((p) => (
                  <tr key={p.id} className="hover:bg-amber-500/[0.02] transition-colors group">
                     <td className="px-10 py-10 font-black text-sm text-slate-500 tracking-widest">#PAY-{p.id}</td>
                     <td className="px-10 py-10">
                        <div className="flex flex-col">
                           <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{p.shop_name}</span>
                        </div>
                     </td>
                     <td className="px-10 py-10">
                        <span className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">${parseFloat(p.amount).toLocaleString()}</span>
                     </td>
                     <td className="px-10 py-10">
                        <div className={cn(
                          "inline-flex items-center gap-3 px-5 py-2.5 rounded-full border text-[10px] font-black uppercase tracking-[0.2em] shadow-sm",
                          p.status === 'paid' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20 shadow-emerald-500/10" :
                          p.status === 'rejected' ? "bg-red-500/10 text-red-500 border-red-500/20" :
                          "bg-amber-500/10 text-amber-500 border-amber-500/20 shadow-amber-500/10"
                        )}>
                           {p.status === 'paid' ? <CheckCircle size={14} /> : p.status === 'rejected' ? <XCircle size={14} /> : <Clock size={14} />}
                           {p.status}
                        </div>
                     </td>
                     <td className="px-10 py-10 text-right">
                        <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all scale-95 group-hover:scale-100">
                           {p.status === 'pending' && (
                              <>
                                 <button 
                                   onClick={() => handleUpdateStatus(p.id, 'paid')}
                                   className="bg-slate-900 dark:bg-amber-600 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-2xl shadow-amber-900/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                                 >
                                    <DollarSign size={14} /> Authorize Deployment
                                 </button>
                                 <button 
                                   onClick={() => handleUpdateStatus(p.id, 'rejected')}
                                   className="p-4 bg-red-500/10 text-red-600 rounded-2xl border border-red-500/20 hover:bg-red-500 hover:text-white transition-all hover:scale-105"
                                 >
                                    <XCircle size={20} />
                                 </button>
                              </>
                           )}
                           {p.status !== 'pending' && <p className="text-[10px] font-black text-slate-300 uppercase italic tracking-widest">Transaction Sealed</p>}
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
