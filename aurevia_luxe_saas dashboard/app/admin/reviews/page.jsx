"use client";
import { Star, CheckCircle, XCircle, Trash2, Loader2, MessageSquare, Package, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from 'react';
import { toast } from 'sonner';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReviews = async () => {
    try {
      const res = await fetch('/api/admin/reviews');
      if (res.ok) setReviews(await res.json());
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchReviews(); }, []);

  const handleToggleApproval = async (id, currentStatus) => {
    try {
      const res = await fetch('/api/admin/reviews', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, is_approved: !currentStatus })
      });
      if (res.ok) {
        toast.success(`Review ${!currentStatus ? 'Approved' : 'Unapproved'}`);
        fetchReviews();
      }
    } catch (err) { toast.error('Check failed'); }
  };

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
           <Star className="h-8 w-8 text-gold" />
           Member Appraisals
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-widest text-[10px] font-bold opacity-60">Manage product reviews and feedback</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {loading ? (
            <div className="h-64 flex flex-col items-center justify-center gap-4 text-gray-500">
                <Loader2 className="h-10 w-10 animate-spin text-gold" />
                <p className="font-bold tracking-widest text-xs uppercase opacity-60">Authenticating feedback...</p>
            </div>
        ) : reviews.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center gap-4 text-gray-500 border border-dashed border-gray-100 dark:border-gray-900 rounded-3xl">
                <MessageSquare className="h-10 w-10 opacity-20" />
                <p className="font-bold tracking-widest text-xs uppercase opacity-40">Quiet in the gallery. No appraisals yet.</p>
            </div>
        ) : (
            reviews.map((rev) => (
              <div key={rev.id} className="dashboard-card bg-white dark:bg-black/60 shadow-xl shadow-gold/5 border-none p-8 group relative overflow-hidden transition-all hover:bg-gold/[0.02]">
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="md:w-64 space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                           {[...Array(5)].map((_, i) => (
                             <Star key={i} className={cn("h-4 w-4", i < rev.rating ? "text-gold fill-gold" : "text-gray-200 dark:text-gray-800")} />
                           ))}
                        </div>
                        <div className="flex items-center gap-3">
                           <div className="h-10 w-10 rounded-xl bg-gold/5 flex items-center justify-center font-bold text-gold border border-gold/10 uppercase">{rev.user_name.charAt(0)}</div>
                           <div>
                              <p className="text-sm font-bold flex items-center gap-2"><User className="h-3 w-3 opacity-40" /> {rev.user_name}</p>
                              <p className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">{new Date(rev.created_at).toLocaleDateString()}</p>
                           </div>
                        </div>
                        <div className="pt-2">
                           <span className={cn(
                             "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.1em]",
                             rev.is_approved ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-amber-50 text-amber-600 border border-amber-100"
                           )}>
                              {rev.is_approved ? 'Verified Appraisal' : 'Pending Verification'}
                           </span>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                        <div>
                           <p className="text-[10px] text-gold font-black tracking-widest uppercase mb-2 flex items-center gap-2"><Package className="h-3 w-3" /> {rev.product_name}</p>
                           <p className="text-gray-700 dark:text-gray-300 italic text-sm leading-relaxed max-w-2xl font-serif">"{rev.comment}"</p>
                        </div>
                        
                        <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gray-50 dark:border-gray-900">
                             <button 
                               onClick={() => handleToggleApproval(rev.id, rev.is_approved)}
                               className={cn(
                                 "flex items-center gap-2 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm",
                                 rev.is_approved 
                                   ? "bg-gray-100 text-gray-500 hover:bg-gray-200" 
                                   : "bg-gold text-white hover:scale-105 shadow-gold/20"
                               )}
                             >
                                {rev.is_approved ? <XCircle className="h-3.5 w-3.5" /> : <CheckCircle className="h-3.5 w-3.5" />}
                                {rev.is_approved ? 'Retract Approval' : 'Grant Approval'}
                             </button>
                             <button className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"><Trash2 className="h-4 w-4" /></button>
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
