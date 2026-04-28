"use client"
import { motion } from 'framer-motion';
import { ShoppingBag, Users, IndianRupee, AlertCircle, BarChart, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboardView() {
    const stats = [
        { label: 'GROSS ACQUISITIONS', value: '₹1,24,500', sub: '+12% from previous moon', icon: IndianRupee, color: 'text-gold-500' },
        { label: 'PATRONS', value: '1,204', sub: '24 new memberships', icon: Users, color: 'text-white-100' },
        { label: 'ARTIFACTS SOLD', value: '42', sub: 'High demand for Jewelry', icon: ShoppingBag, color: 'text-gold-500' },
        { label: 'PENDING CURATION', value: '8', sub: 'Requiring attention', icon: AlertCircle, color: 'text-red-400' },
    ];

    const recentOrders = [
        { id: 'ORD-782415', patron: 'Julian M.', artifact: 'Luna Sapphire Ring', total: '₹12,500', status: 'Shipped' },
        { id: 'ORD-751200', patron: 'Eleanor V.', artifact: 'Elysian Silk Gown', total: '₹3,200', status: 'Delivered' },
        { id: 'ORD-740912', patron: 'Arthur K.', artifact: 'Aurelian Gold Choker', total: '₹8,400', status: 'Processing' },
    ];

    return (
        <div className="bg-black-900 min-h-screen pt-24 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
            
            <header className="mb-20 flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
                 <div className="space-y-4">
                      <h1 className="text-4xl md:text-6xl gold-text uppercase tracking-widest">Imperial Oversight</h1>
                      <p className="text-[10px] uppercase tracking-[0.4em] font-light text-white-100/40">Master command for the Aurevia Luxe operations.</p>
                 </div>
                 <div className="flex items-center space-x-6 text-[10px] uppercase tracking-[0.2em] font-bold">
                      <Link href="/admin/products" className="bg-black-800 border border-gold-500/20 px-6 py-3 hover:border-gold-500 transition-all font-bold">Curation Lab</Link>
                      <Link href="/admin/orders" className="btn-gold px-8 py-3">Order Bureau</Link>
                 </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
                 {stats.map((stat, i) => (
                     <motion.div 
                        key={i} 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-black-800 border border-gold-500/10 p-10 flex flex-col space-y-4 shadow-2xl hover:border-gold-500/30 transition-all"
                     >
                          <div className="flex justify-between items-center">
                               <stat.icon className={`w-8 h-8 ${stat.color} stroke-[1.5px]`} />
                               <BarChart className="w-4 h-4 text-white-100/10" />
                          </div>
                          <div className="space-y-2">
                               <p className="text-white-100/40 text-[8px] uppercase tracking-[0.4em] font-semibold">{stat.label}</p>
                               <h3 className="text-3xl font-serif text-white-100 tracking-tight">{stat.value}</h3>
                          </div>
                          <p className="text-[8px] uppercase tracking-widest text-gold-500 font-bold italic">{stat.sub}</p>
                     </motion.div>
                 ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                 
                 {/* Recent Acquisitions Table */}
                 <div className="lg:col-span-2 space-y-12">
                      <div className="flex justify-between items-center border-b border-gold-500/10 pb-6">
                           <h3 className="text-sm font-serif gold-text uppercase tracking-[0.3em]">Recent Transactions</h3>
                           <Link href="/admin/orders" className="text-[8px] uppercase tracking-widest text-white-100/40 hover:text-gold-500 transition-colors">View All Bureau Records</Link>
                      </div>
                      <div className="overflow-x-auto">
                           <table className="w-full text-left">
                                <thead className="border-b border-gold-500/5">
                                     <tr className="text-[8px] uppercase tracking-[0.4em] font-bold text-white-100/20">
                                          <th className="pb-6">Order ID</th>
                                          <th className="pb-6">Patron</th>
                                          <th className="pb-6">Artifact</th>
                                          <th className="pb-6">Valuation</th>
                                          <th className="pb-6">Protocol</th>
                                     </tr>
                                </thead>
                                <tbody>
                                     {recentOrders.map((order) => (
                                         <tr key={order.id} className="group hover:bg-white-100/5 transition-colors">
                                              <td className="py-6 text-[10px] uppercase tracking-widest font-bold text-white-100">{order.id}</td>
                                              <td className="py-6 text-[10px] uppercase tracking-widest text-white-100/60">{order.patron}</td>
                                              <td className="py-6 text-[10px] uppercase tracking-widest text-white-100/60 italic">{order.artifact}</td>
                                              <td className="py-6 text-[10px] uppercase tracking-widest text-gold-500 font-bold">{order.total}</td>
                                              <td className="py-6">
                                                   <span className="text-[8px] uppercase tracking-widest font-bold px-3 py-1 border border-gold-500/20 text-gold-500">{order.status}</span>
                                              </td>
                                         </tr>
                                     ))}
                                </tbody>
                           </table>
                      </div>
                 </div>

                 {/* Curation Notifications */}
                 <div className="lg:col-span-1 space-y-12">
                      <div className="flex justify-between items-center border-b border-gold-500/10 pb-6">
                           <h3 className="text-sm font-serif gold-text uppercase tracking-[0.3em]">System Intel</h3>
                      </div>
                      <div className="space-y-6">
                           <div className="p-6 bg-black-800 border border-gold-500/10 flex items-start space-x-6">
                                <TrendingUp className="w-5 h-5 text-gold-500 mt-1" />
                                <div className="space-y-2">
                                     <p className="text-[10px] font-bold tracking-widest text-white-100">Market Trend Shift</p>
                                     <p className="text-[8px] uppercase tracking-widest text-white-100/40 leading-relaxed font-light">Sapphire demand has increased. Adjusted pricing protocols are recommended.</p>
                                </div>
                           </div>
                           <div className="p-6 bg-black-800 border border-gold-500/10 flex items-start space-x-6">
                                <Users className="w-5 h-5 text-white-100/20 mt-1" />
                                <div className="space-y-2">
                                     <p className="text-[10px] font-bold tracking-widest text-white-100">New Concierge Application</p>
                                     <p className="text-[8px] uppercase tracking-widest text-white-100/40 leading-relaxed font-light">Vendor #VG-902 is requesting access to Jewelry Collections.</p>
                                </div>
                           </div>
                      </div>
                 </div>

            </div>

        </div>
    );
}
