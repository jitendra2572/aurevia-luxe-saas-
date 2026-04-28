"use client";
import { History, Search, Filter, Shield, Activity, HardDrive, Cpu, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LogsPage() {
  const logs = [
    { id: 1, admin: 'Super Admin', action: 'Created Product', target: 'Royal Gold Necklace', date: '2024-03-24 10:20:15', ip: '192.168.1.1' },
    { id: 2, admin: 'Sub Admin', action: 'Updated Order', target: 'ORD-1025', date: '2024-03-24 11:45:30', ip: '10.0.0.5' },
    { id: 3, admin: 'Super Admin', action: 'Deleted Review', target: 'REV-042', date: '2024-03-24 12:15:05', ip: '192.168.1.1' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
             <History className="h-8 w-8 text-gold" />
             Security Logs
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Audit trail for all administrative performance.</p>
        </div>
        <div className="flex items-center gap-4 bg-white dark:bg-black/80 px-4 py-2 rounded-2xl border border-gray-100 dark:border-gray-900 shadow-sm">
           <div className="flex flex-col text-right">
              <span className="text-[10px] uppercase font-bold text-gray-400">System Health</span>
              <span className="text-xs font-bold text-emerald-500 leading-tight">Optimized</span>
           </div>
           <div className="h-4 w-4 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
         <div className="lg:col-span-3">
           <div className="dashboard-card border-none bg-white dark:bg-black/60 shadow-xl shadow-gold/5 !p-0 overflow-hidden">
             <div className="bg-gray-50/50 dark:bg-gray-900/30 p-6 border-b border-gray-100 dark:border-gray-900 flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-2 rounded-xl bg-white border border-transparent px-4 py-2 w-full sm:w-96 dark:bg-black focus-within:border-gold/20 transition-all">
                  <Search className="h-4 w-4 text-gray-400" />
                  <input type="text" placeholder="Filter audit trail..." className="bg-transparent text-xs outline-none dark:text-white" />
                </div>
                <button className="btn-secondary !bg-black !text-white dark:!bg-white dark:!text-black px-6">Archive 2024</button>
             </div>
             
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                 <thead>
                   <tr className="bg-gray-50/20 dark:bg-gray-900/10">
                     <th className="table-th px-8 min-w-[150px]">Administrator</th>
                     <th className="table-th px-8 min-w-[150px]">Action</th>
                     <th className="table-th px-8 min-w-[150px]">Target</th>
                     <th className="table-th px-8 min-w-[200px]">Timestamp</th>
                     <th className="table-th px-8 min-w-[150px]">Origin IP</th>
                   </tr>
                 </thead>
                 <tbody>
                   {logs.map((log) => (
                     <tr key={log.id} className="hover:bg-gray-50 dark:hover:bg-gray-900/30 group transition-all">
                       <td className="table-td px-8 py-5">
                          <div className="flex items-center gap-3">
                             <Shield className="h-4 w-4 text-gold" />
                             <span className="font-bold text-gray-900 dark:text-white capitalize tracking-wide">{log.admin}</span>
                          </div>
                       </td>
                       <td className="table-td px-8 py-5">
                          <span className={cn(
                            "px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest",
                            log.action.includes('Created') ? 'bg-emerald-50 text-emerald-600' :
                            log.action.includes('Deleted') ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                          )}>
                             {log.action}
                          </span>
                       </td>
                       <td className="table-td px-8 py-5 font-bold font-mono text-gray-400">{log.target}</td>
                       <td className="table-td px-8 py-5 text-gray-500 font-mono text-xs">{log.date}</td>
                       <td className="table-td px-8 py-5 text-gray-400 text-xs font-mono">{log.ip}</td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
           </div>
         </div>

         <div className="space-y-6">
            <div className="dashboard-card border-none bg-black text-white p-8 relative overflow-hidden group border border-emerald-500/10 shadow-2xl shadow-emerald-500/5">
                <div className="flex items-center gap-3 mb-8">
                   <div className="h-10 w-10 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
                      <Terminal className="h-5 w-5 text-emerald-500" />
                   </div>
                   <h3 className="text-sm font-bold uppercase tracking-widest opacity-80">Real-time Stream</h3>
                </div>
                
                <div className="space-y-6 font-mono text-xs">
                   <div className="flex items-start gap-3 text-emerald-400/80">
                      <span className="opacity-30">❯</span>
                      <p>GET /api/admin/analytics [200 OK]</p>
                   </div>
                   <div className="flex items-start gap-3 text-emerald-400/80">
                      <span className="opacity-30">❯</span>
                      <p>POST /api/auth/login [102.1.05.3]</p>
                   </div>
                   <div className="flex items-start gap-3 text-white/40">
                      <span className="opacity-30">❯</span>
                      <p>System sync background task...</p>
                   </div>
                   <div className="flex items-start gap-3 text-emerald-400/80">
                      <span className="opacity-30">❯</span>
                      <p>Memory Usage: 420MB / 1GB</p>
                   </div>
                </div>
                
                <div className="mt-12 h-1 w-full bg-emerald-500/10 rounded-full overflow-hidden">
                   <div className="h-full bg-emerald-500 animate-pulse w-3/4"></div>
                </div>
            </div>
         </div>
      </div>
    </div>
  );
}
