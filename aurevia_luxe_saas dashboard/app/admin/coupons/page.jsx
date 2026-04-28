"use client";
import { Tag, Plus, Search, Trash2, Edit, Loader2, Calendar, Target } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { useState, useEffect } from 'react';
import { toast } from 'sonner';

export default function CouponsPage() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newCoupon, setNewCoupon] = useState({
      code: '',
      discount_type: 'percentage',
      discount_value: 0,
      min_purchase: 0,
      expiry_date: '',
      usage_limit: 100
  });

  const fetchCoupons = async () => {
    try {
      const res = await fetch('/api/admin/coupons');
      if (res.ok) setCoupons(await res.json());
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchCoupons(); }, []);

  const handleCreate = async (e) => {
      e.preventDefault();
      try {
          const res = await fetch('/api/admin/coupons', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(newCoupon)
          });
          if (res.ok) {
              toast.success('Coupon created');
              setShowAdd(false);
              fetchCoupons();
          }
      } catch (err) { toast.error('Creation failed'); }
  };

  const handleDelete = async (id) => {
      if (!confirm('Delete this coupon?')) return;
      try {
          await fetch(`/api/admin/coupons?id=${id}`, { method: 'DELETE' });
          toast.success('Deleted');
          fetchCoupons();
      } catch (err) { toast.error('Deletion failed'); }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
             <Tag className="h-8 w-8 text-gold" />
             Promotionals
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage discount codes and special offers.</p>
        </div>
        <button onClick={() => setShowAdd(!showAdd)} className="btn-primary w-full sm:w-auto min-w-[180px]">
          <Plus className="h-4 w-4" />
          {showAdd ? 'View All' : 'Create New Coupon'}
        </button>
      </div>

      {showAdd ? (
          <div className="max-w-2xl mx-auto dashboard-card animate-in">
              <h3 className="text-xl font-bold mb-8">Design New Coupon</h3>
              <form onSubmit={handleCreate} className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                      <div className="col-span-2 sm:col-span-1">
                          <label className="label-text">Coupon Code</label>
                          <input required type="text" className="input-field" placeholder="e.g. SUMMER50" value={newCoupon.code} onChange={e => setNewCoupon({...newCoupon, code: e.target.value})} />
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                          <label className="label-text">Discount Type</label>
                          <select className="input-field" value={newCoupon.discount_type} onChange={e => setNewCoupon({...newCoupon, discount_type: e.target.value})}>
                              <option value="percentage">Percentage (%)</option>
                              <option value="fixed">Fixed Amount ($)</option>
                          </select>
                      </div>
                      <div>
                          <label className="label-text">Value</label>
                          <input required type="number" className="input-field" value={newCoupon.discount_value} onChange={e => setNewCoupon({...newCoupon, discount_value: Number(e.target.value)})} />
                      </div>
                      <div>
                          <label className="label-text">Min. Order ($)</label>
                          <input type="number" className="input-field" value={newCoupon.min_purchase} onChange={e => setNewCoupon({...newCoupon, min_purchase: Number(e.target.value)})} />
                      </div>
                      <div>
                          <label className="label-text">Expiry Date</label>
                          <input required type="date" className="input-field" value={newCoupon.expiry_date} onChange={e => setNewCoupon({...newCoupon, expiry_date: e.target.value})} />
                      </div>
                      <div>
                          <label className="label-text">Usage Limit</label>
                          <input type="number" className="input-field" value={newCoupon.usage_limit} onChange={e => setNewCoupon({...newCoupon, usage_limit: Number(e.target.value)})} />
                      </div>
                  </div>
                  <button type="submit" className="btn-primary w-full py-4 text-sm font-bold tracking-widest uppercase shadow-xl shadow-gold/20">Create Promotional</button>
              </form>
          </div>
      ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
                <div className="col-span-full h-64 flex flex-col items-center justify-center gap-4 text-gray-500">
                    <Loader2 className="h-10 w-10 animate-spin text-gold" />
                    <p className="font-medium tracking-widest text-xs uppercase">Gathering promotions...</p>
                </div>
            ) : coupons.length === 0 ? (
                <div className="col-span-full h-64 flex flex-col items-center justify-center gap-4 text-gray-500 border border-dashed border-gray-100 dark:border-gray-900 rounded-3xl">
                    <Tag className="h-10 w-10 opacity-20" />
                    <p className="font-medium tracking-widest text-xs uppercase">No active promotions</p>
                </div>
            ) : coupons.map((coupon) => (
              <div key={coupon.id} className="dashboard-card border-none bg-white dark:bg-black/60 shadow-xl shadow-gold/5 flex flex-col p-8 group relative overflow-hidden transition-all hover:scale-105">
                 <div className="absolute right-0 top-0 h-24 w-24 bg-gold/5 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                 <div className="flex justify-between items-start mb-6">
                    <div className="h-12 w-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold shadow-sm border border-gold/5">
                       <Tag className="h-6 w-6" />
                    </div>
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                      coupon.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-400'
                    )}>
                       {coupon.is_active ? 'active' : 'inactive'}
                    </span>
                 </div>
                 <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-widest mb-2 font-mono uppercase">{coupon.code}</h3>
                 <p className="text-gold font-bold text-4xl mb-6">
                     {coupon.discount_type === 'percentage' ? `${coupon.discount_value}%` : formatCurrency(coupon.discount_value)} OFF
                 </p>
                 <div className="space-y-4 border-t border-gray-50 dark:border-gray-900 pt-6">
                    <div className="flex justify-between items-center text-xs text-gray-500">
                       <span className="uppercase tracking-widest font-bold opacity-50 flex items-center gap-2"><Calendar className="h-3 w-3" /> Expiry</span>
                       <span className="font-semibold text-gray-900 dark:text-white uppercase">{new Date(coupon.expiry_date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-gray-500">
                       <span className="uppercase tracking-widest font-bold opacity-50 flex items-center gap-2"><Target className="h-3 w-3" /> Redemptions</span>
                       <span className="font-semibold text-gray-900 dark:text-white">{coupon.used_count || 0} / {coupon.usage_limit || '∞'}</span>
                    </div>
                 </div>
                 <div className="flex items-center gap-3 mt-8">
                    <button onClick={() => handleDelete(coupon.id)} className="btn-secondary !w-full !px-3 !py-2.5 text-red-500 border-red-50 hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
                       <Trash2 className="h-4 w-4" />
                       Burn Code
                    </button>
                 </div>
              </div>
            ))}
          </div>
      )}
    </div>
  );
}
