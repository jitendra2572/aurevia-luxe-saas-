"use client";
import React, { useEffect, useState } from 'react';
import { Star, MessageSquare, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SellerReviewsView() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/reviews');
      const data = await res.json();
      setReviews(Array.isArray(data) ? data : []);
    } catch (error) {
       console.error('Error fetching reviews');
    } finally {
       setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-6xl font-black text-slate-900 dark:text-white tracking-tighter">
          Critique & <span className="text-amber-500">Feedback</span>
        </h1>
        <p className="text-slate-500 font-medium text-lg mt-3">Monitor what the elite clientele is saying about your luxury creations.</p>
      </header>

      <div className="grid grid-cols-1 gap-8">
        {loading ? (
          <div className="p-20 text-center"><Loader2 className="animate-spin h-10 w-10 text-amber-500 mx-auto" /></div>
        ) : reviews.length === 0 ? (
          <div className="p-20 text-center bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-slate-800">
             <MessageSquare className="h-16 w-16 text-slate-200 dark:text-slate-800 mx-auto mb-4" />
             <p className="text-slate-400 font-bold uppercase tracking-widest text-lg">No reviews yet.</p>
          </div>
        ) : (
          reviews.map((r, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-xl border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row gap-10 hover:border-amber-500/30 transition-colors">
               <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-2xl flex-shrink-0 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-slate-700">
                  {r.image_url ? <img src={r.image_url} className="w-full h-full object-cover" /> : <Star className="text-amber-500" />}
               </div>
               <div className="flex-1 space-y-6">
                  <div className="flex justify-between items-start">
                     <div>
                        <h4 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{r.product_name}</h4>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">Reviewed by <span className="text-slate-900 dark:text-white">{r.user_name}</span></p>
                     </div>
                     <div className="flex gap-1">
                        {[1,2,3,4,5].map((star) => (
                           <Star key={star} size={20} className={cn("fill-amber-500", star <= r.rating ? "text-amber-500" : "text-slate-200 dark:text-slate-800")} />
                        ))}
                     </div>
                  </div>
                  <blockquote className="text-xl font-medium text-slate-600 dark:text-slate-300 italic leading-relaxed">
                     "{r.comment}"
                  </blockquote>
                  <div className="pt-6 border-t border-slate-50 dark:border-slate-800 flex justify-between items-center">
                     <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Published on {new Date(r.created_at).toLocaleDateString()}</span>
                     {r.is_approved ? (
                        <span className="bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">Verified Review</span>
                     ) : (
                        <span className="bg-amber-500/10 text-amber-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-amber-500/20">Pending Moderation</span>
                     )}
                  </div>
               </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
