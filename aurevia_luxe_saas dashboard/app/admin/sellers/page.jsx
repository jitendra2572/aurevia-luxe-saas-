"use client";
import React, { useEffect, useState } from 'react';
import { UserCheck, UserX, Clock, ShieldCheck, Mail, Store, AlertCircle, Loader2, IndianRupee, PieChart, TrendingUp, Wallet, CheckCircle2, XCircle, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function AdminSellers() {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCommission, setEditingCommission] = useState(null);
  const [newCommission, setNewCommission] = useState('');

  const fetchSellers = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/sellers');
      if (res.ok) {
        const data = await res.json();
        setSellers(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error('Error fetching sellers');
      toast.error('Failed to synchronize merchant records');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSellers();
  }, []);

  const handleUpdate = async (id, updates) => {
    try {
      const res = await fetch('/api/admin/sellers', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updates })
      });
      if (res.ok) {
        toast.success(`Merchant protocol updated successfully`);
        setEditingCommission(null);
        fetchSellers();
      }
    } catch (err) {
      toast.error('Board notification failed');
    }
  };

  return (
    <div className="space-y-16 animate-in">
      <header className="flex flex-col gap-5 border-b border-slate-100 dark:border-slate-900 pb-12">
        <div className="flex items-center gap-2 bg-emerald-500/10 px-4 py-2 rounded-full w-fit">
           <div className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse"></div>
           <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest leading-none">Imperial Merchant Board</span>
        </div>
        <h1 className="text-7xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
          Merchant <span className="text-emerald-500">Board</span>
        </h1>
        <p className="text-slate-500 font-medium text-xl max-w-3xl leading-relaxed">
          Steward the elite vendor ecosystem of Aurevia Luxe. Vet private boutiques, manage commission protocols, and maintain the pinnacle of luxury commerce.
        </p>
      </header>

      {/* Global Stats Overlay */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
              { label: 'Total Boutique Registry', val: sellers.length, icon: Store, color: 'text-blue-500', bg: 'bg-blue-500/10' },
              { label: 'Verified Partners', val: sellers.filter(s => s.status === 'verified').length, icon: ShieldCheck, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
              { label: 'Pending Audit', val: sellers.filter(s => s.status === 'pending').length, icon: Clock, color: 'text-amber-500', bg: 'bg-amber-500/10' },
              { label: 'Platform Commission Avg', val: '15.00%', icon: PieChart, color: 'text-indigo-500', bg: 'bg-indigo-500/10' }
          ].map((stat, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/20 dark:shadow-black/20 group hover:-translate-y-1 transition-all">
                  <div className="flex items-center justify-between mb-6">
                      <div className={cn("p-4 rounded-2xl", stat.bg, stat.color)}>
                          <stat.icon size={24} />
                      </div>
                      <TrendingUp size={16} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">{stat.val}</p>
              </div>
          ))}
      </div>

      <div className="bg-white dark:bg-black rounded-[3.5rem] shadow-2xl border border-slate-100 dark:border-slate-900 overflow-hidden shadow-emerald-500/5">
        <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left min-w-[1000px]">
              <thead>
                <tr className="bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-900">
                   <th className="px-12 py-8 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 font-serif italic">Boutique Identity</th>
                   <th className="px-12 py-8 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 font-serif italic">Legal Portfolio</th>
                   <th className="px-12 py-8 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 font-serif italic">Commission rate</th>
                   <th className="px-12 py-8 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 font-serif italic">Wallet Liquidity</th>
                   <th className="px-12 py-8 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 font-serif italic text-right">Vetting Protocols</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-900">
                {loading ? (
                  <tr><td colSpan="5" className="py-32 text-center group"><Loader2 className="animate-spin h-14 w-14 text-emerald-500 mx-auto" /><p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mt-6">Decrypting Merchant Archives...</p></td></tr>
                ) : sellers.length === 0 ? (
                   <tr><td colSpan="5" className="py-32 text-center text-slate-400 font-black text-2xl uppercase tracking-[0.3em] font-serif italic opacity-40">No merchant registries detected</td></tr>
                ) : (
                  sellers.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/40 transition-all group backdrop-blur-xl">
                      <td className="px-12 py-10">
                         <div className="flex items-center gap-8">
                            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-900 rounded-[1.5rem] border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-lg overflow-hidden group-hover:scale-110 transition-all duration-500 group-hover:border-emerald-500/40">
                               {s.store_logo ? <img src={s.store_logo} className="w-full h-full object-cover" /> : <Store className="text-slate-400" size={32} />}
                            </div>
                            <div className="space-y-1">
                               <p className="text-2xl font-black text-slate-900 dark:text-white tracking-tight uppercase leading-none">{s.store_name}</p>
                               <p className="text-xs text-slate-500 font-bold flex items-center gap-2 opacity-60">
                                  <Mail size={14} className="text-emerald-500" /> {s.email}
                               </p>
                               <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mt-2">Member Since {new Date(s.created_at).toLocaleDateString('en-IN')}</p>
                            </div>
                         </div>
                      </td>
                       <td className="px-12 py-10">
                         <div className="space-y-3">
                             <div className="space-y-1">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest opacity-60 leading-none">GST / TAX ID</p>
                                <p className="text-lg font-black text-slate-800 dark:text-slate-100 uppercase tracking-tighter">{s.tax_id || 'NOT REGISTERED'}</p>
                             </div>
                             
                             <div className="flex flex-wrap gap-2 pt-2">
                                {[
                                   { label: 'Aadhaar', key: 'aadhar_card_url' },
                                   { label: 'PAN', key: 'pan_card_url' },
                                   { label: 'Passbook', key: 'bank_passbook_url' },
                                   { label: 'GST cert', key: 'gst_certificate_url' }
                                ].map((doc) => s[doc.key] ? (
                                   <a 
                                      key={doc.key}
                                      href={s[doc.key]} 
                                      target="_blank" 
                                      rel="noopener noreferrer"
                                      className="px-3 py-1 bg-indigo-500/10 text-indigo-500 hover:bg-indigo-500 hover:text-white rounded-lg text-[8px] font-black uppercase tracking-widest transition-all flex items-center gap-1"
                                   >
                                      <ExternalLink size={10} /> {doc.label}
                                   </a>
                                ) : (
                                   <span key={doc.key} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-lg text-[8px] font-black uppercase tracking-widest opacity-40">
                                      No {doc.label}
                                   </span>
                                ))}
                             </div>
                         </div>
                       </td>
                      <td className="px-12 py-10">
                         <div className="group/edit relative">
                            {editingCommission === s.id ? (
                                <div className="flex items-center gap-3">
                                    <input 
                                        type="number" 
                                        value={newCommission}
                                        onChange={(e) => setNewCommission(e.target.value)}
                                        className="w-20 bg-slate-100 dark:bg-slate-900 border border-emerald-500/40 rounded-xl p-2 text-sm font-black text-emerald-500 outline-none"
                                        autoFocus
                                    />
                                    <button onClick={() => handleUpdate(s.id, { commission_rate: newCommission })} className="text-emerald-500 hover:scale-110 transition-transform"><CheckCircle2 size={24} /></button>
                                    <button onClick={() => setEditingCommission(null)} className="text-red-500 hover:scale-110 transition-transform"><XCircle size={24} /></button>
                                </div>
                            ) : (
                                <div className="space-y-1 cursor-pointer" onClick={() => { setEditingCommission(s.id); setNewCommission(s.commission_rate); }}>
                                    <span className="text-3xl font-black text-indigo-500 tracking-tighter">{s.commission_rate}%</span>
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest opacity-0 group-hover/edit:opacity-100 transition-opacity">Adjust Protocol</p>
                                </div>
                            )}
                         </div>
                      </td>
                      <td className="px-12 py-10">
                         <div className="bg-emerald-500/5 p-4 rounded-2xl border border-emerald-500/10 inline-flex flex-col">
                            <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest mb-1 leading-none">Total Profit</span>
                            <div className="flex items-center gap-2">
                                <IndianRupee size={16} className="text-emerald-500" />
                                <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter italic">
                                    {Number(s.wallet_balance).toLocaleString('en-IN')}
                                </span>
                            </div>
                         </div>
                      </td>
                      <td className="px-12 py-10 text-right">
                         <div className="flex items-center justify-end gap-5">
                            <div className={cn(
                                "inline-flex items-center gap-3 px-6 py-3 rounded-[1.25rem] border text-[10px] font-black uppercase tracking-widest transition-all shadow-lg",
                                s.status === 'verified' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                                s.status === 'rejected' ? "bg-red-500/10 text-red-600 border-red-500/20 shadow-red-500/10" :
                                "bg-amber-500/10 text-amber-500 border-amber-500/20 shadow-amber-500/10 animate-pulse"
                            )}>
                                {s.status === 'verified' ? <ShieldCheck size={14} /> : s.status === 'rejected' ? <AlertCircle size={14} /> : <Clock size={14} />}
                                {s.status}
                            </div>
                            
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                                {s.status !== 'verified' && (
                                   <button 
                                     onClick={() => handleUpdate(s.id, { status: 'verified' })}
                                     className="h-12 w-12 bg-emerald-500 text-white rounded-2xl shadow-xl shadow-emerald-500/30 hover:scale-110 active:scale-90 transition-all flex items-center justify-center font-black group/tt relative"
                                     title="Approve Boutique"
                                   >
                                     <UserCheck size={20} />
                                   </button>
                                )}
                                {s.status !== 'suspended' && s.status === 'verified' && (
                                   <button 
                                     onClick={() => handleUpdate(s.id, { status: 'suspended' })}
                                     className="h-12 w-12 bg-amber-500/10 text-amber-600 rounded-2xl border border-amber-500/20 hover:bg-amber-500 hover:text-white transition-all hover:scale-110 active:scale-90 flex items-center justify-center"
                                     title="Suspend Operations"
                                   >
                                     <Clock size={20} />
                                   </button>
                                )}
                                {s.status !== 'rejected' && (
                                   <button 
                                     onClick={() => handleUpdate(s.id, { status: 'rejected' })}
                                     className="h-12 w-12 bg-red-500/10 text-red-600 rounded-2xl border border-red-500/20 hover:bg-red-500 hover:text-white transition-all hover:scale-110 active:scale-90 flex items-center justify-center"
                                     title="Reject Registration"
                                   >
                                     <UserX size={20} />
                                   </button>
                                )}
                            </div>
                         </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
        </div>
      </div>

      {/* Internal Board Notes */}
      <footer className="p-12 bg-slate-950 rounded-[4rem] border border-slate-900 border-l-8 border-l-emerald-500 shadow-2xl shadow-emerald-500/5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="space-y-4">
                  <div className="flex items-center gap-4 text-emerald-500 text-[10px] font-black uppercase tracking-[0.4em]">
                      <ShieldCheck size={20} /> Imperial Vetting Framework
                  </div>
                  <p className="text-slate-400 font-medium text-sm max-w-2xl leading-relaxed">
                      Every merchant vetted on the Imperial Board is granted automatic artifact approval status. Once verified, the boutique's fashion artifacts will bypass the standard vetting queue to ensure rapid inventory deployment for our patrons.
                  </p>
              </div>
              <div className="flex items-center gap-6">
                  <div className="text-right">
                      <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Board Security Status</p>
                      <p className="text-emerald-500 font-black text-xl italic tracking-widest uppercase">SYNETIC ACTIVE</p>
                  </div>
                  <div className="h-16 w-16 rounded-full bg-emerald-500/20 border-4 border-emerald-500/40 animate-pulse flex items-center justify-center text-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                      <ShieldCheck size={32} />
                  </div>
              </div>
          </div>
      </footer>
    </div>
  );
}
