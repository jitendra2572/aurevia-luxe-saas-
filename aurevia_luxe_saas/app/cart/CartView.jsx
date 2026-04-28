"use client"
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Trash2, ShieldCheck, ArrowRight, Minus, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CartView() {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchCart = async () => {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
        if (!token) {
            window.location.href = '/login';
            return;
        }

        try {
            const res = await fetch('/api/cart', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.status === 401) {
                localStorage.removeItem('token');
                window.location.href = '/login';
                return;
            }
            if (res.ok) {
                const data = await res.json();
                setCartItems(data);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const updateQuantity = async (id, newQty) => {
        if (newQty < 1) return removeItem(id);
        const token = localStorage.getItem('token');
        
        // Optimistic update
        setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: newQty } : item));

        try {
            await fetch('/api/cart', {
                method: 'PATCH',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ id, quantity: newQty })
            });
            window.dispatchEvent(new Event('cart-change'));
        } catch (err) {
            fetchCart();
        }
    };

    const removeItem = async (id) => {
        const token = localStorage.getItem('token');
        // Optimistic update
        setCartItems(prev => prev.filter(item => item.id !== id));
        
        try {
            await fetch('/api/cart', {
                method: 'DELETE',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ id })
            });
            window.dispatchEvent(new Event('cart-change'));
        } catch (err) {
            fetchCart();
        }
    };

    const subtotal = cartItems.reduce((acc, item) => acc + (Number(item.price) * item.quantity), 0);
    const shipping = 0;
    const total = subtotal + shipping;

    if (loading) return <div className="h-screen flex items-center justify-center text-gold-500 uppercase tracking-widest font-serif animate-pulse bg-black-900">Synchronizing Vault...</div>;

    if (cartItems.length === 0) {
        return (
            <div className="h-screen flex flex-col items-center justify-center space-y-8 bg-black-900 px-6">
                <ShoppingBag className="w-16 h-16 text-gold-500/20" />
                <h2 className="text-3xl font-serif gold-text uppercase tracking-widest">Your Vault is Empty</h2>
                <Link href="/products" className="btn-gold px-12 py-5">Explore Pieces</Link>
            </div>
        );
    }

    return (
        <div className="bg-black-900 min-h-screen pt-24 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
            
            <header className="mb-20">
                 <h1 className="text-4xl md:text-6xl gold-text mb-4">Your Selection</h1>
                 <p className="text-[10px] uppercase tracking-[0.4em] font-light text-white-100/40">Review your chosen treasures before final acquisition.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
                
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-12">
                     <div className="hidden md:grid grid-cols-6 border-b border-gold-500/10 pb-6 text-[8px] uppercase tracking-[0.4em] font-bold text-white-100/40">
                         <div className="col-span-3">Artifact</div>
                         <div className="text-center">Quantity</div>
                         <div className="text-right">Price</div>
                         <div className="text-right">Total</div>
                     </div>

                     {cartItems.map((item) => (
                         <motion.div 
                            layout 
                            key={item.id} 
                            className="grid grid-cols-1 md:grid-cols-6 gap-8 items-center border-b border-gold-500/5 pb-12 group"
                         >
                             <div className="col-span-3 flex items-center space-x-8">
                                 <div className="relative h-40 w-32 bg-black-800 border border-gold-500/10 overflow-hidden">
                                     <Image 
                                        src={(item.image_url && item.image_url.trim() !== "") ? item.image_url : 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=200'} 
                                        alt={item.name} 
                                        fill 
                                        className="object-cover group-hover:scale-110 transition-transform duration-1000" 
                                     />
                                 </div>
                                 <div className="flex flex-col space-y-2">
                                     <span className="text-gold-500 text-[8px] uppercase tracking-[0.3em] font-bold">ARTIFACT {item.product_id}</span>
                                     <h3 className="text-white-100 font-serif text-xl tracking-tight uppercase">{item.name}</h3>
                                     <span className="text-white-100/40 text-[10px] uppercase tracking-widest">{item.variant_name}: {item.variant_value}</span>
                                     <button onClick={() => removeItem(item.id)} className="flex items-center space-x-2 text-white-100/20 hover:text-red-500 transition-colors mt-2">
                                         <Trash2 className="w-3 h-3" />
                                         <span className="text-[8px] uppercase tracking-widest">Remove</span>
                                     </button>
                                 </div>
                             </div>

                             <div className="flex items-center justify-center space-x-6 border border-gold-500/10 bg-black-800 py-3 px-4 md:col-span-1">
                                 <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-gold-500"><Minus className="w-3 h-3" /></button>
                                 <span className="text-[10px] font-bold w-4 text-center">{item.quantity}</span>
                                 <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-gold-500"><Plus className="w-3 h-3" /></button>
                             </div>

                             <div className="text-right hidden md:block text-[10px] font-bold tracking-widest text-white-100/60">₹{Number(item.price).toLocaleString('en-IN')}</div>
                             <div className="text-right text-[12px] font-bold tracking-widest text-gold-500">₹{(Number(item.price) * item.quantity).toLocaleString('en-IN')}</div>
                         </motion.div>
                     ))}
                </div>

                {/* Summary */}
                <div className="lg:col-span-1">
                     <div className="bg-black-800 border border-gold-500/10 p-10 space-y-10 sticky top-32 shadow-2xl">
                          <h3 className="text-xl font-serif gold-text uppercase tracking-widest border-b border-gold-500/10 pb-6">Summary</h3>
                          
                          <div className="space-y-6">
                               <div className="flex justify-between text-[10px] uppercase tracking-widest text-white-100/40 font-bold">
                                    <span>Subtotal</span>
                                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                               </div>
                               <div className="flex justify-between text-[10px] uppercase tracking-widest text-white-100/40 font-bold">
                                    <span>Concierge Logistics</span>
                                    <span className="text-gold-500">COMPLIMENTARY</span>
                               </div>
                               <div className="h-[1px] w-full bg-gold-500/10"></div>
                               <div className="flex justify-between text-lg uppercase tracking-widest font-serif">
                                    <span>Total</span>
                                    <span className="gold-text">₹{total.toLocaleString('en-IN')}</span>
                               </div>
                          </div>

                          <div className="pt-4 flex flex-col space-y-6">
                               <Link href="/checkout" className="btn-gold py-5 flex items-center justify-center space-x-4 shadow-[0_10px_40px_-10px_rgba(212,175,55,0.3)]">
                                    <span>PROCEED TO CHECKOUT</span>
                                    <ArrowRight className="w-4 h-4" />
                               </Link>
                               <div className="flex items-center justify-center space-x-4 p-4 border border-gold-500/5 bg-black-900">
                                   <ShieldCheck className="w-4 h-4 text-gold-500" />
                                   <span className="text-[8px] uppercase tracking-widest text-white-100/40">Secure Encrypted Acquisition</span>
                               </div>
                          </div>

                          {/* Upsell/Gift */}
                          <div className="pt-10 border-t border-gold-500/5">
                               <p className="text-[8px] uppercase tracking-[0.2em] font-bold text-gold-500 mb-4 text-center">Luxury Gifting</p>
                               <p className="text-[8px] uppercase tracking-[0.2em] font-light text-white-100/40 text-center leading-relaxed">Every Aurevia creation arrives in our signature velvet box with a certificate of authenticity.</p>
                          </div>
                     </div>
                </div>

            </div>
        </div>
    );
}
