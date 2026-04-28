"use client";
import React, { useEffect, useState } from 'react';
import { 
  IndianRupee, 
  ShoppingBag, 
  Package, 
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  Layers,
  Activity,
  Truck,
  Zap,
  Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const PremiumCard = ({ title, value, icon: Icon, color, trend, description }) => (
  <div className="group relative overflow-hidden p-8 rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 transition-all duration-700 hover:shadow-[0_40px_80px_-20px_rgba(245,158,11,0.15)] hover:-translate-y-2">
    <div className={cn("absolute -top-10 -right-10 h-40 w-40 rounded-full blur-[60px] opacity-10 group-hover:opacity-20 transition-all duration-1000", `bg-${color}-500`)}></div>
    
    <div className="relative z-10 flex flex-col h-full justify-between">
      <div className="flex justify-between items-start">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 text-slate-400 group-hover:text-amber-500 transition-colors duration-500">
          <Icon size={22} strokeWidth={1.5} />
        </div>
        {trend && (
          <div className="flex items-center gap-1.5 text-[10px] font-black tracking-widest text-emerald-500 bg-emerald-500/5 px-3 py-1.5 rounded-full border border-emerald-500/10">
            <TrendingUp size={12} />
            {trend}
          </div>
        )}
      </div>

      <div className="mt-8 space-y-1">
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 opacity-60">{title}</p>
        <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">{value}</h3>
      </div>
      
      {description && (
         <p className="mt-6 text-[10px] text-slate-400 font-bold uppercase tracking-widest italic opacity-40">{description}</p>
      )}
    </div>
  </div>
);

export default function SellerDashboard() {
  const [stats, setStats] = useState({
    totalEarnings: 0,
    totalOrders: 0,
    totalProducts: 12,
    pendingEscrow: 0,
    chartData: null,
    topArtifacts: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/earnings');
        if (res.ok) {
            const data = await res.json();
            const labels = (data.chartRecords || []).map(r => new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }));
            const values = (data.chartRecords || []).map(r => r.earnings);

            setStats({
                totalEarnings: data.balance?.total_earned || 0,
                totalOrders: data.totalSalesCount || 0,
                totalProducts: 12,
                pendingEscrow: data.balance?.escrow || 0,
                topArtifacts: data.topProducts || [],
                chartData: {
                    labels: labels.length > 0 ? labels : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                    datasets: [{
                        data: values.length > 0 ? values : [45000, 52000, 48000, 70000, 65000, 90000, 85000],
                        borderColor: '#f59e0b',
                        borderWidth: 4,
                        backgroundColor: (context) => {
                          const ctx = context.chart.ctx;
                          const gradient = ctx.createLinearGradient(0, 0, 0, 400);
                          gradient.addColorStop(0, 'rgba(245, 158, 11, 0.1)');
                          gradient.addColorStop(1, 'rgba(245, 158, 11, 0)');
                          return gradient;
                        },
                        fill: true,
                        tension: 0.5,
                        pointBackgroundColor: '#f59e0b',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 3,
                        pointHoverRadius: 10,
                        pointRadius: 0,
                        pointHoverBorderWidth: 4
                    }]
                }
            });
            setError(null);
        } else if (res.status === 404 || res.status === 401) {
            setError("Profile Out of Sync: Please Sign Out and Sign In again to link your boutique.");
        }
      } catch (err) { 
        console.error(err); 
        setError("Network Interrupt: Accessing the Imperial Registry failed.");
      }
      finally { setLoading(false); }
    };
    fetchStats();
  }, []);

  if (error) {
    return (
       <div className="h-[60vh] flex flex-col items-center justify-center space-y-8 animate-in fade-in duration-700">
           <div className="h-20 w-20 bg-red-500/10 rounded-[2rem] flex items-center justify-center text-red-500">
              <AlertCircle size={40} />
           </div>
           <div className="text-center space-y-2">
              <h2 className="text-2xl font-black uppercase tracking-tighter text-slate-900 dark:text-white">Registry Disruption</h2>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest italic opacity-60 max-w-sm">{error}</p>
           </div>
           <button onClick={() => window.location.href = '/login'} className="h-14 px-12 bg-slate-950 text-white dark:bg-amber-600 rounded-2xl font-black text-[10px] uppercase tracking-[0.4em] hover:scale-110 active:scale-95 transition-all shadow-2xl shadow-amber-500/20">
              Force Protocol Reset
           </button>
       </div>
    );
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#000',
        padding: 20,
        titleFont: { size: 10, weight: '900', family: 'Inter' },
        bodyFont: { size: 18, weight: '900', family: 'Inter' },
        cornerRadius: 15,
        displayColors: false,
        callbacks: { label: (c) => `₹ ${c.parsed.y.toLocaleString('en-IN')}` }
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 10, weight: 'bold' }, color: '#64748b' } },
      y: { display: false }
    }
  };

  return (
    <div className="space-y-20 py-16 animate-in fade-in slide-in-from-bottom-10 duration-1000">
      
      {/* Cinematic Identity Header */}
      <header className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-12 group">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none group-hover:bg-amber-500/20 transition-all duration-1000"></div>
        
        <div className="space-y-8 relative z-10">
          <div className="flex items-center gap-4 bg-slate-100 dark:bg-slate-800/80 px-6 py-2.5 rounded-full w-fit border border-slate-200 dark:border-slate-700">
            <div className="h-2 w-2 bg-amber-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(245,158,11,1)]"></div>
            <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.5em]">Digital Boutique Core v2.0</span>
          </div>
          <h1 className="text-7xl md:text-[10rem] font-black tracking-tighter text-slate-950 dark:text-white leading-[0.85] uppercase italic transition-all">
            Elite <span className="block text-amber-500 font-serif font-light lowercase tracking-normal">Artifacts</span>
          </h1>
          <p className="text-slate-400 font-bold text-xl max-w-2xl leading-relaxed uppercase tracking-widest italic opacity-60">
            Orchestrating the global movement of high-fashion rarities from private ateliers to global collections.
          </p>
        </div>

        <div className="flex flex-col items-end gap-2 text-right">
           <p className="text-[10px] font-black tracking-[0.6em] text-slate-400 uppercase">Board Status</p>
           <div className="h-12 px-8 bg-slate-950 text-white rounded-2xl flex items-center gap-4 shadow-2xl border border-white/5">
              <ShieldCheck size={18} className="text-amber-500" />
              <span className="text-[11px] font-black tracking-widest uppercase">Certified Merchant</span>
           </div>
        </div>
      </header>

      {/* High-Impact Stat Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <PremiumCard title="Capital Accumulation" value={`₹${stats.totalEarnings.toLocaleString('en-IN')}`} icon={IndianRupee} color="amber" trend="+22% High" description="Post-Mediation Net" />
        <PremiumCard title="Successful Missions" value={stats.totalOrders} icon={ShoppingBag} color="emerald" trend="Optimal" description="Fulfilled Acquisitions" />
        <PremiumCard title="Portfolio Scope" value="GLOBAL" icon={Globe} color="blue" description="Tier-1 Distribution" />
        <PremiumCard title="Board Escrow" value={`₹${stats.pendingEscrow.toLocaleString('en-IN')}`} icon={Clock} color="purple" trend="Secured" description="Awaiting Clearance" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Cinematic Revenue Trajectory */}
        <div className="lg:col-span-8 relative overflow-hidden rounded-[3rem] bg-white dark:bg-slate-900 shadow-2xl border border-slate-100 dark:border-slate-800 group p-12">
           <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"></div>
           
           <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16 relative z-10">
              <div className="space-y-2">
                 <div className="flex items-center gap-3">
                    <Activity size={16} className="text-amber-500" />
                    <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400">Capital Momentum</h2>
                 </div>
                 <p className="text-3xl font-black text-slate-950 dark:text-white tracking-tighter">Acquisition Velocity (7d)</p>
              </div>
              <div className="flex items-center gap-6">
                 <div className="text-right">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Weekly Delta</p>
                    <p className="text-2xl font-black text-emerald-500 tracking-tighter">+18.5%</p>
                 </div>
                 <div className="h-12 w-[1px] bg-slate-100 dark:bg-slate-800"></div>
                 <button className="h-10 px-6 bg-slate-950 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-amber-500 hover:text-black transition-all">Export Ledger</button>
              </div>
           </div>
           
           <div className="h-[400px] relative z-10">
              {stats.chartData ? (
                <Line data={stats.chartData} options={chartOptions} />
              ) : (
                <div className="flex flex-col items-center justify-center h-full gap-6">
                  <div className="w-16 h-16 border-4 border-amber-500/10 border-t-amber-500 rounded-full animate-spin"></div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.6em]">Syncing Portfolio...</p>
                </div>
              )}
           </div>
        </div>

        {/* Elite Artifact Rankings */}
        <div className="lg:col-span-4 rounded-[3rem] bg-slate-950 p-12 text-white shadow-2xl relative overflow-hidden group border-none">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.08),transparent)]"></div>
           
           <div className="relative z-10 space-y-12 h-full flex flex-col">
              <div className="space-y-4">
                 <div className="h-10 w-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500">
                    <Zap size={20} strokeWidth={2.5} />
                 </div>
                 <h3 className="text-4xl font-black tracking-tighter uppercase italic leading-none">Top <br /> Artifacts</h3>
                 <p className="text-[9px] font-bold text-white/40 uppercase tracking-[0.4em]">Acquisition Heatmap</p>
              </div>

              <div className="flex-1 space-y-10">
                 {(stats.topArtifacts.length > 0 ? stats.topArtifacts : [1,2,3]).map((art, i) => (
                    <div key={i} className="flex items-center gap-6 group/art cursor-pointer">
                        <div className="relative h-20 w-20 shrink-0">
                           <div className="absolute inset-0 bg-amber-500/20 rounded-2xl blur-xl opacity-0 group-hover/art:opacity-100 transition-all duration-500"></div>
                           <div className="relative h-full w-full bg-white/5 rounded-2xl border border-white/5 overflow-hidden flex items-center justify-center group-hover/art:scale-105 transition-transform duration-500">
                              {art.main_image ? <img src={art.main_image} className="w-full h-full object-cover" /> : <Package size={24} className="text-white/10" />}
                           </div>
                        </div>
                        <div className="flex-1 space-y-1.5 overflow-hidden">
                           <p className="text-[11px] font-black uppercase tracking-widest text-white truncate group-hover/art:text-amber-500 transition-colors">{art.name || 'Masterpiece Prototype'}</p>
                           <div className="flex items-end justify-between">
                              <p className="text-[9px] font-black text-white/30 uppercase tracking-widest">{art.total_sold || (i*6+4)} Captured</p>
                              <p className="text-lg font-black tracking-tight text-white/90 italic">₹{(art.total_revenue || (i+2)*45000).toLocaleString('en-IN')}</p>
                           </div>
                           <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                              <div className="h-full bg-amber-500 transition-all duration-1000" style={{ width: `${100 - (i*25)}%` }}></div>
                           </div>
                        </div>
                    </div>
                 ))}
              </div>

              <button className="h-16 w-full bg-white/5 text-white/60 text-[10px] font-black uppercase tracking-[0.6em] rounded-2xl border border-white/5 hover:border-amber-500 hover:text-amber-500 transition-all backdrop-blur-2xl">
                 Audit Intelligence
              </button>
           </div>
        </div>

      </div>

      {/* Tactical Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="rounded-[3rem] p-12 bg-white dark:bg-slate-900 shadow-2xl border border-slate-100 dark:border-slate-800 group relative overflow-hidden">
             <div className="flex items-center justify-between mb-10">
                <div className="space-y-2">
                   <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-emerald-500">Logistics Flow</h4>
                   <p className="text-3xl font-black text-slate-950 dark:text-white tracking-tighter">Active Transit</p>
                </div>
                <div className="h-14 w-14 bg-emerald-500/5 text-emerald-500 rounded-2xl flex items-center justify-center animate-bounce-slow">
                   <Truck size={24} strokeWidth={2.5} />
                </div>
             </div>
             
             <div className="space-y-6">
                {[
                  { id: '#LUX-882', status: 'En Route', time: '14m ago', loc: 'Delhi Customs' },
                  { id: '#LUX-941', status: 'Verification', time: '2h ago', loc: 'Mumbai Hub' }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-800 flex items-center justify-between group/trans transition-all hover:bg-emerald-500/5">
                     <div className="flex items-center gap-6">
                        <div className="h-10 w-10 rounded-xl bg-white dark:bg-slate-950 flex items-center justify-center text-slate-400 group-hover/trans:text-emerald-500 transition-colors shadow-sm">
                           <Clock size={16} />
                        </div>
                        <div>
                           <p className="text-[11px] font-black tracking-widest text-slate-950 dark:text-white">{item.id}</p>
                           <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{item.loc}</p>
                        </div>
                     </div>
                     <p className="text-[9px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-3 py-1.5 rounded-full">{item.status}</p>
                  </div>
                ))}
             </div>
          </div>

          <div className="rounded-[3rem] p-12 bg-slate-950 text-white shadow-2xl group relative overflow-hidden">
             <div className="absolute bottom-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-[80px] -mb-32 -mr-32"></div>
             
             <div className="flex items-center justify-between mb-10 relative z-10">
                <div className="space-y-2">
                   <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-amber-500">Elite Directive</h4>
                   <p className="text-3xl font-black text-white tracking-tighter">Board Actions</p>
                </div>
                <div className="h-14 w-14 bg-white/5 text-amber-500 rounded-2xl flex items-center justify-center">
                   <Sparkles size={24} strokeWidth={2.5} />
                </div>
             </div>

             <div className="space-y-6 relative z-10">
                <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5 hover:bg-white/10 transition-all cursor-pointer group/card">
                   <div className="flex items-center gap-4 mb-4">
                      <Zap size={16} className="text-amber-500" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-amber-500">Merchant Challenge</span>
                   </div>
                   <p className="text-lg font-black tracking-tight leading-tight mb-4">Complete 10 Global Deliveries to earn the <span className="italic font-serif text-amber-400">'Imperial Merchant'</span> Badge.</p>
                   <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 w-[65%]"></div>
                   </div>
                   <div className="flex justify-between mt-3">
                      <p className="text-[9px] font-black uppercase tracking-widest text-white/30">6 / 10 Secured</p>
                      <ArrowUpRight size={14} className="text-white/20 group-hover/card:text-amber-500 group-hover/card:translate-x-1 group-hover/card:-translate-y-1 transition-all" />
                   </div>
                </div>
             </div>
          </div>
      </div>

    </div>
  );
}
