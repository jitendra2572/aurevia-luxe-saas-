"use client"
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function AboutPage() {
  const [milestones, setMilestones] = useState([
    { year: '1924', title: 'The Founding', description: 'Master jeweler Aurelius Vance opens the first boutique in Florence, Italy.' },
    { year: '1958', title: 'Royal Recognition', description: 'Commissioned to create the coronation tiara for the House of Valois.' },
    { year: '1982', title: 'Global Expansion', description: 'First flagship store opens on Avenue Montaigne, Paris.' },
    { year: '2010', title: 'Modern Legacy', description: 'Integrating rare sustainable minerals into our signature collections.' },
    { year: '2024', title: 'A Century of Excellence', description: 'Celebrating 100 years of defining luxury and timeless elegance.' },
  ]);

  useEffect(() => {
    fetch('/api/milestones')
      .then(res => res.json())
      .then(data => {
        if (data.length > 0) setMilestones(data);
      })
      .catch(err => console.error("Milestones Fetch Error:", err));
  }, []);

  return (
    <div className="bg-black-900 text-white-100 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <Image 
          src="https://images.unsplash.com/photo-1573408339379-b94c24a5059e?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Workshop" 
          fill
          priority
          className="object-cover grayscale"
        />
        <div className="relative z-20 text-center px-6">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold-500 uppercase tracking-[0.5em] text-[10px] sm:text-xs mb-6 font-semibold"
          >
            OUR LEGACY
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-7xl font-serif tracking-[0.1em] gold-text uppercase italic"
          >
            Crafting Eternity <br /> Since 1924
          </motion.h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-32 px-6 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl mb-12 font-serif italic text-gold-500/80">The Aurevia Promise</h2>
          <p className="text-lg md:text-2xl font-light leading-relaxed text-white-100/70 mb-12 italic uppercase tracking-widest">
            At Aurevia Luxe, we don't just create jewelry and garments; we craft artifacts of history. 
            Each piece is a testament to the pursuit of perfection, born from the hands of masters 
            who have dedicated their lives to the art of luxury.
          </p>
          <div className="w-16 h-px bg-gold-500 mx-auto opacity-30"></div>
        </motion.div>
      </section>

      {/* Philosophy Grid */}
      <section className="py-24 bg-black-800">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="flex flex-col items-center text-center space-y-6">
            <span className="text-gold-500 text-4xl font-serif">I</span>
            <h3 className="text-xl tracking-widest uppercase font-bold">Uncompromising Quality</h3>
            <p className="text-xs tracking-[0.2em] leading-6 text-white-100/50 uppercase">
              Only the rarest gems and the finest silks enter our atelier. If it isn't perfect, it isn't Aurevia.
            </p>
          </div>
          <div className="flex flex-col items-center text-center space-y-6">
            <span className="text-gold-500 text-4xl font-serif">II</span>
            <h3 className="text-xl tracking-widest uppercase font-bold">Timeless Design</h3>
            <p className="text-xs tracking-[0.2em] leading-6 text-white-100/50 uppercase">
              We transcend trends to create designs that remain relevant through decades and generations.
            </p>
          </div>
          <div className="flex flex-col items-center text-center space-y-6">
            <span className="text-gold-500 text-4xl font-serif">III</span>
            <h3 className="text-xl tracking-widest uppercase font-bold">Personal Connection</h3>
            <p className="text-xs tracking-[0.2em] leading-6 text-white-100/50 uppercase">
              Luxury is personal. We build lifelong relationships with our clients through bespoke experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl mb-24 text-center font-serif italic gold-text">A Century of Artistry</h2>
          <div className="space-y-24 border-l border-gold-500/20 pl-8 md:pl-24 relative">
            {milestones.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute -left-[37px] md:-left-[101px] w-4 h-4 bg-gold-500 rounded-full border-4 border-black-900"></div>
                <span className="text-gold-500 font-serif text-2xl md:text-4xl absolute -left-0 md:-left-44 top-0 -translate-y-1/4">
                  {item.year}
                </span>
                <h3 className="text-xl md:text-2xl tracking-widest uppercase mb-4 text-white-100">{item.title}</h3>
                <p className="text-white-100/60 leading-relaxed font-light italic text-sm uppercase tracking-widest">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 border-t border-gold-500/10 text-center">
        <h2 className="text-3xl md:text-5xl mb-12 font-serif italic text-white-100/80">Be Part of the Story</h2>
        <div className="flex justify-center space-x-8">
           <Link href="/products" className="btn-gold font-bold">Explore Collections</Link>
           <Link href="/contact" className="btn-outline font-bold border-white-100/10">Contact Concierge</Link>
        </div>
      </section>
    </div>
  );
}
