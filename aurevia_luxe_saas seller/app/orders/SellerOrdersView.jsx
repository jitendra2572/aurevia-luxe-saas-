"use client";
import React, { useEffect, useState } from 'react';
import { ShoppingBag, Search, Eye, CheckCircle, Package, Clock, Truck, Loader2, IndianRupee, MapPin, Phone, Mail, Link as LinkIcon, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function SellerOrdersView() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders');
      if (res.ok) {
        const data = await res.json();
        setOrders(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error('Error fetching orders');
      toast.error('Failed to synchronize order data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleUpdateStatus = async (orderId, newStatus, trackingId = null, carrier = null) => {
    try {
      const res = await fetch('/api/orders', {
        method: 'PATCH',
        body: JSON.stringify({ 
            order_id: orderId, 
            status: newStatus,
            tracking_id: trackingId,
            carrier_name: carrier
        }),
        headers: { 'Content-Type': 'application/json' }
      });
      if (res.ok) {
        toast.success(`Logistics status updated successfully`);
        fetchOrders();
      }
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const filteredOrders = orders.filter(o => 
    (o.order_number && o.order_number.toLowerCase().includes(searchTerm.toLowerCase())) || 
    (o.customer_name && o.customer_name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const StatusBadge = ({ status }) => {
    const configs = {
        'pending': { color: 'bg-amber-500/10 text-amber-500 border-amber-500/20', icon: Clock },
        'packed': { color: 'bg-blue-500/10 text-blue-500 border-blue-500/20', icon: Package },
        'shipped': { color: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20', icon: Truck },
        'delivered': { color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20', icon: CheckCircle },
        'default': { color: 'bg-slate-500/10 text-slate-500 border-slate-500/20', icon: Clock }
    };
    const config = configs[status] || configs.default;
    const Icon = config.icon;

    return (
        <div className={cn("px-5 py-2 rounded-full font-black text-[10px] uppercase tracking-widest border shadow-sm flex items-center gap-2", config.color)}>
            <Icon size={12} />
            {status.replace('_', ' ')}
        </div>
    );
  };

  return (
    <div className="space-y-16 py-10 animate-in">
      <header className="flex flex-col gap-4 border-b border-slate-50 dark:border-slate-900 pb-12">
        <div className="flex items-center gap-2 bg-amber-500/10 px-4 py-2 rounded-full w-fit">
           <div className="h-2 w-2 bg-amber-500 rounded-full animate-pulse"></div>
           <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest leading-none">External Logistics Integration</span>
        </div>
        <h1 className="text-6xl font-black tracking-tighter text-slate-900 dark:text-white">
          Boutique <span className="text-amber-500">Logistics</span>
        </h1>
        <p className="text-slate-500 font-medium text-lg max-w-xl">
          Coordinate shipping with your private delivery partner. Input tracking IDs to securely monitor artifact flow.
        </p>
      </header>

      <div className="flex flex-col md:flex-row items-center gap-8 bg-white dark:bg-black p-10 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-900 shadow-amber-500/5">
        <div className="flex items-center gap-5 bg-slate-50 dark:bg-slate-900/50 px-10 py-6 rounded-[2rem] flex-1 border border-slate-100 dark:border-slate-800 transition-all focus-within:ring-2 focus-within:ring-amber-500/20 group">
          <Search className="text-slate-400 group-focus-within:text-amber-500 transition-colors" size={24} />
          <input 
            type="text" 
            placeholder="Archive ID / Patron Search..." 
            className="bg-transparent border-none outline-none w-full text-slate-900 dark:text-white font-bold tracking-tight placeholder:text-slate-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12">
        {loading ? (
          <div className="p-32 text-center bg-white dark:bg-black rounded-[4rem] shadow-2xl border border-slate-100 dark:border-slate-900 flex flex-col items-center justify-center gap-8">
             <Loader2 className="animate-spin h-16 w-16 text-amber-500" />
             <p className="text-slate-400 font-black text-xs uppercase tracking-[0.4em]">Synchronizing Master Database...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-32 text-center bg-white dark:bg-black rounded-[4rem] shadow-2xl border border-slate-100 dark:border-slate-900">
             <div className="h-24 w-24 bg-slate-50 dark:bg-slate-900/50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 text-slate-100 dark:text-slate-800 border border-slate-100 dark:border-slate-800">
                <ShoppingBag size={48} />
             </div>
             <p className="text-slate-400 font-black text-xl uppercase tracking-[0.3em]">No historical transactions detected</p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div key={order.id} className="bg-white dark:bg-black/40 rounded-[3.5rem] shadow-2xl border border-slate-100 dark:border-slate-900 overflow-hidden hover:shadow-amber-500/5 transition-all group backdrop-blur-xl">
               <div className="p-10 lg:p-14 flex flex-col lg:flex-row gap-12">
                  <div className="flex-1 space-y-12">
                     <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                           <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.4em] mb-2 leading-none flex items-center gap-2">
                              <Package size={14} /> Official Archive Record
                           </p>
                           <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter uppercase">{order.order_number}</h3>
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">{new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                        </div>
                        <StatusBadge status={order.status} />
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-10 border-y border-slate-100 dark:border-slate-900">
                        <div className="space-y-6">
                           <div className="flex items-center gap-3 text-slate-400 font-black text-[9px] uppercase tracking-widest opacity-60">
                              <MapPin size={12} className="text-amber-500" /> Destination Intel
                           </div>
                           <div className="space-y-4">
                                <p className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{order.customer_name}</p>
                                <div className="space-y-1">
                                    <p className="text-sm text-slate-500 font-medium flex items-center gap-3"><Mail size={14} className="text-emerald-500/40" /> {order.customer_email}</p>
                                    <p className="text-sm text-slate-500 font-medium flex items-center gap-3"><Phone size={14} className="text-blue-500/40" /> {order.customer_phone}</p>
                                </div>
                                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 mt-4 shadow-inner">
                                    <p className="text-xs text-slate-600 dark:text-slate-400 font-medium italic opacity-80 leading-relaxed">
                                      {order.shipping_address && (() => {
                                        try {
                                          const addr = JSON.parse(order.shipping_address);
                                          return `${addr.street}, ${addr.city}, ${addr.state} - ${addr.zip}`;
                                        } catch(e) {
                                          return order.shipping_address;
                                        }
                                      })()}
                                    </p>
                                </div>
                           </div>
                        </div>
                        <div className="space-y-6">
                           <div className="flex items-center gap-3 text-slate-400 font-black text-[9px] uppercase tracking-widest opacity-60">
                              <IndianRupee size={12} className="text-amber-500" /> Capital Portfolio
                           </div>
                           <div className="space-y-4">
                              <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-900/50 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-inner group/val">
                                 <div className="flex flex-col">
                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 leading-none">Boutique Profit</span>
                                    <span className="text-3xl font-black text-emerald-500 tracking-tighter">₹{Number(order.total_seller_amount).toLocaleString('en-IN')}</span>
                                 </div>
                                 <div className="h-14 w-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 shadow-xl shadow-emerald-500/5 group-hover/val:scale-110 transition-transform">
                                     <IndianRupee size={24} />
                                 </div>
                              </div>
                              <div className="flex justify-between items-center px-6">
                                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest opacity-60">Payment Class</span>
                                 <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">{order.payment_method}</span>
                              </div>
                           </div>
                        </div>
                     </div>

                     <div className="space-y-6 leading-none">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest opacity-60 flex items-center gap-3">
                           <ShoppingBag size={14} /> Inventory Manifest
                        </p>
                        <div className="space-y-5">
                           {order.items && order.items.map((item, idx) => (
                              <div key={idx} className="flex items-center gap-6 bg-slate-100/30 dark:bg-slate-900/40 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 hover:border-amber-500/30 transition-all hover:bg-slate-100 dark:hover:bg-slate-900/60 shadow-sm">
                                 <div className="w-20 h-24 bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 shrink-0">
                                    <img src={item.image_url} alt={item.product_name} className="w-full h-full object-cover" />
                                 </div>
                                 <div className="flex-1">
                                    <p className="font-black text-slate-900 dark:text-white text-lg tracking-tight uppercase leading-tight">{item.product_name}</p>
                                    <div className="flex items-center gap-4 mt-2">
                                        <p className="text-[9px] text-amber-500 font-black tracking-widest uppercase bg-amber-500/10 px-2 py-0.5 rounded-full">QTY {item.quantity}</p>
                                        <p className="text-[9px] text-slate-400 font-bold tracking-widest uppercase">Unit: ₹{Number(item.price_at_purchase).toLocaleString('en-IN')}</p>
                                    </div>
                                 </div>
                                 <p className="text-xl font-black text-slate-900 dark:text-white tracking-tighter shrink-0 italic">₹{Number(item.price_at_purchase * item.quantity).toLocaleString('en-IN')}</p>
                              </div>
                           ))}
                        </div>
                     </div>
                  </div>

                  <div className="lg:w-96 bg-slate-50 dark:bg-slate-900/40 p-10 lg:p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 flex flex-col justify-between group-hover:bg-amber-500/5 transition-all">
                     <div className="space-y-10">
                        <div className="flex items-center gap-3 text-slate-400 font-black text-[9px] uppercase tracking-widest opacity-60 mb-6 font-serif italic">
                            <Truck size={14} className="text-amber-500" /> Carrier Designation
                        </div>
                        
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 opacity-60">Private Partner (Carrier)</label>
                                <input 
                                    type="text" 
                                    defaultValue={order.items?.[0]?.carrier_name}
                                    placeholder="e.g. FedEx Elite, DHL Exclusive..."
                                    className={cn(
                                        "w-full bg-white dark:bg-black p-5 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs font-black tracking-widest outline-none transition-all",
                                        "focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                                    )}
                                    onBlur={(e) => {
                                        const val = e.target.value;
                                        if (val !== order.items?.[0]?.carrier_name) {
                                            handleUpdateStatus(order.id, order.status, order.items?.[0]?.tracking_id, val);
                                        }
                                    }}
                                />
                            </div>

                            <div className="space-y-4">
                                <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 opacity-60">Partner Tracking ID</label>
                                <div className="relative group/id">
                                    <input 
                                        type="text" 
                                        defaultValue={order.items?.[0]?.tracking_id}
                                        placeholder="ARK-7824Q-XXXX"
                                        className={cn(
                                            "w-full bg-white dark:bg-black p-5 pr-14 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs font-black tracking-widest outline-none transition-all",
                                            "focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                                        )}
                                        onBlur={(e) => {
                                            const val = e.target.value;
                                            if (val !== order.items?.[0]?.tracking_id) {
                                                handleUpdateStatus(order.id, order.status, val, order.items?.[0]?.carrier_name);
                                            }
                                        }}
                                    />
                                    <LinkIcon className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within/id:text-amber-500 transition-colors" />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 pt-6">
                           <p className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400 opacity-60 text-center mb-2">Internal Status Designation</p>
                           {['pending', 'packed', 'shipped', 'delivered'].map((st) => (
                             <button
                               key={st}
                               disabled={order.status === st}
                               onClick={() => handleUpdateStatus(order.id, st, order.items?.[0]?.tracking_id, order.items?.[0]?.carrier_name)}
                               className={cn(
                                 "flex items-center gap-4 px-8 py-4 rounded-[1.75rem] font-black text-[10px] uppercase tracking-widest border transition-all active:scale-95 shadow-md flex justify-between group/btn",
                                 order.status === st 
                                   ? "bg-slate-900 text-white border-slate-950 dark:bg-amber-600 dark:border-amber-700 shadow-xl shadow-slate-950/20 dark:shadow-amber-600/20" 
                                   : "bg-white dark:bg-black text-slate-400 border-slate-200 dark:border-slate-900 hover:border-amber-500/70 hover:text-amber-500 hover:shadow-xl shadow-amber-500/5"
                               )}
                             >
                               <div className="flex items-center gap-4">
                                {st === 'shipped' ? <Truck size={14} /> : st === 'delivered' ? <CheckCircle size={14} /> : st === 'packed' ? <Package size={14} /> : <Clock size={14} />}
                                {st.replace('_', ' ')}
                               </div>
                               {order.status === st ? (
                                   <div className="h-1.5 w-1.5 bg-amber-400 rounded-full animate-pulse shadow-sm"></div>
                               ) : (
                                   <ExternalLink size={12} className="opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                               )}
                             </button>
                           ))}
                        </div>
                     </div>
                     
                     <div className="mt-12 p-8 bg-amber-500/5 rounded-3xl border border-amber-500/10 space-y-4">
                        <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-[0.3em] text-amber-600">
                            <span>Third Party Archive</span>
                            <Truck size={14} className="animate-bounce" />
                        </div>
                        <p className="text-[10px] text-slate-500 font-medium leading-relaxed italic opacity-80">Once a Tracking ID is linked, the patron will be directed to the third-party carrier's portal for real-time artifact monitoring.</p>
                     </div>
                  </div>
               </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
