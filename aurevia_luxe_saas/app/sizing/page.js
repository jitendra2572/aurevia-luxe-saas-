"use client"
import { motion } from 'framer-motion';
import { Ruler, Info } from 'lucide-react';

export default function SizingPage() {
  const ringSizes = [
    { inner: '15.3mm', us: '4.5', uk: 'I', eu: '48' },
    { inner: '16.5mm', us: '6', uk: 'L', eu: '52' },
    { inner: '17.3mm', us: '7', uk: 'N', eu: '54' },
    { inner: '18.1mm', us: '8', uk: 'P', eu: '57' },
    { inner: '18.9mm', us: '9', uk: 'R', eu: '59' },
  ];

  const wearSizes = [
    { label: 'XS', bust: '32"', waist: '24"', hips: '34"' },
    { label: 'S', bust: '34"', waist: '26"', hips: '36"' },
    { label: 'M', bust: '36"', waist: '28"', hips: '38"' },
    { label: 'L', bust: '38"', waist: '30"', hips: '40"' },
    { label: 'XL', bust: '40"', waist: '32"', hips: '42"' },
  ];

  return (
    <div className="bg-black-900 text-white-100 min-h-screen pt-32 px-6 pb-32">
       <div className="max-w-5xl mx-auto">
          <header className="text-center mb-24">
             <motion.p 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-gold-500 uppercase tracking-[0.5em] text-[10px] mb-6"
             >
                PRECISION
             </motion.p>
             <h1 className="text-4xl md:text-6xl font-serif gold-text mb-8">Measurement Guides</h1>
             <p className="text-white-100/40 uppercase tracking-[0.2em] text-[10px] max-w-xl mx-auto italic leading-7">
                Ensure the perfect fit for your artifacts. Luxury is as much about the fit as it is about the craft.
             </p>
          </header>

          <section className="mb-32">
             <h2 className="text-xl md:text-2xl font-serif mb-12 flex items-center gap-4 italic uppercase tracking-widest leading-7">
                <Ruler className="text-gold-500 w-6 h-6" /> Fine Jewelry Sizes
             </h2>
             <div className="overflow-x-auto border border-gold-500/10 rounded-sm">
                <table className="w-full text-left text-[10px] tracking-widest uppercase">
                   <thead>
                      <tr className="bg-gold-500/5 text-gold-500 border-b border-gold-500/10">
                         <th className="p-6">Inner Diameter</th>
                         <th className="p-6">US Size</th>
                         <th className="p-6">UK Size</th>
                         <th className="p-6">EU Size</th>
                      </tr>
                   </thead>
                   <tbody className="bg-black-800/10">
                      {ringSizes.map((size, idx) => (
                        <tr key={idx} className="border-b border-gold-500/5 hover:bg-gold-500/5 transition-colors">
                           <td className="p-6">{size.inner}</td>
                           <td className="p-6">{size.us}</td>
                           <td className="p-6">{size.uk}</td>
                           <td className="p-6">{size.eu}</td>
                        </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </section>

          <section className="mb-32">
             <h2 className="text-xl md:text-2xl font-serif mb-12 flex items-center gap-4 italic uppercase tracking-widest leading-7">
                <Ruler className="text-gold-500 w-6 h-6" /> Luxury Wear Sizes
             </h2>
             <div className="overflow-x-auto border border-gold-500/10 rounded-sm">
                <table className="w-full text-left text-[10px] tracking-widest uppercase">
                   <thead>
                      <tr className="bg-gold-500/5 text-gold-500 border-b border-gold-500/10">
                         <th className="p-6">Label</th>
                         <th className="p-6">Bust</th>
                         <th className="p-6">Waist</th>
                         <th className="p-6">Hips</th>
                      </tr>
                   </thead>
                   <tbody className="bg-black-800/10">
                      {wearSizes.map((size, idx) => (
                        <tr key={idx} className="border-b border-gold-500/5 hover:bg-gold-500/5 transition-colors">
                           <td className="p-6 font-bold text-gold-500">{size.label}</td>
                           <td className="p-6">{size.bust}</td>
                           <td className="p-6">{size.waist}</td>
                           <td className="p-6">{size.hips}</td>
                        </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </section>

          <section className="p-12 bg-black-800/40 border-l-4 border-gold-500 flex items-start gap-8">
             <Info className="text-gold-500 w-8 h-8 flex-shrink-0" />
             <div>
                <h3 className="text-lg font-serif mb-4 uppercase tracking-[0.1em] text-white-100">Confused about your size?</h3>
                <p className="text-[10px] tracking-widest leading-7 text-white-100/60 uppercase italic">
                   We recommend choosing a larger size for jewelry if you are between measurements. For garments, our concierge can offer personalized fitting advice based on your build.
                </p>
                <button className="mt-8 btn-gold">REQUEST SIZE CONSULTATION</button>
             </div>
          </section>
       </div>
    </div>
  );
}
