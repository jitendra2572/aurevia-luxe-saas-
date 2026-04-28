"use client"
import { useState } from 'react';
import { Users, Hexagon, ShieldCheck, Mail, Phone, MapPin, Search, Filter, ArrowLeft, ArrowUpRight, ShieldAlert, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AdminUsers() {
    const [patrons, setPatrons] = useState([
        { id: 1, name: 'Julian Montgomery', email: 'julian@aurevia.luxe', phone: '+1 (800) 555-9000', city: 'Monte Carlo', joined: 'Mar 2026', orders: 12, spent: 125000, level: 'LEGACY' },
        { id: 2, name: 'Eleanor Vance', email: 'eleanor@aurevia.luxe', phone: '+1 (888) 123-4567', city: 'London', joined: 'Jan 2026', orders: 4, spent: 32000, level: 'PREMIER' },
        { id: 3, name: 'Arthur Knight', email: 'arthur@aurevia.luxe', phone: '+1 (800) 111-2222', city: 'New York', joined: 'Feb 2026', orders: 8, spent: 84000, level: 'LEGACY' },
    ]);

    return (
        <div className="bg-black-900 min-h-screen pt-24 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto overflow-hidden">
            
            <header className="mb-20 space-y-4">
                 <Link href="/admin/dashboard" className="flex items-center space-x-4 text-[10px] uppercase tracking-[0.4em] text-white-100/40 hover:text-gold-500 mb-8 transition-colors">
                      <ArrowLeft className="w-3 h-3" />
                      <span>Imperial Command</span>
                 </Link>
                 <h1 className="text-4xl md:text-6xl gold-text uppercase tracking-widest">Patron Registry</h1>
                 <p className="text-[10px] uppercase tracking-[0.4em] font-light text-white-100/40">The record of our most esteemed clientele and their legacies.</p>
            </header>

            {/* Filter Bar */}
            <div className="flex flex-wrap justify-between items-center gap-10 mb-16 px-4">
                 <div className="flex items-center space-x-4 border-b border-gold-500/30 px-4 py-2 w-full max-w-md">
                      <Search className="w-4 h-4 text-gold-500" />
                      <input type="text" placeholder="SEARCH PATRON..." className="bg-transparent border-none outline-none text-[10px] uppercase tracking-[0.3em] w-full" />
                 </div>
                 <div className="flex items-center space-x-8 text-[10px] uppercase tracking-[0.3em] font-bold">
                      <button className="text-gold-500 underline underline-offset-8 decoration-gold-500/20">All Patrons</button>
                      <button className="text-white-100/40 hover:text-white-100">Legacy Members</button>
                      <button className="text-white-100/40 hover:text-white-100">New Enrollments</button>
                      <button className="flex items-center space-x-3 text-white-100/60 ml-10">
                          <Filter className="w-4 h-4" />
                          <span>Filter Registry</span>
                      </button>
                 </div>
            </div>

            <div className="grid grid-cols-1 gap-12">
                 {patrons.map((patron, idx) => (
                     <motion.div 
                        key={patron.id} 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-black-800 border border-gold-500/5 p-10 flex flex-col md:flex-row items-center gap-12 group hover:border-gold-500/20 transition-all shadow-2xl"
                     >
                          <div className="relative h-24 w-24 bg-black-900 border border-gold-500/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                               <Hexagon className="w-16 h-16 text-gold-500/20 absolute fill-gold-500/5" />
                               <Users className="w-8 h-8 text-gold-500" />
                          </div>
                          
                          <div className="flex-1 flex flex-col md:flex-row justify-between items-center gap-12 w-full">
                               <div className="space-y-4 text-center md:text-left">
                                    <div className="flex items-center justify-center md:justify-start space-x-4">
                                        <Award className="w-3 h-3 text-gold-500" />
                                        <span className="text-gold-500 text-[8px] uppercase tracking-[0.4em] font-bold">{patron.level} PATRON</span>
                                        <div className="h-[1px] w-8 bg-gold-500/20"></div>
                                        <span className="text-white-100/20 text-[8px] uppercase tracking-widest font-bold font-light italic">JOINED: {patron.joined}</span>
                                    </div>
                                    <h3 className="text-2xl font-serif text-white-100 tracking-tight">{patron.name}</h3>
                                    <div className="flex flex-wrap justify-center md:justify-start items-center gap-6">
                                         <div className="flex items-center space-x-3 text-[10px] uppercase font-bold tracking-widest text-white-100/40">
                                              <Mail className="w-3 h-3 text-gold-500/40" />
                                              <span>{patron.email}</span>
                                         </div>
                                         <div className="flex items-center space-x-3 text-[10px] uppercase font-bold tracking-widest text-white-100/40">
                                              <MapPin className="w-3 h-3 text-gold-500/40" />
                                              <span>{patron.city}</span>
                                         </div>
                                    </div>
                               </div>

                               <div className="flex flex-col items-center md:items-end space-y-4">
                                    <div className="space-y-1 text-center md:text-right">
                                         <p className="text-[8px] uppercase tracking-[0.2em] font-bold text-white-100/20">TOTAL VALUATION ACQUIRED</p>
                                         <h4 className="text-2xl font-serif text-gold-500 tracking-tight">${patron.spent.toLocaleString()}</h4>
                                    </div>
                                    <div className="flex items-center space-x-8">
                                         <button className="text-[10px] uppercase tracking-[0.4em] font-bold text-white-100/40 hover:text-gold-500 transition-colors">View Legacy Portfolio</button>
                                         <button className="p-4 border border-gold-500/10 hover:border-gold-500 transition-colors bg-black-900 group-hover:translate-x-4 transition-transform">
                                              <ArrowUpRight className="w-4 h-4 text-gold-500" />
                                         </button>
                                    </div>
                               </div>
                          </div>
                     </motion.div>
                 ))}
            </div>

            {/* Pagination / Total info */}
            <div className="mt-20 flex justify-between items-center text-[10px] uppercase tracking-[0.3em] font-bold text-white-100/20 border-t border-gold-500/10 pt-10">
                 <p>IDENTIFIED PATRONS: {patrons.length}</p>
                 <div className="flex items-center space-x-6">
                      <button className="hover:text-gold-500 transition-colors">Prev</button>
                      <button className="text-gold-500">Page 1</button>
                      <button className="hover:text-gold-500 transition-colors">Next</button>
                 </div>
            </div>

        </div>
    );
}
