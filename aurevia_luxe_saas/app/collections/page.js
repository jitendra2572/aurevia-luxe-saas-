"use client"
import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CollectionsPage() {
  const collections = [
    {
      title: 'The Luna Series',
      description: 'Inspired by the celestial bodies, featuring rare sapphires and white gold.',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2070&auto=format&fit=crop',
      link: '/products?category=jewelry&series=luna',
      span: 'md:col-span-2'
    },
    {
      title: 'Elysian Couture',
      description: 'Haute luxury wear crafted from the world\'s finest silks and velvets.',
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1983&auto=format&fit=crop',
      link: '/products?category=wear&series=elysian',
      span: 'md:col-span-1'
    },
    {
      title: 'Aurelian Legacy',
      description: 'Iconic gold-based jewelry that defines the heritage of Aurevia.',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop',
      link: '/products?category=jewelry&series=aurelian',
      span: 'md:col-span-1'
    },
    {
      title: 'The Private Reserve',
      description: 'One-of-a-kind masterpieces available only by private invitation.',
      image: 'https://images.unsplash.com/photo-1558236714-d117457F179c?q=80&w=2070&auto=format&fit=crop',
      link: '/bespoke',
      span: 'md:col-span-2'
    }
  ];

  return (
    <div className="bg-black-900 text-white-100 min-h-screen pt-32 px-6 pb-32">
       <div className="max-w-[1440px] mx-auto">
          <header className="text-center mb-24">
             <motion.p 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-gold-500 uppercase tracking-[0.8em] text-xs mb-8 font-semibold"
             >
                CURATION
             </motion.p>
             <h1 className="text-5xl md:text-8xl font-serif gold-text mb-12 uppercase italic">Major Collections</h1>
             <p className="text-white-100/50 uppercase tracking-[0.4em] text-[10px] leading-relaxed max-w-2xl mx-auto italic leading-8">
                The pillars of nuestra heritage. Each collection is a story of craft, time, and rarity.
             </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {collections.map((col, idx) => (
               <Link href={col.link} key={idx} className={`${col.span} relative group overflow-hidden block h-[450px]`}>
                  <Image 
                    src={col.image} 
                    alt={col.title} 
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-[4s] grayscale-[30%] group-hover:grayscale-0 opacity-70 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black-900 via-transparent to-transparent flex flex-col justify-end p-12">
                     <h3 className="text-3xl md:text-4xl font-serif mb-4 gold-text group-hover:translate-x-2 transition-transform">{col.title}</h3>
                     <p className="text-[10px] tracking-widest text-white-100/60 uppercase group-hover:text-white-100 transition-colors">{col.description}</p>
                     <div className="mt-8 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-12 h-[1px] bg-gold-500"></div>
                        <span className="text-gold-500 text-[8px] tracking-[0.5em] uppercase">Explore Series</span>
                     </div>
                  </div>
               </Link>
             ))}
          </div>

          <section className="py-32 border-t border-gold-500/10 mt-32 text-center h-[60vh] flex flex-col items-center justify-center">
             <h2 className="text-4xl md:text-6xl font-serif mb-12 italic">The Archive of Rarity</h2>
             <p className="text-white-100/40 uppercase tracking-[0.4em] text-[10px] mb-16 italic max-w-2xl">
                Only the most exceptional pieces make it into our permanent collection archives.
             </p>
             <Link href="/products" className="btn-gold px-12">Discover All Artworks</Link>
          </section>
       </div>
    </div>
  );
}
