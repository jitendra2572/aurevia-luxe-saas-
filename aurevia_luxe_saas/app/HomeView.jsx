"use client"
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import { ChevronRight, ChevronLeft, ShieldCheck, Truck, Sparkles, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const HeroImage = ({ slide }) => {
  const [src, setSrc] = useState(slide.image_url);
  
  return (
    <Image 
      src={src} 
      alt={slide.title || 'Aurevia Luxe'} 
      priority
      loading="eager"
      fill
      sizes="100vw"
      className="object-cover transition-transform duration-[30s] scale-110 group-hover:scale-100"
      onError={() => setSrc('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070')}
    />
  );
};

export default function HomeView() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const heroSlides = [
    {
       id: 0,
       image_url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop",
       title: "The Zenith of <br /> Haute Couture",
       subtitle: "Spring / Summer 2026 Collection",
       button_text: "EXPLORE THE ARCHIVE",
       button_link: "/products?category=Couture"
    },
    {
       id: 1,
       image_url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop",
       title: "Heirlooms for <br /> the Next Century",
       subtitle: "Bespoke Jewelry & Rare Minerals",
       button_text: "VIEW FINE JEWELRY",
       button_link: "/products?category=Jewelry"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const fetchFeatured = async () => {
        try {
            const res = await fetch('/api/products?featured=true');
            if (res.ok) {
                const data = await res.json();
                setFeaturedProducts(data.slice(0, 3));
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    fetchFeatured();

    const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col bg-black-900 overflow-hidden">
      
      {/* Cinematic Hero Portal */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden group">
        <AnimatePresence mode='wait'>
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black-900 z-10"></div>
            <HeroImage slide={heroSlides[currentSlide]} />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-20 text-center px-6 max-w-7xl mx-auto space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-6"
          >
             <div className="h-[1px] w-12 bg-gold-500/40"></div>
             <p className="text-gold-500 uppercase tracking-[0.8em] text-[10px] font-black italic">
                {heroSlides[currentSlide].subtitle}
             </p>
             <div className="h-[1px] w-12 bg-gold-500/40"></div>
          </motion.div>

          <motion.h1 
            key={`title-${currentSlide}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl md:text-[10rem] font-serif tracking-tighter mb-10 gold-text uppercase italic leading-[0.8] drop-shadow-2xl"
          >
            {heroSlides[currentSlide].title.split('<br />').map((line, i) => (
              <span key={i} className="block">{line}</span>
            ))}
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8"
          >
            <Link href={heroSlides[currentSlide].button_link} className="btn-gold h-20 px-16 group flex items-center justify-center gap-6 shadow-2xl shadow-gold-500/20">
               <span className="text-[11px] font-black uppercase tracking-[0.4em]">{heroSlides[currentSlide].button_text}</span>
               <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Dynamic Navigation Progress */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-30 flex items-center gap-8">
            {heroSlides.map((_, i) => (
                <button 
                    key={i} 
                    onClick={() => setCurrentSlide(i)}
                    className="group relative py-4"
                >
                    <div className={cn(
                        "h-[2px] transition-all duration-700",
                        i === currentSlide ? 'w-24 bg-gold-500' : 'w-12 bg-gold-500/20 group-hover:bg-gold-500/40'
                    )}></div>
                    <span className={cn(
                        "absolute -top-4 left-0 text-[8px] font-black uppercase tracking-widest transition-all",
                        i === currentSlide ? 'text-gold-500 opacity-100' : 'text-white-100/20 opacity-0 group-hover:opacity-100'
                    )}>0{i + 1}</span>
                </button>
            ))}
        </div>

        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ repeat: Infinity, duration: 3, repeatType: 'reverse' }}
            className="absolute bottom-10 right-12 hidden lg:flex flex-col items-center space-y-4"
          >
            <span className="text-[8px] tracking-[0.6em] uppercase font-black vertical-text rotate-180">SCROLL TO EXPLORE</span>
            <div className="w-[1px] h-20 bg-gradient-to-b from-gold-500 to-transparent"></div>
        </motion.div>
      </section>

      {/* Featured Masterpieces */}
      <section className="py-40 px-6 md:px-12 max-w-[1440px] mx-auto w-full space-y-32">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="max-w-3xl space-y-8">
              <div className="flex items-center gap-4 text-gold-500/40">
                  <Sparkles size={20} />
                  <span className="text-[10px] font-black uppercase tracking-[0.4em]">Curated Board Selection</span>
              </div>
              <h2 className="text-5xl md:text-8xl font-serif italic uppercase gold-text leading-tight tracking-tighter">Boutique <br /> Highlights</h2>
              <p className="text-white-100/40 uppercase tracking-[0.3em] text-[11px] leading-relaxed font-bold max-w-xl italic">
                A definitive selection of our most exquisite artifacts, hand-vetted by the board and crafted in private ateliers.
              </p>
          </div>
          <Link href="/products" className="h-16 px-10 border border-gold-500/10 hover:border-gold-500 transition-all flex items-center justify-center text-gold-500 text-[10px] tracking-[0.5em] font-black uppercase shadow-xl hover:shadow-gold-500/10">View Entire Archive</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
           {loading ? (
               [1,2,3].map(i => <div key={i} className="h-[600px] bg-white-100/5 animate-pulse rounded-[3rem]"></div>)
           ) : (
               featuredProducts.map((product, idx) => (
                <motion.div 
                 key={product.id || idx}
                 initial={{ opacity: 0, y: 50 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ delay: idx * 0.2, duration: 1 }}
                >
                   <ProductCard product={product} />
                </motion.div>
               ))
           )}
        </div>
      </section>

      {/* Philosophy Portal */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden border-y border-gold-500/10">
        <Image 
          src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=1974" 
          alt="Bespoke Atelier" 
          fill
          sizes="100vw"
          className="object-cover grayscale opacity-10 scale-110 hover:scale-100 transition-transform duration-[10s]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black-900 via-transparent to-black-900 pointer-events-none"></div>
        <div className="max-w-5xl text-center px-12 relative z-10 space-y-16">
           <h2 className="text-5xl md:text-[5rem] gold-text font-serif italic tracking-tighter leading-none opacity-80">"Luxury is not an asset, <br className="hidden md:block" /> but a promise of eternity."</h2>
           <div className="flex flex-col items-center gap-8">
               <div className="h-[1px] w-40 bg-gold-500/20"></div>
               <Link href="/about" className="text-[12px] uppercase tracking-[0.6em] font-black text-white-100/40 hover:text-gold-500 transition-colors border-b border-transparent hover:border-gold-500 pb-2 italic">Read Our Century-Old Legacy</Link>
           </div>
        </div>
      </section>

      {/* Categorical Arches */}
      <section className="grid grid-cols-1 md:grid-cols-2 h-screen">
        <Link href="/products?category=Jewelry" className="relative group overflow-hidden border-r border-gold-500/10">
           <Image 
              src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070" 
              alt="Fine Jewelry" 
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-[3s] opacity-40 group-hover:opacity-70 group-hover:scale-105"
           />
           <div className="absolute inset-0 flex flex-col items-center justify-center space-y-8 bg-black/60 group-hover:bg-black/20 transition-all duration-700">
              <div className="flex flex-col items-center gap-3">
                  <span className="text-gold-500 tracking-[1em] text-[10px] font-black opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-700">HAND-CRAFTED</span>
                  <h2 className="text-6xl md:text-9xl font-serif tracking-widest gold-text italic uppercase">Jewelry</h2>
              </div>
              <div className="h-16 w-16 rounded-full border border-gold-500/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-1000 group-hover:rotate-45">
                   <ArrowRight className="w-6 h-6 text-gold-500 -rotate-45" />
              </div>
           </div>
        </Link>
        <Link href="/products?category=Couture" className="relative group overflow-hidden">
           <Image 
              src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1983" 
              alt="Haute Couture" 
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-[3s] opacity-40 group-hover:opacity-70 group-hover:scale-105"
           />
           <div className="absolute inset-0 flex flex-col items-center justify-center space-y-8 bg-black/60 group-hover:bg-black/20 transition-all duration-700">
              <div className="flex flex-col items-center gap-3">
                  <span className="text-gold-500 tracking-[1em] text-[10px] font-black opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-700">HAUTE LUXURY</span>
                  <h2 className="text-6xl md:text-9xl font-serif tracking-widest gold-text italic uppercase">Couture</h2>
              </div>
              <div className="h-16 w-16 rounded-full border border-gold-500/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-1000 group-hover:rotate-45">
                   <ArrowRight className="w-6 h-6 text-gold-500 -rotate-45" />
              </div>
           </div>
        </Link>
      </section>

      {/* Logistics & Security Confidence */}
      <section className="py-32 bg-black-800/20 border-b border-gold-500/10">
         <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-20">
             {[
                 { icon: ShieldCheck, title: 'Bespoke Vetting', desc: 'Every brand is hand-selected by the Aurevia board for quality.' },
                 { icon: Truck, title: 'Insured Logistics', desc: 'Global concierge delivery with real-time third-party tracking.' },
                 { icon: Sparkles, title: 'Curated Rarity', desc: 'Limited edition artifacts crafted in private global ateliers.' }
             ].map((feature, i) => (
                 <div key={i} className="flex flex-col items-center md:items-start text-center md:text-left gap-6 group">
                     <div className="h-16 w-16 bg-gold-500/10 border border-gold-500/20 rounded-2xl flex items-center justify-center text-gold-500 group-hover:bg-gold-500 group-hover:text-black transition-all duration-500">
                         <feature.icon size={28} />
                     </div>
                     <h4 className="text-[12px] font-black uppercase tracking-[0.4em] gold-text">{feature.title}</h4>
                     <p className="text-[10px] text-white-100/30 uppercase tracking-[0.3em] font-bold leading-relaxed max-w-xs">{feature.desc}</p>
                 </div>
             ))}
         </div>
      </section>

    </div>
  );
}
