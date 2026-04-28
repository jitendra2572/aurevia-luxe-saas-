"use client"
import { useState, useEffect, use } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ShieldCheck, Star, ArrowLeft, IndianRupee, Layers, Package, MapPin, ChevronRight, Sparkles, Store } from 'lucide-react';
import { cn } from '@/lib/utils';
import ProductCard from '@/components/ProductCard';

export default function BoutiqueStorefront({ params: paramsPromise }) {
    const params = use(paramsPromise);
    const [boutique, setBoutique] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBoutique = async () => {
            try {
                const res = await fetch(`/api/boutique/${params.id}`);
                if (res.ok) {
                    const data = await res.json();
                    setBoutique(data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchBoutique();
    }, [params.id]);

    if (loading) return (
        <div className="h-screen w-full flex flex-col items-center justify-center bg-black-900 gap-8">
            <div className="h-16 w-16 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gold-500 font-serif tracking-[0.5em] uppercase text-xs animate-pulse">Authenticating Boutique Persona...</p>
        </div>
    );

    if (!boutique) return (
        <div className="h-screen w-full flex flex-col items-center justify-center bg-black-900 gap-8 text-center px-6">
            <p className="text-gold-500 font-serif tracking-widest uppercase text-3xl italic">Provenance Record Not Found</p>
            <p className="text-white-100/40 uppercase tracking-[0.2em] text-[10px] font-black max-w-sm leading-relaxed mb-6">This boutique ID may have been decertified or removed from the Aurevia Luxe Registry.</p>
            <Link href="/" className="btn-gold h-14 px-12 text-[10px] font-black uppercase tracking-[0.3em] flex items-center justify-center">Return to Central Registry</Link>
        </div>
    );

    const { info, stats, products } = boutique;

    return (
        <div className="bg-black-900 min-h-screen pb-40">
            
            {/* Cinematic High-End Banner */}
            <section className="relative h-[60vh] w-full overflow-hidden">
                <Image 
                    src={info.banner} 
                    alt={info.name} 
                    fill 
                    className="object-cover opacity-60 scale-105 hover:scale-100 transition-transform duration-[15s]"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black-900 via-black-900/40 to-transparent"></div>
                
                <div className="absolute top-12 left-12">
                   <Link href="/products" className="flex items-center gap-4 text-white-100/40 hover:text-gold-500 transition-all uppercase tracking-[0.4em] text-[10px] font-black group">
                       <ArrowLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" /> Central Gallery
                   </Link>
                </div>

                <div className="absolute bottom-16 left-6 md:left-12 right-6 md:right-12 flex flex-col md:flex-row justify-between items-end gap-12">
                    <div className="flex items-center gap-10">
                        <motion.div 
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="h-48 w-48 rounded-[3rem] bg-white border-[10px] border-black-900 overflow-hidden shadow-2xl shrink-0 p-4"
                        >
                            {info.logo ? <img src={info.logo} className="h-full w-full object-contain" /> : <Store className="h-full w-full text-black/10" />}
                        </motion.div>
                        <div className="space-y-6">
                            <motion.div 
                                initial={{ x: -30, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="flex items-center gap-6"
                            >
                                <h1 className="text-6xl md:text-[5rem] font-serif tracking-tighter gold-text italic uppercase leading-none">{info.name}</h1>
                                {info.verified && <ShieldCheck className="text-emerald-500 w-10 h-10 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />}
                            </motion.div>
                            <motion.div 
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="flex flex-wrap items-center gap-10 text-white-100/40 uppercase tracking-[0.4em] text-[11px] font-black"
                            >
                                <div className="flex items-center gap-3"><MapPin size={16} className="text-gold-500" /> Artisan Quarter</div>
                                <div className="flex items-center gap-3"><Sparkles size={16} className="text-gold-500" /> Heritage Curator</div>
                                <div className="flex items-center gap-3"><Star size={16} className="text-emerald-500 fill-emerald-500" /> High Reputation</div>
                            </motion.div>
                        </div>
                    </div>

                    <div className="flex gap-6 pb-2">
                        {[
                            { label: 'Artifacts', value: stats.artifacts_total, icon: Package },
                            { label: 'Collections', value: stats.collections_count, icon: Layers }
                        ].map((s, i) => (
                            <div key={i} className="px-10 py-6 border border-gold-500/10 rounded-[2.5rem] bg-white-100/[0.03] backdrop-blur-3xl flex flex-col items-center">
                                <span className="text-[10px] font-black gold-text uppercase tracking-widest mb-1">{s.value}</span>
                                <span className="text-[8px] font-bold text-white-100/30 uppercase tracking-[0.5em]">{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Brand Storytelling */}
            <section className="py-32 px-6 md:px-12 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-24">
                <div className="lg:col-span-4 space-y-12">
                   <div className="space-y-4">
                       <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gold-500 italic">Boutique Notes</p>
                       <h2 className="text-3xl font-serif italic text-white-100 tracking-tight uppercase leading-snug">The Curation of {info.name}</h2>
                   </div>
                   <p className="text-sm font-medium text-white-100/40 uppercase tracking-widest leading-[2.5] italic font-serif">
                       "{info.description || `Dedicated to bringing the finest luxury artifacts to the Aurevia Luxe registry. Each piece is a testament to the artisan's vision and our curated legacy since ${info.since}.`}"
                   </p>
                   <div className="p-8 border border-gold-500/10 rounded-[2.5rem] bg-gold-500/[0.02] space-y-6">
                       <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                           <span className="text-white-100/20">Lead Curator</span>
                           <span className="text-gold-500">{info.curator}</span>
                       </div>
                       <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                           <span className="text-white-100/20">Boutique Founded</span>
                           <span className="text-white-100">{info.since}</span>
                       </div>
                       <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                           <span className="text-white-100/20">Trust Score</span>
                           <span className="text-emerald-500">{info.rating.toFixed(2)} / 5.0</span>
                       </div>
                   </div>
                </div>

                <div className="lg:col-span-8 flex flex-col gap-24">
                   <div className="flex flex-col md:flex-row justify-between items-end gap-10">
                       <div className="space-y-4">
                           <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white-100/10">Active Collection</p>
                           <h3 className="text-5xl font-serif italic gold-text leading-none uppercase tracking-tighter">Current Archive</h3>
                       </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                       <AnimatePresence>
                           {products.map((art, idx) => (
                               <motion.div
                                   key={art.id}
                                   initial={{ opacity: 0, y: 30 }}
                                   whileInView={{ opacity: 1, y: 0 }}
                                   transition={{ delay: idx * 0.1 }}
                               >
                                   <ProductCard product={art} />
                               </motion.div>
                           ))}
                       </AnimatePresence>
                   </div>
                </div>
            </section>
            
        </div>
    );
}
