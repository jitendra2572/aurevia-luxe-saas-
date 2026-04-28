"use client"
import { motion } from 'framer-motion';

export default function TermsPage() {
  const sections = [
    {
      title: 'Agreement to Terms',
      content: 'By accessing or using the Aurevia Luxe website, you agree to be bound by these Terms of Service and all applicable laws and regulations.'
    },
    {
      title: 'Intellectual Property',
      content: 'All content on this website, including designs, text, and images, is the exclusive property of Aurevia Luxe and is protected by international copyright laws.'
    },
    {
      title: 'Order Acceptance',
      content: 'We reserve the right to refuse or cancel any order for any reason, including limitations on quantities available for purchase or errors in product or pricing information.'
    },
    {
      title: 'Bespoke Services',
      content: 'Bespoke designs are created in collaboration with the client. All custom designs remain the intellectual property of Aurevia Luxe unless otherwise agreed in writing.'
    },
    {
      title: 'Limitation of Liability',
      content: 'Aurevia Luxe shall not be liable for any indirect, incidental, or consequential damages resulting from the use of our website or products.'
    }
  ];

  return (
    <div className="bg-black-900 text-white-100 min-h-screen pt-32 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-24">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold-500 uppercase tracking-[0.5em] text-[10px] sm:text-xs mb-6 font-semibold"
          >
            LEGAL
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-serif gold-text mb-8 uppercase"
          >
            Terms of Service
          </motion.h1>
          <p className="text-white-100/50 uppercase tracking-[0.2em] text-[10px] leading-relaxed max-w-xl mx-auto">
             Defining the standards of our engagement.
          </p>
        </header>

        <section className="space-y-16 mb-32 border-l border-gold-500/10 pl-12 md:pl-24">
           {sections.map((section, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, x: -10 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="relative"
             >
                <div className="absolute -left-[53px] md:-left-[101px] w-2 h-2 bg-gold-500/50 rounded-full mt-2"></div>
                <h2 className="text-xl md:text-2xl font-serif mb-6 text-gold-500 uppercase tracking-widest leading-7">{section.title}</h2>
                <p className="text-white-100/60 leading-relaxed font-light uppercase tracking-[0.1em] text-[10px] leading-6 max-w-2xl">{section.content}</p>
             </motion.div>
           ))}
        </section>

        <section className="text-center py-24 border-t border-gold-500/10">
           <p className="text-[10px] uppercase tracking-widest text-white-100/40 italic mb-8">
              Last Updated: March 20, 2024
           </p>
           <button className="btn-outline">Download PDF Version</button>
        </section>
      </div>
    </div>
  );
}
