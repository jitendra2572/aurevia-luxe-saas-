"use client"
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Globe, RefreshCw } from 'lucide-react';

export default function ShippingPage() {
  const policies = [
    {
      title: 'Free Worldwide Shipping',
      description: 'At Aurevia, we believe that true luxury should be effortless. We offer complimentary, fully insured shipping for all domestic and international orders.',
      icon: <Globe className="w-8 h-8 text-gold-500" />
    },
    {
      title: 'Discreet Packaging',
      description: 'Your masterpieces arrive in secure, unmarked outer packaging to ensure total privacy and safety before they reach your hands.',
      icon: <ShieldCheck className="w-8 h-8 text-gold-500" />
    },
    {
      title: 'Timely Logistics',
      description: 'Standard domestic delivery takes 2-4 days, while international orders are fulfilled within 5-8 business days via our premium couriers.',
      icon: <Truck className="w-8 h-8 text-gold-500" />
    },
    {
      title: 'Returns & Exchanges',
      description: 'We offer a 14-day return window for unworn items in their original condition. Bespoke and personalized items are strictly non-returnable.',
      icon: <RefreshCw className="w-8 h-8 text-gold-500" />
    }
  ];

  return (
    <div className="bg-black-900 text-white-100 min-h-screen pt-32 px-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-24 flex flex-col md:flex-row items-center gap-12">
           <div className="flex-1">
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-gold-500 uppercase tracking-[0.5em] text-[10px] sm:text-xs mb-6 font-semibold"
              >
                LOGISTICS
              </motion.p>
              <h1 className="text-4xl md:text-7xl font-serif gold-text mb-8">Seamless Delivery</h1>
              <p className="text-white-100/50 uppercase tracking-[0.2em] text-[10px] leading-relaxed max-w-xl">
                 Ensuring your artifacts reach you with the same precision and care that went into their creation.
              </p>
           </div>
           <div className="flex-1 relative h-[300px] w-full max-w-[500px] group overflow-hidden border border-gold-500/10">
              <Image 
                src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaad5b?q=80&w=1974&auto=format&fit=crop" 
                alt="Luxury Packaging" 
                fill 
                className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
              />
           </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
           {policies.map((policy, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.1 }}
               className="p-12 border border-gold-500/10 hover:border-gold-500/30 transition-all bg-black-800/40 backdrop-blur-sm group"
             >
                <div className="mb-8 p-4 rounded-full border border-gold-500/20 inline-block group-hover:bg-gold-500/5 transition-colors">
                   {policy.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-serif mb-6 group-hover:text-gold-500 transition-colors uppercase tracking-[0.1em]">{policy.title}</h3>
                <p className="text-white-100/60 leading-relaxed font-light uppercase tracking-widest text-[10px] leading-6">{policy.description}</p>
             </motion.div>
           ))}
        </section>

        <section className="py-24 border-t border-gold-500/10 text-center flex flex-col items-center">
           <h2 className="text-3xl md:text-5xl font-serif mb-10 italic">Global Logistics, Personal Care</h2>
           <p className="text-white-100/40 uppercase tracking-[0.4em] text-[8px] leading-8 mb-16 italic max-w-2x1 leading-7">
              Aurevia operates from specialized hubs in Paris, Hong Kong, and New York, ensuring minimal transit times while maintaining maximum security.
           </p>
           <Image 
              src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1974&auto=format&fit=crop" 
              alt="World Map" 
              width={600}
              height={300}
              className="opacity-20 mt-12 mb-16 grayscale"
           />
           <button className="btn-gold">Track Order Status</button>
        </section>
      </div>
    </div>
  );
}
