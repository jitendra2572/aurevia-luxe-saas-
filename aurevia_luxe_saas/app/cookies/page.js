"use client"
import { motion } from 'framer-motion';

export default function CookiesPage() {
  const sections = [
    {
      title: 'What are Cookies?',
      content: 'Cookies are small text files that are stored on your device when you visit our website. They help us provide a seamless and personalized experience.'
    },
    {
      title: 'How We Use Cookies',
      content: 'We use cookies for session management, tracking your preferences, and understanding how you interact with our site to improve our luxury offerings.'
    },
    {
      title: 'Types of Cookies',
      content: 'Strictly Necessary Cookies: Essential for the website to function.\nPerformance Cookies: Help us analyze traffic and usage patterns.\nFunctionality Cookies: Remember your settings and preferences.\nTargeting/Marketing Cookies: Deliver relevant advertisements.'
    },
    {
      title: 'Managing Your Preferences',
      content: 'You can manage your cookie preferences through your browser settings. Please note that disabling certain cookies may affect the functionality of our website.'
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
            Cookie Settings
          </motion.h1>
          <p className="text-white-100/50 uppercase tracking-[0.2em] text-[10px] leading-relaxed max-w-xl mx-auto">
             Transparency in every digital micro-interaction.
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
                <div className="text-white-100/60 font-light uppercase tracking-[0.1em] text-[10px] leading-relaxed max-w-2xl whitespace-pre-wrap leading-7 italic">
                   {section.content}
                </div>
             </motion.div>
           ))}
        </section>

        <section className="text-center py-24 border-t border-gold-500/10">
           <p className="text-[10px] uppercase tracking-widest text-white-100/40 italic mb-12">
              Last Updated: March 20, 2024
           </p>
           <button className="btn-gold">Accept All Cookies</button>
           <button className="btn-outline ml-6">Reject Non-Essential</button>
        </section>
      </div>
    </div>
  );
}
