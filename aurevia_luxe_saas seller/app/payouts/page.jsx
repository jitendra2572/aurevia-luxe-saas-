'use client';

import React, { useState, useEffect } from 'react';
import { 
  Wallet, 
  Clock, 
  TrendingUp, 
  Calendar, 
  CheckCircle2, 
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  DollarSign
} from 'lucide-react';

export default function PayoutsDashboard() {
  const [data, setData] = useState({ stats: {}, upcomingPayouts: [], history: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEarnings();
  }, []);

  const fetchEarnings = async () => {
    try {
      const res = await fetch('/api/earnings');
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex h-[400px] items-center justify-center font-serif text-2xl">Refining Financial Data...</div>;

  const { stats, upcomingPayouts, history } = data;

  return (
    <div className="max-w-[1400px] mx-auto p-10 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-5xl font-serif text-[#1a1a1a]">Earnings & Settlements</h1>
          <p className="text-gray-400 mt-3 text-lg font-light tracking-wide max-w-xl">
            Aurevia Luxe ensures secure transactions through a 7-day escrow period, protecting both our verified merchants and discerning clientele.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-6 py-3 rounded-2xl font-bold text-sm border border-emerald-100">
          <ShieldCheck className="w-5 h-5" />
          Verified Merchant Account 
        </div>
      </div>

      {/* Main Stats (The Luxury "Vault" Look) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Available Balance */}
        <div className="relative overflow-hidden bg-[#1a1a1a] p-10 rounded-[2.5rem] text-white shadow-2xl group transition-all hover:scale-[1.02]">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Wallet className="w-48 h-48" />
          </div>
          <div className="flex items-center gap-3 text-emerald-400 mb-4 opacity-80">
            <CheckCircle2 className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-widest">Available for Payout</span>
          </div>
          <h3 className="text-6xl font-serif mb-6">${stats.availableNow?.toLocaleString()}</h3>
          <button className="w-full py-4 bg-white text-black font-bold rounded-2xl flex items-center justify-center gap-3 transition-all hover:bg-emerald-500 hover:text-white group-hover:shadow-lg">
            Withdraw Funds
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Pending Escrow */}
        <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-between group transition-all hover:shadow-xl">
          <div>
            <div className="flex items-center gap-3 text-amber-500 mb-4 font-bold">
              <Clock className="w-5 h-5" />
              <span className="text-xs uppercase tracking-widest">In Escrow Hold (7-Day)</span>
            </div>
            <h3 className="text-5xl font-serif text-gray-900 mb-2">${stats.pendingEscrow?.toLocaleString()}</h3>
            <p className="text-sm text-gray-400">Scheduled to clear within the next few days.</p>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-50 flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
            Pending Orders <span>{upcomingPayouts.length}</span>
          </div>
        </div>

        {/* Lifetime Earnings */}
        <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-between group transition-all hover:shadow-xl">
          <div>
            <div className="flex items-center gap-3 text-blue-500 mb-4 font-bold">
              <TrendingUp className="w-5 h-5" />
              <span className="text-xs uppercase tracking-widest">Lifetime Earnings</span>
            </div>
            <h3 className="text-5xl font-serif text-gray-900 mb-2">${stats.lifeEarned?.toLocaleString()}</h3>
            <p className="text-sm text-gray-400">Total earnings after platform commission.</p>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-50 flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-widest hover:text-blue-500 transition-all cursor-pointer">
            View Full Report <ChevronRight className="w-4 h-4" />
          </div>
        </div>

      </div>

      {/* Settlement Calendar & History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Settlement Calendar */}
        <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-lg">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-serif flex items-center gap-4">
              <Calendar className="w-8 h-8 text-amber-500" />
              Upcoming Payouts
            </h2>
            <HelpCircle className="w-6 h-6 text-gray-200 cursor-help" />
          </div>

          <div className="space-y-6">
            {upcomingPayouts.map((payout, idx) => (
              <div key={idx} className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl transition-all hover:bg-gray-100/50">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-white rounded-2xl flex flex-col items-center justify-center font-bold text-gray-900 border border-gray-100 shadow-sm">
                    <span className="text-[10px] uppercase text-gray-400">Apr</span>
                    <span className="text-lg leading-none">{new Date(payout.earliest_payout_date).getDate()}</span>
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Order #{payout.order_id}</div>
                    <div className="text-xs text-gray-400 flex items-center gap-2">
                       <Clock className="w-3 h-3" />
                       Clears in {Math.max(1, Math.ceil((new Date(payout.earliest_payout_date) - new Date()) / (1000*60*60*24)))} days
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-serif text-xl text-gray-900">${payout.seller_earnings}</div>
                  <div className="text-[10px] uppercase font-bold text-amber-600 bg-amber-50 px-2 rounded-lg">Settling</div>
                </div>
              </div>
            ))}
            {upcomingPayouts.length === 0 && (
                <div className="py-20 text-center text-gray-300 italic">No scheduled payouts at this time.</div>
            )}
          </div>
        </div>

        {/* History */}
        <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-lg">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-serif flex items-center gap-4">
              <History className="w-8 h-8 text-emerald-500" />
              Recent Settlements
            </h2>
            <button className="text-sm font-bold text-gray-400 uppercase tracking-widest hover:text-black">View All</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50">
                  <th className="pb-6">Date</th>
                  <th className="pb-6">Reference</th>
                  <th className="pb-6 text-right">Settled Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {history.map((h, idx) => (
                  <tr key={idx} className="group">
                    <td className="py-6">
                      <div className="text-sm text-gray-900">{new Date(h.earliest_payout_date).toLocaleDateString()}</div>
                      <div className="text-xs text-green-500 font-bold uppercase">Paid Out</div>
                    </td>
                    <td className="py-6 font-mono text-xs text-gray-400">#ORD-{h.order_id}</td>
                    <td className="py-6 text-right font-serif text-lg text-gray-900">${h.seller_earnings}</td>
                  </tr>
                ))}
                {history.length === 0 && (
                    <tr><td colSpan="3" className="py-20 text-center text-gray-300">No settlement history available.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
