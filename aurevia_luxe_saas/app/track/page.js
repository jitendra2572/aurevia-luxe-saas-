"use client"
import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Loader2, Package, Truck, CheckCircle, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

function TrackingContent() {
    const searchParams = useSearchParams();
    const queryOrder = searchParams.get('order');
    const [orderNumber, setOrderNumber] = useState(queryOrder || '');
    const [loading, setLoading] = useState(false);
    const [order, setOrder] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        if (queryOrder) {
            handleTrackRequest(queryOrder);
        }
    }, [queryOrder]);

    const handleTrackRequest = async (num) => {
        setLoading(true);
        setError('');
        setOrder(null);

        try {
            const res = await fetch(`/api/orders/track/${num}`);
            const data = await res.json();
            if (res.ok) {
                setOrder(data);
            } else {
                setError(data.error || 'Acquisition protocol not found.');
            }
        } catch (err) {
            setError('System error. Please contact concierge.');
        } finally {
            setLoading(false);
        }
    };

    const handleTrack = (e) => {
        e.preventDefault();
        handleTrackRequest(orderNumber);
    };

    const statusColors = {
        pending: 'text-white-100/40',
        processing: 'text-gold-500',
        shipped: 'text-blue-400',
        delivered: 'text-green-400',
        cancelled: 'text-red-400'
    };

    return (
        <div className="bg-black-900 min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
            
            <header className="mb-20 text-center">
                 <h1 className="text-4xl md:text-7xl font-serif gold-text mb-6 uppercase tracking-widest">Protocol Tracking</h1>
                 <p className="text-[10px] uppercase tracking-[0.4em] font-light text-white-100/40 max-w-2xl mx-auto leading-relaxed">
                     Authenticate your order number to track the journey of your legendary acquisition through our global logistics enclave.
                 </p>
            </header>

            <div className="max-w-xl mx-auto mb-24">
                <form onSubmit={handleTrack} className="flex items-center space-x-6">
                    <div className="relative flex-1 group focus-within:border-gold-500 border-b border-gold-500/20 transition-all pb-2">
                        <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500/40 group-focus-within:text-gold-500" />
                        <input 
                            type="text" 
                            placeholder="ORD-XXXXXX" 
                            value={orderNumber}
                            onChange={(e) => setOrderNumber(e.target.value)}
                            className="w-full bg-transparent border-none outline-none pl-10 text-[10px] uppercase tracking-[0.3em] placeholder:text-white-100/10 font-bold"
                            required 
                        />
                    </div>
                    <button type="submit" disabled={loading} className="btn-gold px-8 py-4">
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'AUTHENTICATE'}
                    </button>
                </form>
                {error && <p className="text-red-500/60 text-[8px] uppercase tracking-[0.3em] mt-4 font-bold">{error}</p>}
            </div>

            <AnimatePresence>
                {order && (
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 30 }}
                        className="max-w-4xl mx-auto space-y-16"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 border-b border-gold-500/10 pb-16">
                            <div className="space-y-4">
                                <span className="text-[8px] uppercase tracking-[0.4em] text-gold-500 font-bold">Acquisition Confirmed</span>
                                <h2 className="text-4xl font-serif text-white-100">{order.order_number}</h2>
                                <p className={`text-[10px] uppercase tracking-[0.2em] font-extrabold ${statusColors[order.status]}`}>Status: {order.status}</p>
                            </div>
                            <div className="flex flex-col md:text-right md:justify-end space-y-2">
                                <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-white-100/20">Secured Delivery</span>
                                <span className="text-[12px] uppercase tracking-widest text-white-100 font-bold">{order.tracking_number || 'PENDING ASSIGNMENT'}</span>
                            </div>
                        </div>

                        {/* Interactive Timeline */}
                        <div className="relative py-12 px-8 overflow-x-auto no-scrollbar">
                             <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gold-500/10 -translate-y-1/2"></div>
                             <div className="flex justify-between items-center min-w-[600px] relative">
                                  <div className="relative z-10 flex flex-col items-center gap-6">
                                       <div className="w-10 h-10 rounded-full bg-gold-500 text-black flex items-center justify-center border-4 border-black-900 shadow-[0_0_20px_rgba(212,175,55,0.3)]"><CheckCircle className="w-5 h-5" /></div>
                                       <span className="text-[10px] uppercase tracking-widest text-gold-500 font-extrabold">Authenticated</span>
                                  </div>
                                  <div className="relative z-10 flex flex-col items-center gap-6">
                                       <div className="w-10 h-10 rounded-full bg-gold-500 text-black flex items-center justify-center border-4 border-black-900 shadow-[0_0_20px_rgba(212,175,55,0.3)]"><Package className="w-5 h-5" /></div>
                                       <span className="text-[10px] uppercase tracking-widest text-gold-500 font-extrabold">Curated</span>
                                  </div>
                                  <div className="relative z-10 flex flex-col items-center gap-6">
                                       <div className={`w-10 h-10 rounded-full ${order.status === 'shipped' || order.status === 'delivered' ? 'bg-gold-500 text-black border-4 border-black-900 shadow-[0_0_20px_rgba(212,175,55,0.3)]' : 'bg-black-900 border border-gold-500/20 text-white-100/20'} flex items-center justify-center`}><Truck className="w-5 h-5" /></div>
                                       <span className={`text-[10px] uppercase tracking-widest font-extrabold ${order.status === 'shipped' || order.status === 'delivered' ? 'text-gold-500' : 'text-white-100/20'}`}>In Transit</span>
                                  </div>
                                  <div className="relative z-10 flex flex-col items-center gap-6">
                                       <div className={`w-10 h-10 rounded-full ${order.status === 'delivered' ? 'bg-gold-500 text-black border-4 border-black-900 shadow-[0_0_20px_rgba(212,175,55,0.3)]' : 'bg-black-900 border border-gold-500/20 text-white-100/20'} flex items-center justify-center`}><MapPin className="w-5 h-5" /></div>
                                       <span className={`text-[10px] uppercase tracking-widest font-extrabold ${order.status === 'delivered' ? 'text-gold-500' : 'text-white-100/20'}`}>Presented</span>
                                  </div>
                             </div>
                        </div>

                        <div className="bg-black-800 border border-gold-500/10 p-10 flex items-center space-x-8">
                             <ShieldCheck className="w-12 h-12 text-gold-500 p-2 border border-gold-500/20" />
                             <div className="flex-1 space-y-2">
                                  <h4 className="text-[12px] uppercase font-bold tracking-widest">Secured Archive Verification</h4>
                                  <p className="text-[8px] uppercase tracking-[0.4em] font-light text-white-100/40 leading-relaxed">Your acquisition journey is encrypted and protected through our global luxury network.</p>
                             </div>
                        </div>

                    </motion.div>
                )}
            </AnimatePresence>

            <div className="mt-32 text-center">
                 <Link href="/orders" className="text-[10px] border-b border-gold-500/30 uppercase tracking-[0.4em] py-2 hover:border-gold-500 transition-all font-bold">Access My Complete Dashboard</Link>
            </div>

        </div>
    );
}

export default function TrackingPage() {
    return (
        <Suspense fallback={<div className="h-screen flex items-center justify-center text-gold-500 uppercase tracking-widest animate-pulse font-serif bg-black-900">Deciphering Protocols...</div>}>
            <TrackingContent />
        </Suspense>
    );
}
