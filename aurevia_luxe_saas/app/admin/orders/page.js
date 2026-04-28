"use client"
import { useState, useEffect } from 'react';
import { Package, Truck, CheckCircle, Clock, Search, Filter, ArrowLeft, ArrowUpRight, Hexagon, ShieldCheck, TrendingDown, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
             try {
                 const token = localStorage.getItem('token');
                 // For now using the same API, but admin needs a specific one for all orders
                 const res = await fetch('/api/admin/orders', {
                     headers: { 'Authorization': `Bearer ${token}` }
                 });
                 const data = await res.json();
                 if (res.ok) setOrders(data.orders);
             } catch (err) {
                 console.error(err);
             } finally {
                 setLoading(false);
             }
        };
        fetchOrders();
    }, []);

    const statusColors = {
        pending: 'border-white-100/10 text-white-100/40',
        processing: 'border-gold-500/10 text-gold-500 bg-gold-500/5',
        shipped: 'border-blue-500/10 text-blue-400 bg-blue-500/5',
        delivered: 'border-green-500/10 text-green-400 bg-green-500/5',
        cancelled: 'border-red-500/10 text-red-400 bg-red-500/5'
    };

    return (
        <div className="bg-black-900 min-h-screen pt-24 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
            
            <header className="mb-20 space-y-4">
                 <Link href="/admin/dashboard" className="flex items-center space-x-4 text-[10px] uppercase tracking-[0.4em] text-white-100/40 hover:text-gold-500 mb-8 transition-colors">
                      <ArrowLeft className="w-3 h-3" />
                      <span>Imperial Command</span>
                 </Link>
                 <h1 className="text-4xl md:text-6xl gold-text uppercase tracking-widest">Order Bureau</h1>
                 <p className="text-[10px] uppercase tracking-[0.4em] font-light text-white-100/40">Oversee the fulfillment for Aurevia Luxe acquisitions.</p>
            </header>

            <div className="grid grid-cols-1 gap-12">
                 {loading ? (
                      <div className="text-gold-500 text-center animate-pulse py-20 uppercase tracking-widest text-2xl font-serif">Accessing Secured Records...</div>
                 ) : orders.length === 0 ? (
                      <div className="text-center py-20 border border-gold-500/10 bg-black-800 text-white-100/40 uppercase tracking-widest text-[10px]">No acquisition records found in the bureau.</div>
                 ) : (
                    orders.map((order, idx) => (
                        <motion.div 
                            key={order.id} 
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-black-800 border border-gold-500/5 p-10 flex flex-col md:flex-row items-center gap-16 group hover:border-gold-500/20 transition-all shadow-2xl"
                        >
                            <div className="flex-1 space-y-10 w-full">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
                                    <div className="space-y-4">
                                            <div className="flex items-center space-x-4">
                                                <span className="text-gold-500 text-[8px] uppercase tracking-[0.4em] font-bold">Acquisition</span>
                                                <div className="h-[1px] w-8 bg-gold-500/20"></div>
                                                <span className="text-[10px] uppercase tracking-widest text-white-100 font-bold">{order.order_number}</span>
                                            </div>
                                            <h3 className="text-2xl font-serif text-white-100 tracking-tight">{order.patron}</h3>
                                            <div className="flex flex-wrap gap-x-4 gap-y-2">
                                                {order.items?.map((it, i) => (
                                                    <span key={i} className="text-[9px] uppercase tracking-widest text-gold-500/60 font-medium">[{it.quantity}X] {it.name}</span>
                                                ))}
                                            </div>
                                            <div className="flex items-center space-x-4">
                                                <Clock className="w-3 h-3 text-white-100/20" />
                                                <span className="text-[10px] uppercase tracking-widest font-semibold text-white-100/40">{new Date(order.created_at).toLocaleDateString()}</span>
                                            </div>
                                    </div>

                                    <div className="flex flex-col md:text-right space-y-4">
                                            <span className="text-gold-500 text-3xl font-serif tracking-tight">${Number(order.total_amount).toLocaleString()}</span>
                                            <span className={`px-4 py-2 text-[8px] uppercase font-bold tracking-[0.2em] border self-start md:self-end ${statusColors[order.status]}`}>{order.status}</span>
                                    </div>
                                </div>

                                <div className="h-[1px] w-full bg-gold-500/5"></div>

                                <div className="flex flex-col md:flex-row justify-between items-center gap-12">
                                    <div className="flex items-center space-x-12">
                                            <div className="space-y-2">
                                                <p className="text-[8px] uppercase tracking-[0.2em] font-bold text-white-100/20">LOGISTICS PROTOCOL</p>
                                                <div className="flex items-center space-x-4">
                                                    <Truck className="w-4 h-4 text-gold-500" />
                                                    <span className="text-[10px] uppercase font-bold tracking-widest text-white-100">{!order.tracking_number || order.tracking_number === '-' ? 'PENDING DISPATCH' : order.tracking_number}</span>
                                                </div>
                                            </div>
                                            <div className="h-10 w-[1px] bg-gold-500/10"></div>
                                              <div className="space-y-2">
                                                <p className="text-[8px] uppercase tracking-[0.2em] font-bold text-white-100/20">PAYMENT ARCHIVE</p>
                                                <div className="flex items-center space-x-4">
                                                    <CreditCard className="w-4 h-4 text-white-100/40" />
                                                    <span className="text-[10px] uppercase font-bold tracking-widest text-white-100">{order.payment_method || 'CREDIT CARD'}</span>
                                                </div>
                                            </div>
                                            <div className="h-10 w-[1px] bg-gold-500/10"></div>
                                            <div className="space-y-2">
                                                <p className="text-[8px] uppercase tracking-[0.2em] font-bold text-white-100/20">ACQUISITION STATUS</p>
                                                <div className="flex items-center space-x-4">
                                                    <ShieldCheck className="w-4 h-4 text-green-400" />
                                                    <span className="text-[10px] uppercase font-bold tracking-widest text-white-100">{order.payment_status?.toUpperCase() || 'CONFIRMED'}</span>
                                                </div>
                                            </div>
                                    </div>

                                    <div className="flex items-center space-x-8">
                                            <button className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold-500 hover:scale-105 transition-transform">Update Protocol</button>
                                            <button className="flex items-center justify-center p-4 border border-gold-500/10 hover:border-gold-500 transition-colors bg-black-900 group-hover:translate-x-4 transition-transform">
                                                <ArrowUpRight className="w-4 h-4 text-gold-500" />
                                            </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))
                 )}
            </div>

            <div className="mt-20 text-center">
                 <button className="text-[10px] uppercase tracking-[0.5em] font-bold text-white-100/20 hover:text-white-100 transition-all border-b border-white-100/5 hover:border-white-100 py-3">Archive Bureau Records</button>
            </div>

        </div>
    );
}
