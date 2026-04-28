"use client"
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PenTool, Diamond, Ruler, Users } from 'lucide-react';

export default function BespokePage() {
  const steps = [
    {
      title: 'The Consultation',
      description: 'Meet with our head designer to discuss your vision, inspirations, and the story you wish to tell.',
      icon: <Users className="w-6 h-6" />
    },
    {
      title: 'The Blueprint',
      description: 'Master artisans create hand-sketched renderings and digital models to visualize the artifact.',
      icon: <PenTool className="w-6 h-6" />
    },
    {
      title: 'The Selection',
      description: 'Individually source unique gemstones or rare fabrics specifically for your piece.',
      icon: <Diamond className="w-6 h-6" />
    },
    {
      title: 'The Creation',
      description: 'Hunderds of hours of meticulous hand-craftsmanship in our private atelier.',
      icon: <Ruler className="w-6 h-6" />
    }
  ];

  return (
    <div className="bg-black-900 text-white-100 min-h-screen">
      {/* Hero */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <Image 
          src="https://images.unsplash.com/photo-1588350849207-6745c3a19bc5?q=80&w=1974&auto=format&fit=crop" 
          alt="Bespoke Design Process" 
          fill
          priority
          className="object-cover opacity-40 grayscale"
        />
        <div className="relative z-10 text-center px-6">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold-500 uppercase tracking-[0.8em] text-xs mb-8"
          >
            EXCLUSIVE SERVICE
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-8xl font-serif gold-text mb-12"
          >
            Bespoke Artifacts
          </motion.h1>
          <p className="text-white-100/60 uppercase tracking-widest text-[10px] max-w-2xl mx-auto leading-8">
            Your vision, our mastery. Together, we create the extraordinary treasures that reflect your personal legacy.
          </p>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-serif text-center mb-24 italic">The Journey to Perfection</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
           {steps.map((step, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.1 }}
               className="text-center group"
             >
                <div className="w-16 h-16 border border-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-gold-500 group-hover:text-black-900 transition-all duration-500">
                   {step.icon}
                </div>
                <h3 className="text-gold-500 tracking-[0.2em] font-bold text-xs mb-4 uppercase">{step.title}</h3>
                <p className="text-[10px] tracking-widest leading-6 uppercase text-white-100/40 italic">{step.description}</p>
             </motion.div>
           ))}
        </div>
      </section>

      {/* Featured Bespoke Piece */}
      <section className="bg-black-800 grid grid-cols-1 md:grid-cols-2">
         <div className="relative h-[600px]">
            <Image 
              src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=1974&auto=format&fit=crop" 
              alt="Bespoke Work" 
              fill
              className="object-cover opacity-80"
            />
         </div>
         <div className="flex flex-col justify-center p-16 md:p-32 space-y-12">
            <h2 className="text-4xl md:text-6xl font-serif gold-text italic">One Piece, One Story.</h2>
            <p className="text-white-100/60 font-light leading-loose text-lg uppercase tracking-widest leading-9 italic">
               "A gemstone is a promise of time. Bespoke design is the manifestation of that promise for the individual who wears it."
            </p>
            <div className="flex items-center space-x-4">
               <div className="w-12 h-px bg-gold-500"></div>
               <span className="text-gold-500 text-[10px] tracking-[0.5em] uppercase">Head Artisan, Aurevia Luxe</span>
            </div>
         </div>
      </section>

      {/* Form CTA */}
      <section className="py-32 px-6 flex flex-col items-center text-center">
         <h2 className="text-3xl md:text-5xl font-serif mb-12 italic">Begin Your Design Journey</h2>
         <form className="max-w-2xl w-full space-y-8 bg-black-800/20 p-12 border border-gold-500/10 backdrop-blur-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <input type="text" placeholder="FULL NAME" className="bg-transparent border-b border-gold-500/30 py-4 text-[10px] tracking-widest focus:border-gold-500 outline-none w-full" />
               <input type="email" placeholder="EMAIL ADDRESS" className="bg-transparent border-b border-gold-500/30 py-4 text-[10px] tracking-widest focus:border-gold-500 outline-none w-full" />
            </div>
            <textarea placeholder="DESCRIBE YOUR VISION" rows="4" className="bg-transparent border-b border-gold-500/30 py-4 text-[10px] tracking-widest focus:border-gold-500 outline-none w-full"></textarea>
            <button type="button" className="btn-gold w-full">REQUEST CONSULTATION</button>
         </form>
      </section>
    </div>
  );
}
