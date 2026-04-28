"use client"
import { useState, useEffect, use } from 'react';
import Image from 'next/image';
import { ShoppingCart, Heart, ShieldCheck, Truck, RefreshCw, Star, ArrowLeft, IndianRupee, ExternalLink, Store, Landmark, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function ProductDetailPage({ params: paramsPromise }) {
    const params = use(paramsPromise);
    const router = useRouter();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedSize, setSelectedSize] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');
    const [adding, setAdding] = useState(false);
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`/api/products/${params.id}`);
                if (res.ok) {
                    const data = await res.json();
                    setProduct(data);
                    const sizesAttr = data.display_attributes?.find(a => a.label === 'Size');
                    if (sizesAttr) {
                        const firstSize = sizesAttr.value.split(',')[0].trim();
                        setSelectedSize(firstSize);
                    }
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [params.id]);

    const handleAddToCart = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            toast.error('Authentication Required', { description: 'Please login to acquire this piece.' });
            router.push('/login');
            return;
        }

        setAdding(true);
        try {
            const res = await fetch('/api/cart', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    product_id: product.id,
                    quantity: quantity,
                    size: selectedSize
                })
            });

            if (res.ok) {
                window.dispatchEvent(new Event('cart-change'));
                toast.success('Artifact Secured', { description: 'Masterpiece added to your vault successfully.' });
                router.push('/cart');
            } else {
                const d = await res.json();
                toast.error('Acquisition Failed', { description: d.error || 'System protocol error.' });
            }
        } catch (err) {
            toast.error('Sync Error');
        } finally {
            setAdding(false);
        }
    };

    if (loading) return <div className="h-screen w-full flex items-center justify-center bg-black-900 text-gold-500 text-2xl animate-pulse font-serif tracking-[0.5em] uppercase">Authenticating Excellence...</div>;
    if (!product) return (
        <div className="h-screen w-full flex flex-col items-center justify-center bg-black-900 space-y-8">
            <p className="text-gold-500 font-serif tracking-widest uppercase">Masterpiece Not Found</p>
            <Link href="/products" className="text-[10px] text-white-100/40 hover:text-gold-500 uppercase tracking-[0.3em] font-bold">Return to Gallery</Link>
        </div>
    );

    const brand = product.boutique_info?.name || 'Aurevia Luxe';
    const sizes = product.display_attributes?.find(a => a.label === 'Size')?.value?.split(',').map(s => s.trim()) || [];

    return (
        <div className="bg-black-900 min-h-screen pb-24 px-6 md:px-12 max-w-[1440px] mx-auto overflow-hidden">
            
            <nav className="flex items-center space-x-4 py-12">
                <Link href="/products" className="flex items-center space-x-4 text-white-100/40 hover:text-gold-500 transition-colors uppercase tracking-[0.3em] text-[10px] font-bold group">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-2 transition-transform" />
                    <span>Return to Collections</span>
                </Link>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24">
                
                {/* Visual Archive */}
                <div className="lg:col-span-12 xl:col-span-7 flex flex-col md:flex-row gap-8 lg:sticky lg:top-32 h-fit">
                    {product.images?.length > 1 && (
                        <div className="flex md:flex-col gap-4 order-2 md:order-1 overflow-x-auto no-scrollbar md:w-28">
                            {product.images.map((img, i) => (
                                <button 
                                    key={i} 
                                    onClick={() => setCurrentImage(i)}
                                    className={cn(
                                        "relative h-32 w-full flex-shrink-0 border transition-all duration-700 overflow-hidden rounded-xl",
                                        currentImage === i ? "border-gold-500 shadow-2xl shadow-gold-500/20" : "border-gold-500/5 hover:border-gold-500/30"
                                    )}
                                >
                                    <Image src={img} alt={`${product.name} Thumbnail ${i}`} fill className={cn("object-cover transition-opacity", currentImage === i ? 'opacity-100' : 'opacity-40 hover:opacity-100')} />
                                </button>
                            ))}
                        </div>
                    )}
                    <div className="relative h-[600px] md:h-[850px] flex-1 order-1 md:order-2 group overflow-hidden border border-gold-500/10 shadow-[0_0_100px_rgba(0,0,0,1)] rounded-[3rem]">
                        <AnimatePresence mode='wait'>
                            <motion.div
                                key={currentImage}
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                                className="absolute inset-0"
                            >
                                <Image 
                                    src={product.images?.[currentImage] || product.primary_image} 
                                    alt={product.name} 
                                    fill
                                    priority
                                    className="object-cover group-hover:scale-105 transition-transform duration-[8s]"
                                />
                            </motion.div>
                        </AnimatePresence>
                        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black-900 to-transparent pointer-events-none opacity-60"></div>
                    </div>
                </div>

                {/* Narrative & Acquisition */}
                <div className="lg:col-span-12 xl:col-span-5 flex flex-col space-y-16">
                    
                    <div className="space-y-10">
                        <div className="space-y-4">
                            <div className="flex items-center gap-6">
                                 <Link href={`/boutique/${product.seller_id}`} className="flex items-center gap-3 group/link">
                                    <span className="text-gold-500 uppercase tracking-[0.6em] text-[11px] font-black group-hover/link:underline underline-offset-8 decoration-gold-500/40 transition-all">{brand}</span>
                                    <div className={cn("w-2 h-2 rounded-full", product.boutique_info?.verified ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-gold-500/20')}></div>
                                 </Link>
                                 <div className="h-[1px] w-12 bg-gold-500/20"></div>
                                 <span className="text-white-100/30 uppercase tracking-[0.4em] text-[10px] font-bold italic">{product.category}</span>
                            </div>
                            <h1 className="text-6xl md:text-8xl leading-[0.9] tracking-tighter gold-text font-serif italic py-2 drop-shadow-2xl">{product.name}</h1>
                        </div>
                        
                        <div className="flex items-end gap-6 pt-4">
                            <p className="text-6xl font-black text-white-100 tracking-tighter flex items-center gap-3">
                               <span className="text-3xl text-gold-500 font-serif italic mb-1">₹</span>{parseFloat(product.price).toLocaleString('en-IN')}
                            </p>
                            {product.discount_price && (
                                <p className="text-3xl text-white-100/20 line-through font-serif italic mb-2">₹{parseFloat(product.discount_price).toLocaleString('en-IN')}</p>
                            )}
                        </div>

                        {/* Boutique Vetting Card */}
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="p-10 bg-white-100/[0.03] border border-gold-500/10 rounded-[2.5rem] backdrop-blur-2xl group/boutique relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-bl-[4rem] group-hover/boutique:scale-110 transition-transform duration-[4s]"></div>
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-6">
                                    <div className="h-16 w-16 rounded-2xl bg-black-900 border border-gold-500/10 overflow-hidden flex items-center justify-center p-2">
                                        {product.boutique_info?.logo ? <img src={product.boutique_info.logo} className="w-full h-full object-contain" /> : <Store className="text-gold-500/20" />}
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[11px] font-black text-white-100 uppercase tracking-widest leading-none">{brand}</p>
                                        <div className="flex items-center gap-2">
                                            <ShieldCheck size={12} className="text-emerald-500" />
                                            <span className="text-[9px] uppercase tracking-[0.2em] font-black text-emerald-500/60 uppercase">Authenticated Partner</span>
                                        </div>
                                    </div>
                                </div>
                                <Link href={`/boutique/${product.seller_id}`} className="h-12 w-12 bg-gold-500/5 hover:bg-gold-500 hover:text-black border border-gold-500/10 rounded-full flex items-center justify-center transition-all">
                                    <ChevronRight size={20} />
                                </Link>
                            </div>
                            <p className="text-[10px] text-white-100/30 leading-relaxed uppercase tracking-widest font-bold italic">
                                This masterpiece is presented exclusively by {brand}. Artifacts from this boutique bypass standard vetting queues due to their legacy trust status.
                            </p>
                        </motion.div>
                    </div>

                    <div className="space-y-16">
                        {sizes.length > 0 && (
                            <div>
                               <p className="text-[10px] uppercase tracking-[0.5em] font-black text-white-100/20 mb-10 flex items-center gap-6">
                                  Define Your Proportion <div className="h-[1px] flex-1 bg-gold-500/5"></div>
                               </p>
                               <div className="flex flex-wrap gap-4 md:gap-6">
                                   {sizes.map((s) => (
                                       <button 
                                        key={s} 
                                        onClick={() => setSelectedSize(s)}
                                        className={cn(
                                            "min-w-24 px-8 py-6 border text-[11px] uppercase font-black tracking-[0.4em] transition-all duration-700 rounded-2xl relative overflow-hidden group",
                                            selectedSize === s 
                                                ? 'bg-gold-500 text-black border-gold-500 shadow-2xl shadow-gold-500/30' 
                                                : 'border-white-100/5 text-white-100/30 hover:border-gold-500/40 hover:text-white-100'
                                        )}
                                       >
                                           <span className="relative z-10">{s}</span>
                                           {selectedSize !== s && <div className="absolute inset-0 bg-gold-500/5 translate-y-full group-hover:translate-y-0 transition-transform"></div>}
                                       </button>
                                   ))}
                               </div>
                            </div>
                        )}

                        <div className="flex flex-col space-y-8">
                            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-6">
                                <div className="flex items-center justify-between border border-gold-500/10 bg-white-100/[0.02] rounded-3xl overflow-hidden h-24 shadow-inner px-4 md:w-48">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-12 h-12 flex items-center justify-center text-gold-500 hover:bg-gold-500/10 text-2xl font-bold transition-all rounded-xl">-</button>
                                    <span className="text-lg font-black tracking-widest text-white-100 tabular-nums">{quantity}</span>
                                    <button onClick={() => setQuantity(quantity + 1)} className="w-12 h-12 flex items-center justify-center text-gold-500 hover:bg-gold-500/10 text-2xl font-bold transition-all rounded-xl">+</button>
                                </div>
                                <button 
                                    onClick={handleAddToCart}
                                    disabled={adding}
                                    className="flex-1 btn-gold h-24 text-[12px] font-black uppercase tracking-[0.5em] flex items-center justify-center gap-6 disabled:opacity-50 group hover:shadow-gold-500/30"
                                >
                                    <ShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform" />
                                    <span>{adding ? 'Securing Acquisition...' : 'Acquire Artifact'}</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Operational Protocols */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-12 border-y border-gold-500/10 uppercase tracking-[0.4em] text-[9px] font-black">
                         <div className="flex flex-col items-center gap-5 text-center md:items-start md:text-left group cursor-default">
                            <div className="h-10 w-10 bg-gold-500/5 rounded-xl flex items-center justify-center group-hover:bg-gold-500/10 transition-colors"><Truck className="w-4 h-4 text-gold-500" /></div>
                            <span className="text-white-100/40 group-hover:text-gold-500 transition-colors">Global Insured Handover</span>
                         </div>
                         <div className="flex flex-col items-center gap-5 text-center md:items-start md:text-left group cursor-default">
                            <div className="h-10 w-10 bg-gold-500/5 rounded-xl flex items-center justify-center group-hover:bg-gold-500/10 transition-colors"><Landmark className="w-4 h-4 text-gold-500" /></div>
                            <span className="text-white-100/40 group-hover:text-gold-500 transition-colors">Originality Certificate</span>
                         </div>
                         <div className="flex flex-col items-center gap-5 text-center md:items-start md:text-left group cursor-default">
                            <div className="h-10 w-10 bg-gold-500/5 rounded-xl flex items-center justify-center group-hover:bg-gold-500/10 transition-colors"><RefreshCw className="w-4 h-4 text-gold-500" /></div>
                            <span className="text-white-100/40 group-hover:text-gold-500 transition-colors">7-Day Return Escrow</span>
                         </div>
                    </div>

                    <div className="space-y-12">
                        <div className="flex space-x-12 border-b border-gold-500/5 pb-8 text-[11px] uppercase tracking-[0.5em] font-black italic">
                            {['description', 'details', 'reviews'].map((t) => (
                                <button key={t} onClick={() => setActiveTab(t)} className={cn("transition-all relative py-2", activeTab === t ? 'text-gold-500' : 'text-white-100/20')}>
                                    {t === 'description' ? 'Currator Notes' : t === 'details' ? 'Artifact Data' : `Kind Words (${product.reviews?.length || 0})`}
                                    {activeTab === t && <motion.div layoutId="detail-underline" className="absolute -bottom-8 left-0 right-0 h-[2px] bg-gold-500 shadow-[0_0_10px_rgba(212,175,55,1)]" />}
                                </button>
                            ))}
                        </div>

                        <div className="min-h-[300px] py-4">
                            {activeTab === 'description' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
                                    <p className="text-white-100/60 leading-relaxed tracking-[0.1em] text-[12px] uppercase font-bold italic font-serif">
                                        {product.description}
                                    </p>
                                    <div className="p-10 bg-gold-500/[0.03] border-l-4 border-gold-500/30 rounded-3xl relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-4"><ShieldCheck className="text-gold-500/10" size={40} /></div>
                                        <p className="text-[10px] uppercase tracking-[0.4em] text-gold-500 font-black mb-6 italic">Provenance & Trust</p>
                                        <p className="text-[11px] text-white-100/40 leading-8 uppercase font-bold tracking-[0.2em] italic">Every acquisition is hand-inspected by the Aurevia Board of Curators. Delivered in our signature velvet-lined lacquer archive including a digitally-verified certificate of ownership.</p>
                                    </div>
                                </motion.div>
                            )}
                            {activeTab === 'details' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                     {product.display_attributes?.map((attr, i) => (
                                         <div key={i} className="flex flex-col border-b border-gold-500/5 py-8 group/attr">
                                             <span className="text-[9px] uppercase tracking-[0.5em] text-white-100/20 mb-3 font-black group-hover/attr:text-gold-500/40 transition-colors">{attr.label}</span>
                                             <span className="text-sm uppercase tracking-[0.3em] font-black text-white-100 leading-none">{attr.value}</span>
                                         </div>
                                     ))}
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
