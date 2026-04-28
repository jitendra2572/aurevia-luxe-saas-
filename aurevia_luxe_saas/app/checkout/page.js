"use client"
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Truck, ShieldCheck, CheckCircle, ArrowRight, Wallet, Smartphone, Banknote, IndianRupee, MapPin, ChevronRight, Timer } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function CheckoutPage() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const [total, setTotal] = useState(0);
    const [orderInfo, setOrderInfo] = useState({ number: '', tracking: '' });
    const [paymentMethod, setPaymentMethod] = useState('upi');
    const [address, setAddress] = useState({
        name: '',
        email: '',
        phone: '',
        country: 'India',
        city: '',
        zip: '',
        street: ''
    });
    const router = useRouter();

    useEffect(() => {
        const fetchCart = async () => {
            const token = localStorage.getItem('token');
            const storedUser = localStorage.getItem('user');
            if (!token || !storedUser) {
                router.push('/login');
                return;
            }

            const user = JSON.parse(storedUser);
            setAddress(prev => ({ ...prev, name: user.name, email: user.email, phone: user.phone || '' }));

            try {
                const res = await fetch('/api/cart', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                if (res.ok) {
                    setCartItems(data);
                    const sum = data.reduce((acc, item) => acc + (parseFloat(item.price) * item.quantity), 0);
                    setTotal(sum);
                }
            } catch (err) {
                console.error("Cart fetch failed", err);
            }
        };

        fetchCart();
    }, [router]);

    const handleAddressSubmit = (e) => {
        e.preventDefault();
        setStep(2);
    };

    const handlePlaceOrder = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ 
                    total_amount: total,
                    shipping_address: address,
                    phone: address.phone,
                    payment_method: paymentMethod,
                    items: cartItems.map(item => ({
                        product_id: item.product_id,
                        price: item.price,
                        quantity: item.quantity
                    }))
                }),
            });

            const data = await res.json();
            if (res.ok) {
                setOrderInfo({ number: data.order_number });
                setStep(3);
                window.dispatchEvent(new Event('cart-change'));
            } else {
                toast.error('Transaction Failed', { description: data.error });
            }
        } catch (err) {
            toast.error('System Integrity Error');
        } finally {
            setLoading(false);
        }
    };

    if (step === 3) {
        return (
            <div className="h-screen flex flex-col items-center justify-center bg-black-900 px-6 text-center space-y-12 overflow-hidden">
                <motion.div 
                    initial={{ scale: 0, rotate: -45 }} 
                    animate={{ scale: 1, rotate: 0 }} 
                    transition={{ type: 'spring', damping: 15 }}
                    className="relative"
                >
                    <div className="absolute inset-0 bg-gold-500 blur-[60px] opacity-20 animate-pulse"></div>
                    <div className="h-40 w-40 bg-gold-500 rounded-full flex items-center justify-center border-[8px] border-black-900 relative z-10 shadow-2xl">
                         <CheckCircle className="w-20 h-20 text-black" />
                    </div>
                </motion.div>
                <div className="space-y-6">
                    <h2 className="text-5xl md:text-8xl font-serif gold-text italic tracking-tighter">Acquisition Secured</h2>
                    <p className="text-[12px] uppercase tracking-[0.6em] font-black text-white-100/40 max-w-xl mx-auto leading-relaxed">
                        Artifact <span className="text-gold-500 underline underline-offset-8 decoration-gold-500/30">#{orderInfo.number}</span> is now recorded in the private archives. Our board is preparing your insured transport.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-8 pt-8">
                    <Link href="/orders" className="btn-gold px-12 py-5 shadow-2xl shadow-gold-500/20">Ownership Records</Link>
                    <Link href="/products" className="text-[10px] border-b border-gold-500/30 font-black uppercase tracking-[0.4em] py-3 hover:text-gold-500 transition-colors">Continue Acquisition</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-black-900 min-h-screen pt-24 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto overflow-hidden">
            
            <header className="mb-24 flex flex-col gap-4">
                 <div className="flex items-center gap-4 bg-gold-500/10 px-4 py-2 rounded-full w-fit">
                    <Timer size={14} className="text-gold-500 animate-spin-slow" />
                    <span className="text-[10px] font-black gold-text uppercase tracking-[0.4em]">Secure Escrow Protocol</span>
                 </div>
                 <h1 className="text-6xl md:text-8xl gold-text font-serif italic mb-2 tracking-tighter">Boutique Checkout</h1>
                 <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-white-100/30">Authenticating global logistics for your timeless acquisitions.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                
                {/* Protocol Stages */}
                <div className="lg:col-span-8 space-y-20">
                     
                     <div className="flex items-center space-x-12 border-b border-gold-500/5 pb-12 overflow-x-auto no-scrollbar whitespace-nowrap">
                         <div className={cn("flex items-center space-x-6 transition-all duration-700", step >= 1 ? 'text-gold-500' : 'text-white-100/20')}>
                             <span className={cn("w-10 h-10 rounded-full border-2 flex items-center justify-center text-[11px] font-black transition-all", step >= 1 ? 'border-gold-500 bg-gold-500/5' : 'border-white-100/10')}>01</span>
                             <span className="text-[10px] font-black uppercase tracking-[0.4em]">Logistics Intel</span>
                         </div>
                         <div className="h-[1px] w-12 bg-gold-500/10 shrink-0"></div>
                         <div className={cn("flex items-center space-x-6 transition-all duration-700", step >= 2 ? 'text-gold-500' : 'text-white-100/20')}>
                             <span className={cn("w-10 h-10 rounded-full border-2 flex items-center justify-center text-[11px] font-black transition-all", step >= 2 ? 'border-gold-500 bg-gold-500/5' : 'border-white-100/10')}>02</span>
                             <span className="text-[10px] font-black uppercase tracking-[0.4em]">Capital Transfer</span>
                         </div>
                     </div>

                     <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.form 
                                key="step1"
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 30 }}
                                onSubmit={handleAddressSubmit} 
                                className="space-y-16"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                    <div className="space-y-4">
                                        <label className="text-[9px] tracking-[0.5em] uppercase text-white-100/30 font-black">Patron Name</label>
                                        <input type="text" value={address.name} onChange={(e) => setAddress({...address, name: e.target.value})} className="w-full bg-white-100/5 border border-gold-500/5 hover:border-gold-500/20 transition-all p-5 text-[11px] uppercase tracking-widest text-white-100 font-bold outline-none rounded-2xl" placeholder="JULIAN MONTGOMERY" required />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[9px] tracking-[0.5em] uppercase text-white-100/30 font-black">Email Certificate</label>
                                        <input type="email" value={address.email} onChange={(e) => setAddress({...address, email: e.target.value})} className="w-full bg-white-100/5 border border-gold-500/5 hover:border-gold-500/20 transition-all p-5 text-[11px] uppercase tracking-widest text-white-100 font-bold outline-none rounded-2xl" placeholder="LEGACY@AUREVIA.COM" required />
                                    </div>
                                    <div className="md:col-span-2 space-y-4">
                                        <label className="text-[9px] tracking-[0.5em] uppercase text-white-100/30 font-black">Private Residence (Address Line)</label>
                                        <input type="text" value={address.street} onChange={(e) => setAddress({...address, street: e.target.value})} className="w-full bg-white-100/5 border border-gold-500/5 hover:border-gold-500/20 transition-all p-5 text-[11px] uppercase tracking-widest text-white-100 font-bold outline-none rounded-2xl" placeholder="12 EMERALD ESTATE, SECTOR 45" required />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[9px] tracking-[0.5em] uppercase text-white-100/30 font-black">Province / City</label>
                                        <input type="text" value={address.city} onChange={(e) => setAddress({...address, city: e.target.value})} className="w-full bg-white-100/5 border border-gold-500/5 hover:border-gold-500/20 transition-all p-5 text-[11px] uppercase tracking-widest text-white-100 font-bold outline-none rounded-2xl" placeholder="MUMBAI" required />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[9px] tracking-[0.5em] uppercase text-white-100/30 font-black">Contact Line</label>
                                        <input type="tel" value={address.phone} onChange={(e) => setAddress({...address, phone: e.target.value})} className="w-full bg-white-100/5 border border-gold-500/5 hover:border-gold-500/20 transition-all p-5 text-[11px] uppercase tracking-widest text-white-100 font-black outline-none rounded-2xl" placeholder="+91 9999 888 777" required />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[9px] tracking-[0.5em] uppercase text-white-100/30 font-black">Postal Code</label>
                                        <input type="text" value={address.zip} onChange={(e) => setAddress({...address, zip: e.target.value})} className="w-full bg-white-100/5 border border-gold-500/5 hover:border-gold-500/20 transition-all p-5 text-[11px] uppercase tracking-widest text-white-100 font-bold outline-none rounded-2xl" placeholder="400001" required />
                                    </div>
                                </div>
                                
                                <button type="submit" className="btn-gold h-20 px-16 flex items-center justify-center gap-6 group hover:shadow-gold-500/20">
                                    <span className="text-[11px] font-black uppercase tracking-[0.4em]">Authenticate Logistics</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                </button>
                            </motion.form>
                        )}

                        {step === 2 && (
                            <motion.div 
                                key="step2"
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 30 }}
                                className="space-y-16"
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                    {[
                                        { id: 'upi', name: 'Instant UPI', icon: Smartphone, line: 'GPAY / PHONEPE / BHIM SECURE' },
                                        { id: 'card', name: 'Private Banking', icon: CreditCard, line: 'SECURE VISA / MASTERCARD ARC' },
                                        { id: 'cod', name: 'Boutique Collection', icon: Banknote, line: 'AUTHENTICATE UPON HANDOVER' },
                                        { id: 'crypto', name: 'Digital Assets', icon: Wallet, line: 'BTC / ETH / SOL VAULT' }
                                    ].map((m) => (
                                        <div 
                                            key={m.id}
                                            onClick={() => setPaymentMethod(m.id)}
                                            className={cn(
                                                "p-10 border relative overflow-hidden transition-all duration-700 cursor-pointer rounded-[2rem]",
                                                paymentMethod === m.id 
                                                    ? 'border-gold-500 bg-white-100/5 shadow-2xl shadow-gold-500/10 -translate-y-1' 
                                                    : 'border-white-100/5 bg-black-900 hover:border-gold-500/30'
                                            )}
                                        >
                                            <m.icon className={cn("w-10 h-10 mb-6 transition-colors", paymentMethod === m.id ? 'text-gold-500' : 'text-white-100/20')} />
                                            <div className="flex flex-col space-y-2">
                                                <h4 className="text-[11px] font-black tracking-[0.3em] uppercase text-white-100">{m.name}</h4>
                                                <p className="text-[8px] text-white-100/30 uppercase tracking-[0.4em] font-black">{m.line}</p>
                                            </div>
                                            {paymentMethod === m.id && (
                                                <motion.div layoutId="payment-indicator" className="absolute top-8 right-8 h-4 w-4 bg-gold-500 rounded-full shadow-[0_0_15px_rgba(212,175,55,0.6)]"></motion.div>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-12 bg-white-100/5 p-10 lg:p-16 rounded-[3rem] border border-gold-500/5">
                                    {paymentMethod === 'card' && (
                                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                                <div className="space-y-4">
                                                    <label className="text-[8px] tracking-[0.5em] uppercase text-white-100/30 font-black">Archive Card Identity</label>
                                                    <input type="text" placeholder="XXXX •••• •••• XXXX" className="w-full bg-black-900 border border-gold-500/10 p-5 text-[12px] uppercase tracking-widest text-gold-500 font-serif rounded-2xl outline-none" />
                                                </div>
                                                <div className="grid grid-cols-2 gap-12">
                                                    <div className="space-y-4">
                                                        <label className="text-[8px] tracking-[0.5em] uppercase text-white-100/30 font-black">EXPIRATION</label>
                                                        <input type="text" placeholder="MM / YY" className="w-full bg-black-900 border border-gold-500/10 p-5 text-[12px] uppercase tracking-widest text-white-100 font-bold rounded-2xl outline-none text-center" />
                                                    </div>
                                                    <div className="space-y-4">
                                                        <label className="text-[8px] tracking-[0.5em] uppercase text-white-100/30 font-black">SECRET ID</label>
                                                        <input type="password" placeholder="•••" className="w-full bg-black-900 border border-gold-500/10 p-5 text-[12px] uppercase tracking-widest text-white-100 font-bold rounded-2xl outline-none text-center" />
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {paymentMethod === 'upi' && (
                                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                                            <div className="space-y-4">
                                                <label className="text-[8px] tracking-[0.5em] uppercase text-white-100/30 font-black">Virtual Payment Address (VPA)</label>
                                                <input type="text" placeholder="patron@aurevia" className="w-full bg-black-900 border border-gold-500/20 p-6 text-[14px] uppercase tracking-widest text-white-100 font-black outline-none rounded-3xl" />
                                            </div>
                                            <p className="text-[9px] text-gold-500/60 uppercase tracking-[0.4em] font-black italic leading-loose">Synchronize your preferred UPI app after initiating the transfer protocol below.</p>
                                        </motion.div>
                                    )}

                                    {paymentMethod === 'cod' && (
                                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-8 text-center space-y-6">
                                            <div className="h-20 w-20 rounded-full border-2 border-gold-500/20 flex items-center justify-center mx-auto mb-6">
                                                <Banknote className="w-10 h-10 text-gold-500" />
                                            </div>
                                            <p className="text-[11px] text-white-100/40 uppercase tracking-[0.4em] font-black leading-relaxed">
                                                Boutique Collection selected. <br/> A premium handling fee of <span className="text-gold-500">₹750</span> applies for insured private transport.
                                            </p>
                                        </motion.div>
                                    )}

                                    {paymentMethod === 'crypto' && (
                                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                                            <div className="space-y-4">
                                                <label className="text-[8px] tracking-[0.5em] uppercase text-white-100/30 font-black">Digital Ledger Address</label>
                                                <input type="text" value="0x8f2d...B4A1" readOnly className="w-full bg-black-900 border border-gold-500/20 p-6 text-[11px] uppercase tracking-widest text-white-100/40 font-bold outline-none rounded-3xl" />
                                            </div>
                                            <p className="text-[10px] gold-text uppercase tracking-widest font-black flex items-center gap-4"> <ShieldCheck size={16} /> TRANSACTION VERIFIED VIA WEB3 PROTOCOL </p>
                                        </motion.div>
                                    )}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-6 pt-10">
                                    <button onClick={() => setStep(1)} className="h-20 px-12 border border-gold-500/10 text-[10px] font-black uppercase tracking-[0.4em] text-white-100/20 hover:text-white-100 transition-all rounded-3xl">Return to Logistics</button>
                                    <button 
                                        onClick={handlePlaceOrder} 
                                        disabled={loading}
                                        className="flex-1 btn-gold h-20 shadow-2xl flex items-center justify-center gap-6 group hover:shadow-gold-500/20 rounded-3xl"
                                    >
                                        {loading ? (
                                            <span className="animate-pulse">AUTHENTICATING LEDGER...</span>
                                        ) : (
                                            <>
                                                <ShieldCheck className="w-5 h-5 group-hover:scale-110 transition-transform" /> 
                                                <span className="text-[11px] font-black uppercase tracking-[0.4em]">Authorize Acquisition (₹{total.toLocaleString('en-IN')})</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </motion.div>
                        )}
                     </AnimatePresence>
                </div>

                {/* Acquisition Manifest */}
                <div className="lg:col-span-4">
                     <div className="bg-black-800/40 backdrop-blur-2xl border border-gold-500/10 p-12 lg:p-16 rounded-[4rem] space-y-12 sticky top-32 shadow-2xl">
                          <div className="space-y-4">
                             <h3 className="text-2xl font-serif gold-text uppercase tracking-widest italic text-center">Acquisition Manifest</h3>
                             <div className="h-[1px] w-20 bg-gold-500/20 mx-auto"></div>
                          </div>
                          
                          <div className="space-y-10 max-h-[400px] overflow-y-auto no-scrollbar pr-4">
                               {cartItems.map(p => (
                                   <div key={p.id} className="flex flex-col gap-2">
                                       <div className="flex justify-between items-end">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-white-100">{p.name}</span>
                                            <span className="text-xl font-serif text-gold-500 tracking-tighter italic">₹{(parseFloat(p.price) * p.quantity).toLocaleString('en-IN')}</span>
                                       </div>
                                       <p className="text-[8px] uppercase tracking-[0.4em] font-black text-white-100/20 leading-none">QTY {p.quantity} | {p.size || 'Unique Specification'}</p>
                                   </div>
                               ))}
                          </div>

                          <div className="space-y-6 border-t border-gold-500/10 pt-10">
                              <div className="flex justify-between items-center">
                                   <span className="text-[9px] font-black uppercase tracking-[0.5em] text-white-100/30">Sub-Vault Total</span>
                                   <span className="text-[11px] font-black text-white-100/60 uppercase tabular-nums tracking-widest">₹{total.toLocaleString('en-IN')}</span>
                              </div>
                              <div className="flex justify-between items-center">
                                   <span className="text-[9px] font-black uppercase tracking-[0.5em] text-white-100/30">Insured Transport</span>
                                   <span className="text-[11px] font-black text-emerald-500 uppercase tracking-widest">COMPLIMENTARY</span>
                              </div>
                              <div className="h-[1px] bg-gold-500/20"></div>
                              <div className="flex justify-between items-center py-4">
                                   <span className="text-2xl font-serif gold-text tracking-tighter uppercase leading-none">FINAL LEDGER</span>
                                   <div className="flex items-center gap-2">
                                      <span className="text-gold-500 font-serif italic text-lg mb-1">₹</span>
                                      <span className="text-4xl font-black text-white-100 tracking-tighter tabular-nums">{total.toLocaleString('en-IN')}</span>
                                   </div>
                              </div>
                          </div>

                          <div className="pt-6 space-y-6">
                               <div className="flex items-center gap-6 p-6 bg-black-900 border border-gold-500/5 rounded-3xl group">
                                   <ShieldCheck className="w-6 h-6 text-gold-500 group-hover:scale-110 transition-transform" />
                                   <span className="text-[9px] uppercase tracking-[0.3em] font-black text-white-100/30 leading-relaxed">Secured with Synetic 256-bit encrypted protocol</span>
                               </div>
                               <div className="flex items-center gap-6 p-6 bg-black-900 border border-gold-500/5 rounded-3xl group">
                                   <Truck className="w-6 h-6 text-gold-500 group-hover:scale-110 transition-transform" />
                                   <span className="text-[9px] uppercase tracking-[0.3em] font-black text-white-100/30 leading-relaxed">Insured worldwide concierge delivery</span>
                               </div>
                          </div>
                     </div>
                </div>

            </div>
        </div>
    );
}
