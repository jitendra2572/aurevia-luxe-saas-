"use client"
import { useState } from 'react';
import Image from 'next/image';
import { Plus, Edit, Trash2, Search, Filter, ArrowLeft, ArrowUpRight, Hexagon, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AdminProducts() {
    const [products, setProducts] = useState([
        { id: 1, name: 'Luna Sapphire Ring', category: 'Jewelry', price: 12500, stock: 4, status: 'Active', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2070' },
        { id: 2, name: 'Elysian Silk Gown', category: 'Wear', price: 3200, stock: 12, status: 'Active', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1983' },
        { id: 3, name: 'Aurelian Gold Choker', category: 'Jewelry', price: 8400, stock: 0, status: 'Out of Stock', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070' },
    ]);

    return (
        <div className="bg-black-900 min-h-screen pt-24 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
            
            <header className="mb-20 flex flex-col md:flex-row justify-between items-start md:items-center gap-12 border-b border-gold-500/10 pb-20">
                 <div className="space-y-4">
                      <Link href="/admin/dashboard" className="flex items-center space-x-4 text-[10px] uppercase tracking-[0.4em] text-white-100/40 hover:text-gold-500 mb-8 transition-colors">
                           <ArrowLeft className="w-3 h-3" />
                           <span>Imperial Command</span>
                      </Link>
                      <h1 className="text-4xl md:text-6xl gold-text uppercase tracking-widest">Curation Lab</h1>
                      <p className="text-[10px] uppercase tracking-[0.4em] font-light text-white-100/40">Manage the legendary artifacts of Aurevia Luxe.</p>
                 </div>
                 <button className="btn-gold flex items-center space-x-4 py-5 px-10">
                      <Plus className="w-4 h-4" />
                      <span>INITIALIZE NEW ARTIFACT</span>
                 </button>
            </header>

            {/* Filter Bar */}
            <div className="flex flex-wrap justify-between items-center gap-10 mb-16 px-4">
                 <div className="flex items-center space-x-4 border-b border-gold-500/30 px-4 py-2 w-full max-w-md">
                      <Search className="w-4 h-4 text-gold-500" />
                      <input type="text" placeholder="SEARCH COLLECTION..." className="bg-transparent border-none outline-none text-[10px] uppercase tracking-[0.3em] w-full" />
                 </div>
                 <div className="flex items-center space-x-8 text-[10px] uppercase tracking-[0.3em] font-bold">
                      <button className="text-gold-500 underline underline-offset-8 decoration-gold-500/20">All Artifacts</button>
                      <button className="text-white-100/40 hover:text-white-100">Jewelry Only</button>
                      <button className="text-white-100/40 hover:text-white-100">Luxury Wear</button>
                      <button className="flex items-center space-x-3 text-white-100/60 ml-10">
                          <Filter className="w-4 h-4" />
                          <span>Filter Registry</span>
                      </button>
                 </div>
            </div>

            {/* Products Table */}
            <div className="grid grid-cols-1 gap-12">
                 {products.map((p, idx) => (
                     <motion.div 
                        key={p.id} 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-black-800 border border-gold-500/5 p-8 flex flex-col md:flex-row items-center gap-12 group hover:border-gold-500/20 transition-all shadow-2xl"
                     >
                          <div className="relative h-40 w-32 bg-black-900 border border-gold-500/10 overflow-hidden flex-shrink-0">
                               <Image src={p.image} alt={p.name} fill className="object-cover group-hover:scale-110 transition-transform duration-[3s]" />
                               <div className="absolute inset-0 bg-black/10"></div>
                          </div>
                          
                          <div className="flex-1 flex flex-col md:flex-row justify-between items-center gap-12">
                               <div className="space-y-4 text-center md:text-left">
                                    <div className="flex items-center justify-center md:justify-start space-x-4">
                                        <span className="text-gold-500 text-[8px] uppercase tracking-[0.4em] font-bold">{p.category}</span>
                                        <div className="h-[1px] w-8 bg-gold-500/20"></div>
                                        <span className={`text-[8px] uppercase tracking-widest font-bold ${p.stock === 0 ? 'text-red-400' : 'text-green-400'}`}>{p.status}</span>
                                    </div>
                                    <h3 className="text-2xl font-serif text-white-100 tracking-tight">{p.name}</h3>
                                    <p className="text-gold-500/80 text-[10px] uppercase tracking-widest font-bold">VALUATION: ${p.price.toLocaleString()}</p>
                               </div>

                               <div className="flex flex-col items-center md:items-end space-y-4">
                                    <div className="flex items-center space-x-4 p-4 border border-gold-500/10 bg-black-900">
                                         <Hexagon className="w-4 h-4 text-gold-500" />
                                         <span className="text-[10px] uppercase tracking-widest font-bold">REMAINING: {p.stock} UNIT(S)</span>
                                    </div>
                                    <div className="flex items-center space-x-6">
                                         <button className="flex items-center space-x-2 text-white-100/40 hover:text-white-100 transition-colors uppercase text-[10px] font-bold tracking-widest underline decoration-white-100/10 hover:decoration-white-100">
                                              <Edit className="w-3 h-3" />
                                              <span>Adjust</span>
                                         </button>
                                         <button className="flex items-center space-x-2 text-red-500/60 hover:text-red-500 transition-colors uppercase text-[10px] font-bold tracking-widest underline decoration-red-500/10 hover:decoration-red-500">
                                              <Trash2 className="w-3 h-3" />
                                              <span>Obsolete</span>
                                         </button>
                                         <Link href={`/products/${p.id}`} className="text-gold-500 ml-4 group-hover:translate-x-4 transition-transform">
                                              <ArrowUpRight className="w-4 h-4" />
                                         </Link>
                                    </div>
                               </div>
                          </div>
                     </motion.div>
                 ))}
            </div>

            {/* Empty State / Legend */}
            <div className="mt-24 p-12 border border-gold-500/5 bg-black-800/50 flex flex-col md:flex-row items-center justify-between gap-12">
                 <div className="flex items-center space-x-8">
                      <ShieldAlert className="w-12 h-12 text-gold-500/20" />
                      <div className="space-y-2">
                           <p className="text-[10px] uppercase tracking-widest font-bold text-white-100/40 uppercase">Inventory Protection</p>
                           <p className="text-[8px] uppercase tracking-widest text-white-100/20 max-w-md font-light">All artifact modifications are logged in the Imperial Audit Trail for security and authentication purposes.</p>
                      </div>
                 </div>
                 <button className="btn-outline px-10">Export Registry Artifacts</button>
            </div>

        </div>
    );
}
