"use client";
import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Search, 
  Filter, 
  Mail, 
  ShoppingCart, 
  UserPlus, 
  Info, 
  ShieldCheck, 
  Activity, 
  ChevronRight, 
  LayoutDashboard,
  Store,
  Landmark,
  ArrowRight,
  TrendingUp,
  AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await fetch('/api/admin/notifications');
      if (res.ok) {
        const data = await res.json();
        setNotifications(data);
      }
    } catch (e) {
      toast.error('Alert Center Synchronization Failed');
    } finally {
      setLoading(false);
    }
  };

  const markAllRead = async () => {
    try {
        const res = await fetch('/api/admin/notifications', { method: 'PATCH' });
        if (res.ok) {
            toast.success('All protocol alerts marked as acknowledged');
            fetchNotifications();
        }
    } catch (e) { toast.error('Marking failed'); }
  };

  const getIcon = (type) => {
    switch (type) {
        case 'boutique': return <Store className="h-6 w-6" />;
        case 'order': return <ShoppingCart className="h-6 w-6" />;
        case 'user': return <UserPlus className="h-6 w-6" />;
        case 'system': return <Activity className="h-6 w-6" />;
        default: return <Info className="h-6 w-6" />;
    }
  };

  const getColors = (type) => {
    switch (type) {
        case 'boutique': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
        case 'order': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
        case 'user': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
        case 'system': return 'text-purple-500 bg-purple-500/10 border-purple-500/20';
        default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  if (loading) return (
     <div className="h-screen w-full flex flex-col items-center justify-center bg-transparent gap-8">
         <div className="h-16 w-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
         <p className="text-amber-500 font-black tracking-[0.6em] uppercase text-[10px] italic">Scanning Imperial Protocol Alerts...</p>
     </div>
  );

  return (
    <div className="space-y-16 py-12 animate-in fade-in duration-1000">
      <header className="flex flex-col md:flex-row items-center justify-between gap-12 border-b border-slate-50 dark:border-slate-800 pb-16">
        <div className="space-y-4">
           <div className="flex items-center gap-4 bg-amber-500/10 px-6 py-2 rounded-full w-fit border border-amber-500/20">
               <Bell size={14} className="text-amber-500 animate-pulse" />
               <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.4em]">Governance Protocol: Alert Center</span>
           </div>
           <h1 className="text-6xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tighter leading-none italic font-serif opacity-90 uppercase">
             Imperial <span className="text-amber-500 font-black opacity-100">Feed</span>
           </h1>
           <p className="text-slate-500 font-medium text-xl max-w-4xl italic">Real-time reconnaissance and strategic updates across the entire Aurevia Luxe platform.</p>
        </div>
        <button 
          onClick={markAllRead}
          className="h-16 px-12 bg-slate-950 text-white dark:bg-white dark:text-black rounded-[2rem] font-black uppercase text-[10px] tracking-[0.4em] shadow-2xl active:scale-95 transition-all"
        >Mark Mission Acknowledged</button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
         
         {/* Protocol Feed */}
         <div className="lg:col-span-8 space-y-10">
            {notifications.map((notif) => (
                <div key={notif.id} className="relative group overflow-hidden bg-white dark:bg-slate-900 p-12 rounded-[3.5rem] border border-transparent hover:border-amber-500/10 shadow-xl shadow-amber-500/5 transition-all">
                   <div className="absolute top-0 right-0 h-40 w-40 bg-amber-500/5 rounded-bl-[4rem] group-hover:scale-110 transition-transform duration-700"></div>
                   
                   <div className="flex flex-col md:flex-row gap-10 items-start relative z-10">
                      <div className={cn("h-20 w-20 rounded-3xl flex items-center justify-center shrink-0 border shadow-2xl transition-transform group-hover:rotate-12 duration-500", getColors(notif.type))}>
                         {getIcon(notif.type)}
                      </div>
                      
                      <div className="flex-1 space-y-4">
                         <div className="flex justify-between items-start">
                            <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic">{notif.title}</h3>
                            <span className="text-[9px] font-black text-slate-400 opacity-60 uppercase tracking-widest">{new Date(notif.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                         </div>
                         <p className="text-[12px] text-slate-500 dark:text-slate-400 font-medium uppercase tracking-widest leading-relaxed italic opacity-80">{notif.content}</p>
                         
                         <div className="pt-8 border-t border-slate-50 dark:border-slate-800 flex items-center gap-8">
                            <button className="flex items-center gap-3 text-[10px] font-black text-amber-500 uppercase tracking-[0.3em] hover:translate-x-2 transition-transform"> <Activity size={12} /> Critical Directive <ChevronRight size={14} /> </button>
                            {notif.is_read ? (
                               <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-lg text-[8px] font-black tracking-widest">ACKNOWLEDGED</div>
                            ) : (
                               <div className="flex items-center gap-2 px-3 py-1 bg-amber-500/10 text-amber-500 rounded-lg animate-pulse text-[8px] font-black tracking-widest uppercase">Action Required</div>
                            )}
                         </div>
                      </div>
                   </div>
                </div>
            ))}
         </div>

         {/* Executive Comms */}
         <div className="lg:col-span-4 space-y-12">
            <div className="p-12 bg-slate-950 text-white rounded-[4rem] shadow-2xl shadow-gold/20 relative overflow-hidden group border-l-8 border-l-amber-600">
               <div className="absolute -right-8 -bottom-8 h-32 w-32 bg-gold/10 rounded-full blur-[60px] group-hover:scale-150 transition-transform duration-1000"></div>
               <Mail className="h-14 w-14 mb-8 text-amber-500 group-hover:rotate-12 transition-transform" />
               <h3 className="text-3xl font-black uppercase tracking-tighter font-serif italic mb-4 leading-none">Mass Dispatch <br /> Engine</h3>
               <p className="text-[11px] text-white/30 uppercase tracking-widest font-medium italic mb-10 leading-relaxed">Broadcast high-vetted collection alerts to all 12,450 verified patrons instantly.</p>
               <button className="w-full h-16 bg-white text-black rounded-[2rem] font-black text-[12px] uppercase tracking-[0.4em] active:scale-95 transition-all shadow-xl hover:bg-gold-text">Synchronize Dispatch</button>
            </div>

            <div className="p-12 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[4rem] shadow-2xl relative overflow-hidden group cursor-pointer flex flex-col items-center text-center gap-8 group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-bl-3xl group-hover:scale-110 transition-transform"></div>
                <div className="h-20 w-20 bg-amber-500/10 text-amber-600 rounded-[2rem] flex items-center justify-center transition-transform group-hover:scale-110"><ShieldCheck size={36} /></div>
                <div className="space-y-2">
                   <h4 className="text-xl font-black uppercase tracking-widest text-slate-900 dark:text-white leading-none italic font-serif">Registry <br /> Integrity Status</h4>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] mt-4">Verified Merchant Class Priority: HIGH</p>
                </div>
                <ArrowRight size={24} className="text-amber-500/20 group-hover:translate-x-3 transition-transform duration-500" />
            </div>
         </div>

      </div>
    </div>
  );
}
