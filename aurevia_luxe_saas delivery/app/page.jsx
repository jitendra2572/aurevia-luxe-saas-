"use client";
import { useEffect, useState } from 'react';
import { Truck, MapPin, Package, CheckCircle, Clock, AlertCircle, Phone, Navigation, Zap, ShieldCheck, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function DeliveryDashboard() {
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [otpInput, setOtpInput] = useState('');

  const fetchDeliveries = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/delivery/deliveries');
      const data = await res.json();
      setDeliveries(Array.isArray(data) ? data : []);
    } catch (error) { console.error(error); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchDeliveries(); }, []);

  const handleUpdateStatus = async (id, status, otp = null) => {
    try {
      const res = await fetch('/api/delivery/deliveries', {
        method: 'PATCH',
        body: JSON.stringify({ id, status, otp_code: otp }),
        headers: { 'Content-Type': 'application/json' }
      });
      if (res.ok) {
        toast.success(`Mission Protocol: ${status.toUpperCase()} SECURED`);
        fetchDeliveries();
        setOtpInput('');
      } else {
        const err = await res.json();
        toast.error(err.error || 'Protocol Violation');
      }
    } catch (error) { toast.error('System Failure'); }
  };

  const activeDeliveries = deliveries.filter(d => !['delivered', 'failed', 'returned'].includes(d.status));
  const pastDeliveries = deliveries.filter(d => ['delivered', 'failed', 'returned'].includes(d.status));

  return (
    <div className="max-w-xl mx-auto py-16 px-6 space-y-16 animate-in fade-in slide-in-from-bottom-10 duration-1000">
      
      {/* Cinematic Identity Header */}
      <header className="flex flex-col gap-8 relative">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px] pointer-events-none"></div>
        
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4 bg-slate-100 dark:bg-slate-800/80 px-6 py-2 rounded-full w-fit border border-slate-200 dark:border-slate-700">
            <Activity size={14} className="text-amber-500 animate-pulse" />
            <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.5em]">Dispatch Core v4.2</span>
          </div>
          <button onClick={fetchDeliveries} className="h-10 w-10 rounded-xl bg-slate-950 text-amber-500 flex items-center justify-center shadow-xl hover:scale-110 transition-all">
            <Zap size={18} fill="currentColor" />
          </button>
        </div>

        <div className="space-y-2 relative z-10">
          <h1 className="text-5xl md:text-7xl font-black text-slate-950 dark:text-white tracking-tighter uppercase italic leading-none">
            Tactical <span className="text-amber-500 font-serif font-light lowercase tracking-normal block">Dispatch</span>
          </h1>
          <p className="text-slate-400 font-bold text-sm tracking-widest uppercase opacity-60 italic">Elite Artifact Logistics Terminal</p>
        </div>
      </header>

      {/* Task Matrix */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
           <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 flex items-center gap-3">
              <div className="h-1 w-8 bg-amber-500/30"></div> 
              Ongoing Operations 
              <span className="text-amber-500 ml-2">({activeDeliveries.length})</span>
           </h3>
        </div>

        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center gap-4 bg-white/5 rounded-[3rem] animate-pulse">
             <div className="h-2 w-32 bg-slate-200/20 rounded-full"></div>
             <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Scanning Dispatch Grid...</p>
          </div>
        ) : activeDeliveries.length === 0 ? (
          <div className="bg-slate-50 dark:bg-slate-900/50 p-16 rounded-[3rem] text-center border-2 border-dashed border-slate-200 dark:border-slate-800 space-y-4">
             <Truck className="h-16 w-16 text-slate-200 dark:text-slate-700 mx-auto opacity-20" />
             <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-[10px]">Registry Clear / No Active Missions</p>
          </div>
        ) : activeDeliveries.map((delivery) => (
          <div key={delivery.id} className="group relative overflow-hidden bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-2xl transition-all hover:-translate-y-2 duration-500">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-[4rem] group-hover:scale-110 transition-transform duration-700"></div>
            
            <div className="flex justify-between items-start mb-10">
              <div className="space-y-1">
                <p className="text-[9px] font-black text-amber-500 uppercase tracking-[0.4em] mb-2 px-3 py-1 bg-amber-500/10 rounded-lg w-fit italic">ID: #ORD-{delivery.order_number || delivery.id}</p>
                <h4 className="text-3xl font-black text-slate-950 dark:text-white tracking-tighter uppercase leading-none">₹{parseFloat(delivery.total_amount).toLocaleString('en-IN')} <br /> <span className="text-sm font-bold text-slate-400 lowercase italic tracking-wide">Artifact Value</span></h4>
              </div>
              <div className="h-14 w-14 bg-slate-950 text-white rounded-2xl flex flex-col items-center justify-center shadow-2xl border border-white/5">
                 <ShieldCheck size={24} className="text-amber-500" />
              </div>
            </div>

            <div className="space-y-8 relative z-10">
              <div className="flex gap-6 group/node">
                 <div className="h-12 w-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0 group-hover/node:bg-amber-500 group-hover/node:text-black transition-all duration-500">
                    <Package size={22} strokeWidth={2.5} />
                 </div>
                 <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Acquisition Point</p>
                    <p className="text-sm font-black text-slate-800 dark:text-slate-200 uppercase tracking-tighter">{delivery.seller_shop || 'Confidential Boutique'}</p>
                    <p className="text-[10px] font-bold text-slate-400 leading-relaxed uppercase italic">{delivery.seller_address || 'Encrypted Archive Location'}</p>
                 </div>
              </div>

              <div className="h-8 w-[1px] bg-slate-100 dark:bg-slate-800 ml-6"></div>

              <div className="flex gap-6 group/node">
                 <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0 group-hover/node:bg-emerald-500 group-hover/node:text-black transition-all duration-500">
                    <MapPin size={22} strokeWidth={2.5} />
                 </div>
                 <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Target Collector</p>
                    <p className="text-sm font-black text-slate-800 dark:text-slate-200 uppercase tracking-tighter">{delivery.customer_name || 'Vetted Agent'}</p>
                    <p className="text-[10px] font-bold text-emerald-500 uppercase italic">Awaiting Elite Handover</p>
                 </div>
              </div>
            </div>

            <div className="mt-12 pt-10 border-t border-slate-50 dark:border-slate-800 flex flex-col gap-6">
               <div className="flex items-center justify-between text-[9px] font-black text-slate-400 uppercase tracking-widest px-4">
                  <span>Protocol Status</span>
                  <span className="text-amber-500 italic">{delivery.status.replace('_', ' ')}</span>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  {delivery.status === 'assigned' && (
                    <button onClick={() => handleUpdateStatus(delivery.id, 'picked')} className="col-span-2 h-16 bg-slate-950 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.4em] hover:bg-amber-500 hover:text-black transition-all shadow-xl">
                       Initialize Acquisition
                    </button>
                  )}
                  {delivery.status === 'picked' && (
                    <button onClick={() => handleUpdateStatus(delivery.id, 'out_for_delivery')} className="col-span-2 h-16 bg-slate-950 text-amber-500 rounded-2xl font-black text-[10px] uppercase tracking-[0.4em] hover:bg-white hover:text-black transition-all border border-amber-500/20">
                       Move to Target Hub
                    </button>
                  )}
                  {delivery.status === 'out_for_delivery' && (
                    <div className="col-span-2 space-y-4">
                       <input 
                         type="text" 
                         placeholder="Handover OTP Signature"
                         className="w-full h-16 bg-slate-50 dark:bg-slate-950 px-8 rounded-2xl border border-slate-100 dark:border-slate-800 text-center font-black tracking-[1em] focus:ring-4 ring-amber-500/10 outline-none uppercase"
                         value={otpInput}
                         onChange={(e) => setOtpInput(e.target.value)}
                       />
                       <button onClick={() => handleUpdateStatus(delivery.id, 'delivered', otpInput)} className="w-full h-16 bg-emerald-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.4em] hover:bg-emerald-500 shadow-xl shadow-emerald-500/10">
                          Confirm Secure Delivery
                       </button>
                    </div>
                  )}
                  <button className="h-14 bg-slate-50 dark:bg-slate-800 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 transition-colors hover:bg-slate-950 group/btn">
                    <Navigation size={14} className="group-hover/btn:text-amber-500 transition-colors" /> GPS Nav
                  </button>
                  <button className="h-14 bg-slate-50 dark:bg-slate-800 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 transition-colors hover:bg-red-600 hover:text-white group/btn">
                    <Phone size={14} className="group-hover/btn:rotate-12 transition-transform" /> SOS Core
                  </button>
               </div>
            </div>
          </div>
        ))}
      </section>

      {/* Registry Manifest */}
      <section className="space-y-8">
        <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 flex items-center gap-3">
           <div className="h-[1px] w-8 bg-slate-200"></div> Archive Hub
        </h3>
        <div className="space-y-6">
           {pastDeliveries.length === 0 ? (
             <p className="text-center py-20 text-[10px] text-slate-300 font-black uppercase tracking-widest italic">No Previous Registry Entries</p>
           ) : pastDeliveries.map((delivery) => (
             <div key={delivery.id} className="bg-slate-50 dark:bg-slate-900/40 p-8 rounded-[2.5rem] flex items-center gap-8 border border-transparent hover:border-slate-100 dark:hover:border-slate-800 transition-all opacity-80 group/history">
                <div className={cn(
                   "h-14 w-14 rounded-full shrink-0 flex items-center justify-center shadow-lg",
                   delivery.status === 'delivered' ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"
                )}>
                   {delivery.status === 'delivered' ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
                </div>
                <div className="flex-1 min-w-0">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-1">#AUD-{delivery.id} • {new Date(delivery.updated_at).toLocaleDateString()}</p>
                   <h5 className="font-black text-slate-950 dark:text-white truncate uppercase tracking-tighter text-lg">{delivery.seller_shop || 'Private Boutique'}</h5>
                </div>
                <div className="text-right">
                   <p className="text-sm font-black text-slate-950 dark:text-white tracking-widest">₹{parseFloat(delivery.total_amount).toLocaleString('en-IN')}</p>
                   <p className="text-[9px] font-black text-emerald-500 uppercase italic opacity-60">Verified</p>
                </div>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
}
