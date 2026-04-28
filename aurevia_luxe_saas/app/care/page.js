"use client"
import { motion } from 'framer-motion';
import { Sparkle, ShieldOff, Sun, Wind } from 'lucide-react';

export default function CarePage() {
  const careAdvice = [
    {
      title: 'Fine Jewelry',
      advice: [
        { icon: <ShieldOff className="w-5 h-5" />, text: 'Avoid exposure to perfumes, hairsprays, and cleaning chemicals.' },
        { icon: <Sparkle className="w-5 h-5" />, text: 'Use a soft, lint-free cloth to clean gemstones after each use.' },
        { icon: <Sun className="w-5 h-5" />, text: 'Store in a dedicated, fabric-lined jewelry box away from direct sunlight.' }
      ]
    },
    {
      title: 'Luxury Wear',
      advice: [
        { icon: <Wind className="w-5 h-5" />, text: 'Professional dry cleaning only for all silk and velvet garments.' },
        { icon: <Sun className="w-5 h-5" />, text: 'Avoid prolonged exposure to direct UV rays to prevent fabric fading.' },
        { icon: <ShieldOff className="w-5 h-5" />, text: 'Always store garments on padded hangers in a breathable garment bag.' }
      ]
    }
  ];

  return (
    <div className="bg-black-900 text-white-100 min-h-screen pt-32 px-6 pb-32">
       <div className="max-w-5xl mx-auto">
          <header className="text-center mb-24">
             <motion.p 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-gold-500 uppercase tracking-[0.5em] text-[10px] mb-6 font-semibold"
             >
                PRESERVATION
             </motion.p>
             <h1 className="text-4xl md:text-6xl font-serif gold-text mb-8">Artifact Longevity</h1>
             <p className="text-white-100/40 uppercase tracking-[0.2em] text-[10px] max-w-xl mx-auto italic leading-7">
                Your Aurevia pieces are designed to last lifetimes. Proper care ensures they remain as radiant as the day they were crafted.
             </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
             {careAdvice.map((section, idx) => (
               <motion.div 
                 key={idx}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="p-12 border border-gold-500/10 bg-black-800/20 backdrop-blur-sm"
               >
                  <h2 className="text-2xl font-serif mb-12 text-gold-500 uppercase tracking-widest italic">{section.title}</h2>
                  <div className="space-y-10">
                     {section.advice.map((item, iIdx) => (
                       <div key={iIdx} className="flex items-start gap-6 group">
                          <div className="bg-gold-500/10 p-3 rounded-full text-gold-500 group-hover:bg-gold-500 group-hover:text-black-900 transition-all">
                             {item.icon}
                          </div>
                          <p className="text-[10px] tracking-widest leading-7 uppercase text-white-100/60 transition-colors group-hover:text-white-100">{item.text}</p>
                       </div>
                     ))}
                  </div>
               </motion.div>
             ))}
          </div>

          <section className="text-center py-24 border-t border-gold-500/10">
             <h3 className="text-xl md:text-3xl font-serif mb-8 italic uppercase tracking-widest leading-7">Professional Restoration</h3>
             <p className="text-[10px] uppercase tracking-widest text-white-100/40 mb-12 italic leading-6 max-w-2xl mx-auto uppercase">
                Aurevia offers an exclusive bi-annual restoration service for all jewelry and garments. Contact our concierge to arrange a professional maintenance session for your collection.
             </p>
             <button className="btn-gold">ENQUIRE FOR RESTORATION</button>
          </section>
       </div>
    </div>
  );
}
