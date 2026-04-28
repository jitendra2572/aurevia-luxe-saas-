'use client';

import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Store, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  ShieldAlert, 
  Percent, 
  FileText, 
  AlertTriangle,
  History,
  MoreVertical,
  ChevronRight,
  TrendingUp,
  Mail,
  Smartphone
} from 'lucide-react';

export default function MerchantReviewQueue() {
  const [merchants, setMerchants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMerchant, setSelectedMerchant] = useState(null);
  const [reviewForm, setReviewForm] = useState({ status: 'verified', commission_rate: 10 });

  useEffect(() => {
    fetchMerchants();
  }, []);

  const fetchMerchants = async () => {
    try {
      const res = await fetch('/api/admin/sellers');
      const data = await res.json();
      // Filter for 'pending' sellers
      setMerchants(data.filter(s => s.status === 'pending') || []);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (id) => {
    try {
      const res = await fetch('/api/admin/sellers', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...reviewForm })
      });
      if (res.ok) {
        setSelectedMerchant(null);
        fetchMerchants();
      }
    } catch (err) {
      console.error("Update Error:", err);
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center font-serif text-3xl">Vetting New Artisans...</div>;

  return (
    <div className="max-w-[1400px] mx-auto p-10 space-y-10 animate-in fade-in duration-1000">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-5xl font-serif text-[#1a1a1a] flex items-center gap-4">
            <Store className="w-12 h-12 text-amber-600" />
            Merchant Onboarding Queue
          </h1>
          <p className="text-gray-500 mt-2 text-lg">Vetting phase for new multi-vendor partners and commission assignment.</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="px-6 py-3 bg-amber-50 rounded-2xl border border-amber-100 flex items-center gap-3">
              <History className="w-5 h-5 text-amber-600" />
              <span className="text-sm font-bold text-amber-900 tracking-tight">{merchants.length} Pending Applications</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Application List (Queue) */}
        <div className="lg:col-span-2 space-y-6">
          {merchants.map((merchant) => (
            <div 
              key={merchant.id} 
              onClick={() => setSelectedMerchant(merchant)}
              className={`p-8 bg-white rounded-[2rem] border transition-all cursor-pointer group hover:shadow-xl ${selectedMerchant?.id === merchant.id ? 'border-amber-500 shadow-xl ring-2 ring-amber-50' : 'border-gray-100 shadow-sm'}`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                   <div className="w-20 h-20 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center">
                     {merchant.store_logo ? <img src={merchant.store_logo} className="w-full h-full object-cover rounded-2xl" /> : <Store className="w-8 h-8 text-gray-300" />}
                   </div>
                   <div>
                      <div className="text-2xl font-serif text-gray-900">{merchant.store_name}</div>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-400">
                         <Mail className="w-3 h-3" /> {merchant.email}
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-[10px] font-black uppercase tracking-widest text-amber-600">
                         Initial Comm: {merchant.commission_rate}%
                      </div>
                   </div>
                </div>

                <div className="flex items-center gap-3">
                   <div className="text-xs font-bold text-gray-400">{new Date(merchant.created_at).toLocaleDateString()}</div>
                   <ChevronRight className="w-5 h-5 text-gray-200 group-hover:text-amber-500 transition-all group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
          {merchants.length === 0 && (
            <div className="py-40 text-center bg-white border-2 border-dashed border-gray-100 rounded-[3rem]">
               <ShieldAlert className="w-16 h-16 text-emerald-500 mx-auto opacity-10 mb-4" />
               <p className="text-gray-400 font-serif text-xl italic">No pending applications at this time.</p>
            </div>
          )}
        </div>

        {/* Action Panel (Review Context) */}
        <div className="lg:col-span-1">
          {selectedMerchant ? (
            <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-2xl space-y-8 animate-in slide-in-from-right-4 duration-500 sticky top-10">
               <h2 className="text-2xl font-serif">Decision Console</h2>
               
               <div className="space-y-6">
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                       <FileText className="w-3 h-3" /> Verification Documents
                    </h3>
                    <div className="space-y-4">
                       <div className="flex items-center justify-between text-sm font-medium">
                          <span>Tax ID / Registration</span>
                          <span className="text-emerald-600 font-bold">{selectedMerchant.tax_id || 'Pending Scan'}</span>
                       </div>
                       <div className="flex items-center justify-between text-sm font-medium">
                          <span>Legal Identity</span>
                          <span className="text-emerald-600 font-bold flex items-center gap-1">
                             <CheckCircle2 className="w-4 h-4" /> Verified
                          </span>
                       </div>
                    </div>
                  </div>

                  {/* Decision Form */}
                  <div className="space-y-4 pt-4 border-t border-gray-50">
                     <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Merchant Status</label>
                     <div className="flex gap-2">
                        <button 
                           onClick={() => setReviewForm({...reviewForm, status: 'verified'})}
                           className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${reviewForm.status === 'verified' ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : 'border-gray-50 text-gray-300'}`}
                        >
                           Verify
                        </button>
                        <button 
                           onClick={() => setReviewForm({...reviewForm, status: 'suspended'})}
                           className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${reviewForm.status === 'suspended' ? 'border-amber-500 bg-amber-50 text-amber-600' : 'border-gray-50 text-gray-300'}`}
                        >
                           Reject
                        </button>
                     </div>
                  </div>

                  <div className="space-y-4 pb-6">
                     <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex justify-between">
                        Commission Rate <span>{reviewForm.commission_rate}%</span>
                     </label>
                     <input 
                        type="range" min="0" max="50" step="1"
                        value={reviewForm.commission_rate}
                        onChange={(e) => setReviewForm({...reviewForm, commission_rate: parseInt(e.target.value)})}
                        className="w-full accent-amber-600"
                     />
                     <div className="flex justify-between text-[8px] font-black uppercase text-gray-300">
                        <span>Starter (0%)</span>
                        <span>Luxury Tier (25%+)</span>
                     </div>
                  </div>

                  <button 
                     onClick={() => handleAction(selectedMerchant.id)}
                     className="w-full py-5 bg-[#1a1a1a] text-white font-bold rounded-2xl shadow-xl hover:bg-emerald-600 transition-all uppercase tracking-widest"
                  >
                     Finalize Decision
                  </button>
                  <p className="text-[9px] text-gray-400 text-center uppercase tracking-tighter">
                     A notification email will be sent to the merchant instantly.
                  </p>
               </div>
            </div>
          ) : (
            <div className="h-full bg-gray-50/50 rounded-[2.5rem] border-2 border-dashed border-gray-100 flex flex-col items-center justify-center p-10 text-center group">
               <TrendingUp className="w-16 h-16 text-gray-200 mb-6 group-hover:scale-110 group-hover:text-amber-200 transition-all duration-700" />
               <h3 className="text-xl font-serif text-gray-300 italic">Select an application<br/>to begin vetting.</h3>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
