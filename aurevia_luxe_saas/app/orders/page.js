"use client"
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Truck, CheckCircle, Clock, MapPin, ChevronRight, ArrowLeft, ShieldCheck, ExternalLink, IndianRupee } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function OrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;
                const res = await fetch('/api/orders', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                if (res.ok) {
                    setOrders(data.orders || []);
                } else {
                    setError(data.error);
                }
            } catch (err) {
                setError('Failed to fetch orders');
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const statusColors = {
        pending: 'bg-white-100/5 text-white-100/40 border-white-100/10',
        processing: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
        shipped: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
        delivered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        cancelled: 'bg-red-500/10 text-red-500 border-red-500/20'
    };

    return (
        <div className="bg-black-900 min-h-screen pt-24 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto overflow-hidden">
            
            <header className="mb-24 flex flex-col gap-4">
                 <div className="flex items-center gap-4 bg-gold-500/10 px-4 py-2 rounded-full w-fit">
                    <div className="h-2 w-2 bg-gold-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(212,175,55,0.8)]"></div>
                    <span className="text-[10px] font-black gold-text uppercase tracking-[0.4em]">Ownership Timeline</span>
                 </div>
                 <h1 className="text-6xl md:text-8xl gold-text font-serif italic mb-2 tracking-tighter">Acquisition Archives</h1>
                 <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-white-100/30">Tracking the physical journey of your legendary masterpieces.</p>
            </header>

            {loading ? (
                 <div className="text-gold-500 text-center animate-pulse uppercase tracking-[0.6em] text-3xl font-serif py-60">Decrypting Financial Ledger...</div>
            ) : orders.length === 0 ? (
                 <div className="text-center py-60 border border-gold-500/10 bg-black-800/40 backdrop-blur-xl rounded-[4rem] group transition-all hover:bg-black-800/60">
                      <Package className="w-24 h-24 text-white-100/5 mx-auto mb-10 group-hover:scale-110 transition-transform" />
                      <p className="text-[12px] uppercase tracking-[0.6em] font-black text-white-100/20">No legacy acquisitions found in your record.</p>
                      <Link href="/products" className="btn-gold mt-12 inline-block px-12 py-4">Explore Gallery</Link>
                 </div>
            ) : (
                <div className="space-y-24">
                 {orders.map((order, idx) => (
                     <motion.div 
                        key={order.id} 
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="relative bg-black-800/40 backdrop-blur-3xl border border-gold-500/10 p-12 md:p-20 hover:border-gold-500/40 transition-all group rounded-[3rem] overflow-hidden shadow-2xl shadow-black/100"
                     >
                          {/* Authenticity Watermark */}
                          <div className="absolute -right-20 -top-20 w-80 h-80 border border-gold-500/5 rounded-full flex items-center justify-center opacity-10 group-hover:opacity-20 transition-all duration-1000">
                               <div className="w-60 h-60 border-2 border-gold-500/10 rounded-full flex items-center justify-center animate-spin-slow">
                                    <ShieldCheck className="w-12 h-12 text-gold-500" />
                               </div>
                               <div className="absolute inset-0 border-[40px] border-black-900 z-10 opacity-40"></div>
                          </div>

                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 border-b border-gold-500/10 pb-16 mb-16 relative z-10">
                               <div className="space-y-8">
                                    <div className="flex items-center space-x-8">
                                        <span className={cn(
                                            "px-8 py-3 text-[9px] uppercase font-black tracking-[0.4em] rounded-full border shadow-xl",
                                            statusColors[order.status]
                                        )}>
                                            {order.status}
                                        </span>
                                        <div className="h-0.5 w-12 bg-gold-500/20"></div>
                                        <span className="text-[10px] uppercase tracking-[0.5em] text-white-100/30 font-black italic">{new Date(order.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                    </div>
                                    <h3 className="text-5xl md:text-7xl font-serif gold-text tracking-tighter italic lowercase">{order.order_number}</h3>
                                    <div className="flex items-center space-x-6">
                                         <p className="text-[9px] uppercase tracking-[0.5em] font-black text-white-100/40">Settlement Method:</p>
                                         <p className="text-[10px] uppercase tracking-widest text-gold-500 font-black bg-gold-500/5 px-4 py-1.5 rounded-full border border-gold-500/10">{order.payment_method}</p>
                                    </div>
                               </div>
                               <div className="flex flex-col md:text-right space-y-6">
                                    <div className="flex items-center md:justify-end gap-3">
                                        <span className="text-3xl text-gold-500 font-serif italic mb-2">₹</span>
                                        <span className="text-6xl md:text-8xl font-black text-white-100 tracking-tighter">{Number(order.total_amount).toLocaleString('en-IN')}</span>
                                    </div>
                                    <span className="text-[10px] uppercase tracking-[0.6em] text-white-100/30 font-black">Official Payout Certificate | {order.items?.length || 0} Artifact(s)</span>
                               </div>
                          </div>

                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
                               {/* Item Manifest */}
                               <div className="lg:col-span-8 space-y-12">
                                   <p className="text-[10px] uppercase tracking-[0.5em] font-black text-gold-500 mb-4 opacity-40">Boutique Inventory Manifest</p>
                                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                                       {order.items?.map((item, i) => (
                                           <div key={i} className="group/item relative flex items-center gap-8 bg-white-100/5 p-6 border border-white-100/5 hover:border-gold-500/30 transition-all rounded-[1.5rem]">
                                                <div className="w-24 h-32 bg-black-900 border border-gold-500/10 overflow-hidden relative shrink-0 rounded-2xl group-hover/item:shadow-2xl shadow-black">
                                                    <img 
                                                        src={item.image_url || 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=32'} 
                                                        alt={item.name}
                                                        className="w-full h-full object-cover grayscale group-hover/item:grayscale-0 group-hover/item:scale-110 transition-all duration-1000"
                                                    />
                                                </div>
                                                <div className="flex flex-col space-y-3">
                                                     <p className="text-[10px] uppercase tracking-widest text-white-100 font-black leading-tight">{item.name}</p>
                                                     <p className="text-xl font-serif text-gold-500 tracking-tighter italic">₹{Number(item.price_at_purchase).toLocaleString('en-IN')}</p>
                                                     {item.tracking_id && (
                                                         <div className="pt-2">
                                                            <p className="text-[8px] uppercase tracking-[0.3em] font-black text-white-100/40 mb-1 leading-none">{item.carrier_name || 'Carrier'} ID</p>
                                                            <div className="flex items-center gap-2 text-emerald-500 text-[10px] uppercase tracking-widest font-black leading-none group-hover/item:text-emerald-400 transition-colors">
                                                                <Truck size={10} />
                                                                {item.tracking_id}
                                                            </div>
                                                         </div>
                                                     )}
                                                </div>
                                           </div>
                                       ))}
                                   </div>

                                   <div className="relative flex justify-between items-center px-10 overflow-x-auto no-scrollbar py-16 border-t border-gold-500/5 mt-12 bg-black-900/40 rounded-[2.5rem]">
                                        <div className="absolute top-[45%] left-20 right-20 h-[1px] bg-gradient-to-r from-transparent via-gold-500/20 to-transparent"></div>
                                        <div className="relative z-10 flex flex-col items-center gap-6">
                                             <div className="w-12 h-12 rounded-full bg-gold-500 text-black flex items-center justify-center border-4 border-black-900 shadow-[0_0_30px_rgba(212,175,55,0.4)]"><CheckCircle className="w-6 h-6" /></div>
                                             <span className="text-[9px] uppercase tracking-[0.5em] text-gold-500 font-black">Authenticated</span>
                                        </div>
                                        <div className="relative z-10 flex flex-col items-center gap-6">
                                             <div className="w-12 h-12 rounded-full bg-gold-500 text-black flex items-center justify-center border-4 border-black-900 shadow-[0_0_30px_rgba(212,175,55,0.4)]"><Package className="w-6 h-6" /></div>
                                             <span className="text-[9px] uppercase tracking-[0.5em] text-gold-500 font-black">Curated</span>
                                        </div>
                                        <div className="relative z-10 flex flex-col items-center gap-6">
                                             <div className={cn(
                                                 "w-12 h-12 rounded-full flex items-center justify-center border-4 border-black-900 transition-all",
                                                 (order.status === 'shipped' || order.status === 'delivered') ? 'bg-gold-500 text-black shadow-[0_0_30px_rgba(212,175,55,0.4)]' : 'bg-black-900 text-white-100/10 border-gold-500/5'
                                             )}><Truck className="w-6 h-6" /></div>
                                             <span className={cn("text-[9px] uppercase tracking-[0.5em] font-black", (order.status === 'shipped' || order.status === 'delivered') ? 'text-gold-500' : 'text-white-100/10')}>In Transit</span>
                                        </div>
                                        <div className="relative z-10 flex flex-col items-center gap-6">
                                             <div className={cn(
                                                 "w-12 h-12 rounded-full flex items-center justify-center border-4 border-black-900 transition-all",
                                                 order.status === 'delivered' ? 'bg-gold-500 text-black shadow-[0_0_30px_rgba(212,175,55,0.4)]' : 'bg-black-900 text-white-100/10 border-gold-500/5'
                                             )}><MapPin className="w-6 h-6" /></div>
                                             <span className={cn("text-[9px] uppercase tracking-[0.5em] font-black", order.status === 'delivered' ? 'text-gold-500' : 'text-white-100/10')}>Presented</span>
                                        </div>
                                   </div>
                               </div>

                               <div className="lg:col-span-4 flex flex-col justify-center space-y-12 border-l border-gold-500/5 lg:pl-16">
                                    <div className="space-y-6">
                                         <p className="text-[9px] uppercase tracking-[0.6em] font-black text-white-100/30 font-serif italic mb-4">Logistics Protocol</p>
                                         <div className="p-8 bg-black-900/80 border border-gold-500/10 rounded-3xl shadow-inner group/log">
                                            <div className="flex flex-col gap-6">
                                                {order.items?.some(item => item.tracking_id) ? (
                                                    <div className="space-y-6">
                                                       {order.items.filter(item => item.tracking_id).map((item, idxi) => (
                                                           <div key={idxi} className="space-y-3 pb-6 border-b border-gold-500/5 last:border-0 last:pb-0">
                                                               <p className="text-[9px] uppercase tracking-[0.3em] font-black text-amber-500/60 leading-none">{item.name}</p>
                                                               <p className="text-[11px] uppercase tracking-[0.2em] font-black text-white-100 leading-none">{item.carrier_name || 'Carrier'}</p>
                                                               <div className="flex items-center justify-between group/link cursor-pointer">
                                                                    <p className="text-[13px] uppercase tracking-[0.3em] font-serif gold-text">{item.tracking_id}</p>
                                                                    <ExternalLink size={14} className="text-gold-500/40 group-hover/link:text-gold-500 transition-colors" />
                                                               </div>
                                                           </div>
                                                       ))}
                                                    </div>
                                                ) : (
                                                    <div className="space-y-2 py-4">
                                                        <Clock className="text-gold-500/20 w-8 h-8 mb-4" />
                                                        <p className="text-[12px] uppercase tracking-[0.3em] font-black text-white-100 italic">Pending Secure Assignment</p>
                                                        <p className="text-[9px] uppercase tracking-[0.4em] font-bold text-white-100/20">The curator is preparing your artifact for transport.</p>
                                                    </div>
                                                )}
                                            </div>
                                         </div>
                                    </div>
                                    <div className="space-y-6">
                                        <button className="w-full h-16 border border-gold-500/10 text-[10px] uppercase tracking-[0.6em] font-black text-gold-500 hover:bg-gold-500 hover:text-black transition-all duration-700 shadow-xl shadow-gold-500/5 active:scale-95 flex items-center justify-center gap-4 group">
                                            <span>Archive Diploma</span>
                                            <ChevronRight className="w-3 h-3 group-hover:translate-x-2 transition-transform" />
                                        </button>
                                        <p className="text-[8px] uppercase tracking-[0.4em] text-white-100/20 font-bold px-4 leading-relaxed italic text-center">Every acquisition record is backed by the Aurevia board and includes a digital certificate of provenance.</p>
                                    </div>
                                </div>
                          </div>
                     </motion.div>
                  ))}
            </div>
            )}

            <div className="mt-40 text-center relative">
                 <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gold-500/10 -z-10"></div>
                 <Link href="/products" className="bg-black-900 px-12 py-5 border border-gold-500/10 hover:border-gold-500 transition-all uppercase text-[10px] font-black tracking-[0.6em] gold-text inline-flex items-center gap-6 shadow-2xl group">
                     <ArrowLeft className="w-4 h-4 group-hover:-translate-x-4 transition-transform duration-500" />
                     <span>Resume Acquisition Journey</span>
                 </Link>
            </div>

        </div>
    );
}
