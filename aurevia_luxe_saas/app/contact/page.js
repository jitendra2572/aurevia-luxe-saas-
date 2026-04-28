"use client"
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  const contacts = [
    { icon: <Mail className="w-5 h-5" />, title: 'EMAIL CONCIERGE', value: 'concierge@aurevia.luxe' },
    { icon: <Phone className="w-5 h-5" />, title: 'PHONE ASSISTANCE', value: '+1 (800) LUXE-AURE' },
    { icon: <MapPin className="w-5 h-5" />, title: 'GLOBAL HEADQUARTERS', value: '75008 Paris, France' },
    { icon: <Clock className="w-5 h-5" />, title: 'AVAILABILITY', value: '24/7 Global Support' }
  ];

  return (
    <div className="bg-black-900 text-white-100 min-h-screen pt-32 px-6">
       <div className="max-w-7xl mx-auto">
          <header className="text-center mb-24">
             <motion.p 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-gold-500 uppercase tracking-[0.8em] text-xs mb-8"
             >
                CONNECTION
             </motion.p>
             <h1 className="text-5xl md:text-8xl font-serif gold-text mb-12 uppercase italic">Speak with Us</h1>
             <p className="text-white-100/50 uppercase tracking-[0.4em] text-[10px] leading-relaxed max-w-2xl mx-auto italic leading-8">
                Every inquiry is a conversation with heritage.
             </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 mb-32 items-center">
             <div className="space-y-16">
                <div>
                   <h2 className="text-3xl md:text-5xl font-serif mb-12 italic">Direct Channels</h2>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16">
                      {contacts.map((contact, idx) => (
                        <div key={idx} className="space-y-4">
                           <div className="text-gold-500">{contact.icon}</div>
                           <h3 className="text-xs font-bold tracking-[0.2em] text-white-100/40 uppercase">{contact.title}</h3>
                           <p className="text-sm font-light tracking-widest uppercase">{contact.value}</p>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="p-12 border border-gold-500/10 bg-black-800/20 backdrop-blur-sm space-y-8">
                   <h3 className="text-xl font-serif text-gold-500 uppercase tracking-widest">Global Boutiques</h3>
                   <div className="space-y-6 text-[10px] tracking-widest leading-7 uppercase text-white-100/60 transition-colors">
                      <p>PARIS: Avenue Montaigne, VIIIe</p>
                      <p>LONDON: Mayfair, W1K</p>
                      <p>NEW YORK: Fifth Avenue, NY 10022</p>
                      <p>HONG KONG: Central, Landmark</p>
                   </div>
                </div>
             </div>

             <div className="bg-black-800/40 border border-gold-500/10 p-12 md:p-20 backdrop-blur-sm self-start">
                 <h2 className="text-2xl font-serif mb-12 gold-text italic">Send an Inquiry</h2>
                 <form className="space-y-10 uppercase tracking-widest">
                    <div className="space-y-4">
                       <label className="text-[10px] text-gold-500/60 block">FULL NAME</label>
                       <input type="text" className="bg-transparent border-b border-gold-500/20 py-2 focus:border-gold-500 outline-none w-full text-sm" />
                    </div>
                    <div className="space-y-4">
                       <label className="text-[10px] text-gold-500/60 block">EMAIL ADDRESS</label>
                       <input type="email" className="bg-transparent border-b border-gold-500/20 py-2 focus:border-gold-500 outline-none w-full text-sm" />
                    </div>
                    <div className="space-y-4">
                       <label className="text-[10px] text-gold-500/60 block">SUBJECT</label>
                       <select className="bg-black-900 border-b border-gold-500/20 py-2 focus:border-gold-500 outline-none w-full text-sm">
                          <option>GENERAL INQUIRY</option>
                          <option>BESPOKE REQUEST</option>
                          <option>ORDER STATUS</option>
                          <option>RESTORATION SERVICE</option>
                       </select>
                    </div>
                    <div className="space-y-4">
                       <label className="text-[10px] text-gold-500/60 block">MESSAGE</label>
                       <textarea rows="4" className="bg-transparent border-b border-gold-500/20 py-2 focus:border-gold-500 outline-none w-full text-sm"></textarea>
                    </div>
                    <button className="btn-gold w-full text-xs font-bold py-6 group relative overflow-hidden">
                       <span className="relative z-10">SEND MESSAGE</span>
                       <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform"></div>
                    </button>
                 </form>
             </div>
          </div>
       </div>
    </div>
  );
}
