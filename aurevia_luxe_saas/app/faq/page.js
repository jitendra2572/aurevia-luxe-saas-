"use client"
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Placeholder, Plus, Minus, Loader2, MessageSquare } from 'lucide-react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/faq')
      .then(res => res.json())
      .then(data => {
        // Group by category if needed, or just list
        setFaqs(data);
        setLoading(false);
      })
      .catch(err => setLoading(false));
  }, []);

  // Grouping logic for clean UI display
  const categories = [...new Set(faqs.map(f => f.category))];

  return (
    <div className="bg-black-900 text-white-100 min-h-screen pt-32 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-24">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold-500 uppercase tracking-[0.5em] text-[10px] sm:text-xs mb-6 font-semibold"
          >
            ASSISTANCE
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-serif gold-text mb-8 italic"
          >
            Curated Wisdom
          </motion.h1>
          <p className="text-white-100/30 uppercase tracking-[0.2em] text-[10px] leading-relaxed max-w-xl mx-auto font-light">
            Everything you need to know about our craftsmanship, orders, and the Aurevia experience.
          </p>
        </header>

        <div className="space-y-24 mb-32">
          {loading ? (
              <div className="flex flex-col items-center justify-center gap-6 h-64 opacity-40">
                  <Loader2 className="h-10 w-10 animate-spin text-gold-500" />
                  <p className="text-[10px] uppercase tracking-[0.5em]">Synchronizing Knowledge...</p>
              </div>
          ) : categories.length === 0 ? (
              <div className="text-center opacity-20 py-20 uppercase tracking-widest text-xs">No entries found in the archives</div>
          ) : categories.map((cat, sIdx) => (
            <div key={sIdx}>
               <h2 className="text-sm tracking-[0.3em] text-gold-500 mb-10 border-b border-gold-500/10 pb-4 font-black uppercase italic">{cat}</h2>
               <div className="space-y-4">
                  {faqs.filter(f => f.category === cat).map((faq, fIdx) => {
                    const idx = `${sIdx}-${fIdx}`;
                    const isOpen = openIndex === idx;
                    return (
                      <div key={fIdx} className="border-b border-white-100/5 pb-4">
                        <button 
                          onClick={() => setOpenIndex(isOpen ? null : idx)}
                          className="w-full flex justify-between items-center text-left py-6 group"
                        >
                          <span className={`text-xl md:text-2xl font-serif tracking-tight transition-all duration-500 ${isOpen ? 'text-gold-500 pl-4' : 'text-white-100/80 hover:text-white-100'}`}>
                            {faq.question}
                          </span>
                          <span className="ml-4 flex-shrink-0 text-gold-500 transition-transform duration-500">
                             {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4 opacity-30 group-hover:opacity-100" />}
                          </span>
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="text-white-100/40 leading-relaxed font-light py-6 text-sm md:text-md uppercase tracking-[0.1em] leading-8 italic border-l border-gold-500/10 pl-8 ml-2">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
               </div>
            </div>
          ))}
        </div>

        <section className="text-center py-24 mb-32 border-t border-gold-500/5">
           <div className="inline-block p-10 bg-white-100/[0.02] rounded-[100px] border border-white-100/5">
                <h3 className="text-xl md:text-3xl font-serif italic mb-6">Persistent questions?</h3>
                <p className="text-[10px] uppercase tracking-[0.3em] text-white-100/30 mb-10 italic">Our concierge is available 24/7 for your exclusive requests.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <button className="btn-gold px-12 py-4">ENQUIRE CONCIERGE</button>
                    <button className="text-[10px] uppercase tracking-widest text-white-100/40 hover:text-gold-500 transition-colors border-b border-transparent hover:border-gold-500 pb-1">Call Support</button>
                </div>
           </div>
        </section>
      </div>
    </div>
  );
}
