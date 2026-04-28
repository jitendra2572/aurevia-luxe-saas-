"use client";
import React, { useState, useEffect } from 'react';
import { 
  Store, 
  MapPin, 
  Star, 
  Calendar, 
  ShieldCheck, 
  Package, 
  Users,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  LayoutDashboard
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function ProfileView() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/seller/profile');
      if (res.ok) {
        const data = await res.json();
        setProfile(data);
      }
    } catch (error) {
      console.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="h-[60vh] flex flex-col items-center justify-center space-y-6">
        <div className="h-16 w-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-400 font-black tracking-[0.5em] uppercase text-[10px]">Materializing Boutique Persona...</p>
    </div>
  );

  if (!profile) return <div>Access Denied</div>;

  return (
    <div className="space-y-16 py-10">
      
      {/* Premium Hero Banner */}
      <section className="relative h-[450px] w-full rounded-[4rem] overflow-hidden group shadow-2xl">
         {profile.banner_url ? (
            <img src={profile.banner_url} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[4s]" />
         ) : (
            <div className="w-full h-full bg-slate-900 border border-slate-800 flex items-center justify-center">
                <div className="p-10 border border-white/5 bg-white/5 rounded-full backdrop-blur-3xl animate-pulse">
                    <Store size={64} className="text-white/20" />
                </div>
            </div>
         )}
         <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
         <div className="absolute bottom-12 left-12 right-12 flex flex-col md:flex-row justify-between items-end gap-10">
             <div className="flex items-center gap-10">
                 <div className="w-40 h-40 rounded-[2.5rem] border-8 border-slate-950 overflow-hidden shadow-2xl relative bg-white shrink-0 group/logo">
                    {profile.logo_url ? (
                        <img src={profile.logo_url} className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full bg-amber-500 flex items-center justify-center text-3xl font-black text-white">{profile.shop_name.charAt(0)}</div>
                    )}
                 </div>
                 <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <h1 className="text-5xl font-black text-white tracking-tighter uppercase">{profile.shop_name}</h1>
                        {profile.is_verified && (
                            <ShieldCheck className="text-amber-500 w-8 h-8 filter drop-shadow-[0_0_15px_rgba(245,158,11,0.4)]" />
                        )}
                    </div>
                    <div className="flex items-center gap-8 text-white/60 text-[11px] font-black uppercase tracking-widest leading-none">
                        <span className="flex items-center gap-2"><MapPin size={14} className="text-amber-500" /> Artisan Quarter</span>
                        <span className="flex items-center gap-2"><Calendar size={14} className="text-amber-500" /> Since {new Date(profile.created_at).getFullYear()}</span>
                        <span className="flex items-center gap-2 text-emerald-500"><Star size={14} className="fill-emerald-500" /> High Reputation</span>
                    </div>
                 </div>
             </div>
             <div className="flex gap-4">
                <Link href="/settings" className="bg-white/10 hover:bg-white text-white hover:text-black border border-white/10 px-10 py-5 rounded-[2rem] font-black text-[10px] uppercase tracking-widest backdrop-blur-xl transition-all flex items-center gap-3">
                   Configure <ChevronRight size={14} />
                </Link>
                <a href={`${process.env.NEXT_PUBLIC_FRONTEND_URL}/shop/${profile.slug}`} target="_blank" className="bg-amber-600 hover:bg-amber-500 text-white px-10 py-5 rounded-[2rem] font-black text-[10px] uppercase tracking-widest shadow-2xl shadow-amber-900/40 transition-all flex items-center gap-3">
                   Public Exhibition <ExternalLink size={14} />
                </a>
             </div>
         </div>
      </section>

      {/* Stats and Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-12">
              <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-xl space-y-8">
                  <h3 className="text-xs font-black uppercase tracking-[0.3em] flex items-center gap-4 text-slate-400">
                     <div className="h-6 w-6 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-600">
                        <Store size={14} />
                     </div>
                     Boutique Ethos
                  </h3>
                  <p className="text-xl font-medium text-slate-600 dark:text-slate-300 leading-relaxed italic font-serif">
                     "{profile.description || 'Dedicated to the finest curation of jewelry and high-end fashion, bringing a legacy of excellence to our esteemed patrons.'}"
                  </p>
                  <div className="pt-8 border-t border-slate-100 dark:border-slate-800 space-y-6">
                      <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                          <span className="text-slate-400">Merchant Class</span>
                          <span className="text-slate-900 dark:text-white">Heritage Seller</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                          <span className="text-slate-400">Registry ID</span>
                          <span className="text-slate-900 dark:text-white">#{profile.id.toString().padStart(6, '0')}</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                          <span className="text-slate-400">Commission Status</span>
                          <span className="text-amber-500">{profile.commission_rate}% (Premium)</span>
                      </div>
                  </div>
              </div>

              <div className="bg-slate-900 dark:bg-amber-600 p-10 rounded-[3rem] text-white space-y-8 overflow-hidden relative group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[4rem] group-hover:scale-110 transition-transform duration-700" />
                  <h3 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60">Operations Center</h3>
                  <div className="space-y-5">
                      <Link href="/" className="flex items-center justify-between p-5 bg-white/10 border border-white/10 rounded-2xl hover:bg-white/20 transition-all font-black uppercase text-[9px] tracking-widest">
                          View Performance <LayoutDashboard size={14} />
                      </Link>
                      <Link href="/products" className="flex items-center justify-between p-5 bg-white/10 border border-white/10 rounded-2xl hover:bg-white/20 transition-all font-black uppercase text-[9px] tracking-widest">
                          Inventory Status <Package size={14} />
                      </Link>
                  </div>
              </div>
          </div>

          <div className="lg:col-span-2 space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="bg-white dark:bg-slate-900 p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-xl space-y-6">
                      <div className="w-14 h-14 bg-emerald-500/10 text-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                          <Star size={28} />
                      </div>
                      <div className="space-y-2">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Patron Satisfaction</p>
                        <h4 className="text-4xl font-black text-slate-900 dark:text-white">4.92 / 5.0</h4>
                      </div>
                      <p className="text-xs font-medium text-slate-500 leading-relaxed uppercase tracking-widest">Based on verified acquisitions over the last moon.</p>
                  </div>
                  <div className="bg-white dark:bg-slate-900 p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-xl space-y-6">
                      <div className="w-14 h-14 bg-blue-500/10 text-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                          <Users size={28} />
                      </div>
                      <div className="space-y-2">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Elite Following</p>
                        <h4 className="text-4xl font-black text-slate-900 dark:text-white">2.4k+</h4>
                      </div>
                      <p className="text-xs font-medium text-slate-500 leading-relaxed uppercase tracking-widest">Patrons subscribed to your boutique alerts.</p>
                  </div>
              </div>

              <div className="bg-white dark:bg-slate-900 p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-12">
                      <TrendingUp className="text-amber-500/10 w-24 h-24" />
                  </div>
                  <div className="space-y-8 relative z-10">
                      <h3 className="text-2xl font-black uppercase tracking-tighter">Boutique <span className="text-amber-500">Milestones</span></h3>
                      <div className="space-y-10 pt-4">
                          {[
                              { year: '2026', event: 'Reached Imperial Seller Status', desc: 'Sustained excellence across 500+ successful missions.' },
                              { year: '2025', event: 'Articulated Global Logistics', desc: 'Integrated insured worldwide concierge transport.' },
                              { year: '2024', event: 'Boutique Inauguration', desc: 'Official commission as a curator within the Aurevia Luxe registry.' }
                          ].map((item, i) => (
                              <div key={i} className="flex gap-10 group/item">
                                  <div className="flex flex-col items-center">
                                      <div className="w-10 h-10 rounded-full bg-slate-900 dark:bg-amber-600 flex items-center justify-center text-[8px] font-black text-white shrink-0 shadow-lg group-hover/item:scale-110 transition-all">{item.year}</div>
                                      <div className="w-[1px] h-full bg-slate-100 dark:bg-slate-800 mt-2"></div>
                                  </div>
                                  <div className="space-y-2 pb-8">
                                      <p className="font-black text-xs uppercase tracking-widest text-slate-900 dark:text-white">{item.event}</p>
                                      <p className="text-[11px] font-medium text-slate-500 leading-relaxed">{item.desc}</p>
                                  </div>
                              </div>
                          ))}
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
}
