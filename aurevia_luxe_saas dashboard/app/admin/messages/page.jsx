"use client";
import { MessageSquare, Search, Send, User, MoreVertical, Loader2, CheckCircle, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function MessagesPage() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  const fetchInquiries = async () => {
    try {
      const res = await fetch('/api/admin/messages');
      if (res.ok) {
        const data = await res.json();
        setInquiries(data);
        if (data.length > 0 && !selectedInquiry) setSelectedInquiry(data[0]);
      }
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchInquiries(); }, []);

  const handleUpdateStatus = async (id, status) => {
      try {
          const res = await fetch('/api/admin/messages', {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ id, status })
          });
          if (res.ok) {
              toast.success('Status updated');
              fetchInquiries();
          }
      } catch (err) { toast.error('Update failed'); }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex items-stretch gap-6 pb-4">
      {/* Sidebar List */}
      <div className="w-80 flex flex-col dashboard-card !p-0 overflow-hidden relative border-none shadow-xl shadow-gold/5 bg-white dark:bg-black/60">
        <div className="p-6 border-b border-gray-100 dark:border-gray-900 bg-gray-50/50 dark:bg-gray-900/30">
           <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-gold" />
              Inquiries
           </h3>
           <div className="mt-4 flex items-center gap-2 rounded-xl bg-white dark:bg-black border border-gray-200/50 dark:border-gray-800/50 px-3 py-1.5 focus-within:border-gold/20 transition-all">
              <Search className="h-4 w-4 text-gray-400" />
              <input type="text" placeholder="Search inquiries..." className="bg-transparent text-xs outline-none dark:text-white" />
           </div>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
           {loading ? (
               <div className="p-10 flex flex-col items-center justify-center gap-4 text-gray-400">
                   <Loader2 className="h-6 w-6 animate-spin text-gold" />
                   <p className="text-[10px] uppercase font-bold tracking-widest">Awaiting Messages...</p>
               </div>
           ) : inquiries.length === 0 ? (
               <div className="p-10 text-center text-gray-400 uppercase tracking-widest text-[10px] font-bold">No messages.</div>
           ) : inquiries.map((mq) => (
             <div 
                key={mq.id} 
                onClick={() => setSelectedInquiry(mq)}
                className={cn(
                  "p-5 cursor-pointer flex items-center gap-4 transition-all duration-300 border-l-4",
                  selectedInquiry?.id === mq.id 
                    ? "bg-gold/5 border-gold dark:bg-gold/10" 
                    : "border-transparent hover:bg-gray-50 dark:hover:bg-gray-900 hover:border-gray-200 dark:hover:border-gray-800"
                )}
             >
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-gold/20 to-gold/5 flex items-center justify-center font-bold text-gold shrink-0 border border-gold/5 uppercase">
                   {mq.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                   <div className="flex justify-between items-center mb-1">
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">{mq.name}</h4>
                      <span className="text-[10px] text-gray-400 font-mono shrink-0 uppercase">{mq.status === 'new' ? 'New' : mq.status}</span>
                   </div>
                   <p className="text-xs text-gray-500 truncate leading-relaxed">{mq.subject || mq.message}</p>
                </div>
                {mq.status === 'new' && <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_10px_rgba(212,175,55,0.8)]"></span>}
             </div>
           ))}
        </div>
      </div>

      {/* Main Mail Window */}
      {selectedInquiry ? (
          <div className="flex-1 flex flex-col dashboard-card !p-0 overflow-hidden relative border-none shadow-xl shadow-gold/5 bg-white dark:bg-black/60">
             <div className="p-8 border-b border-gray-100 dark:border-gray-900 flex items-center justify-between bg-white dark:bg-black/80 z-10">
                <div className="flex items-center gap-6">
                   <div className="h-16 w-16 rounded-2xl bg-gold/10 flex items-center justify-center text-gold font-bold text-2xl border border-gold/10 uppercase">{selectedInquiry.name.charAt(0)}</div>
                   <div>
                      <h4 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{selectedInquiry.name}</h4>
                      <p className="text-[11px] text-gray-400 flex items-center gap-2 font-bold uppercase tracking-widest"><User className="h-3 w-3" /> {selectedInquiry.email}</p>
                   </div>
                </div>
                <div className="flex items-center gap-4">
                    <span className={cn(
                      "px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border",
                      selectedInquiry.status === 'new' ? 'bg-amber-100 text-amber-700 border-amber-200' : 'bg-emerald-100 text-emerald-700 border-emerald-200'
                    )}>{selectedInquiry.status}</span>
                    <button className="p-2 text-gray-400 hover:text-black dark:hover:text-white transition-colors"><MoreVertical className="h-5 w-5" /></button>
                </div>
             </div>
    
             <div className="flex-1 overflow-y-auto p-12 space-y-8 bg-[radial-gradient(#d4af3705_1px,transparent_1px)] [background-size:20px_20px] custom-scrollbar">
                <div className="space-y-4">
                   <p className="text-[10px] text-gold font-black uppercase tracking-widest flex items-center gap-2"><Clock className="h-3 w-3" /> Inquiry Received On {new Date(selectedInquiry.created_at).toLocaleString()}</p>
                   <h2 className="text-3xl font-serif text-gray-900 dark:text-white leading-tight">{selectedInquiry.subject || 'Member Inquiry'}</h2>
                   <div className="h-1 w-12 bg-gold/20 rounded-full"></div>
                </div>
                <div className="bg-gray-50/50 dark:bg-gray-950/20 p-10 rounded-[40px] border border-gray-100/50 dark:border-gray-900/50">
                    <p className="text-gray-700 dark:text-gray-300 italic text-xl leading-relaxed font-serif">"{selectedInquiry.message}"</p>
                </div>
             </div>
    
             <div className="p-8 border-t border-gray-100 dark:border-gray-900 bg-white dark:bg-black/80 flex items-center gap-4 justify-between">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => handleUpdateStatus(selectedInquiry.id, 'closed')}
                        className="btn-secondary !bg-emerald-50 !text-emerald-600 !border-emerald-100 flex items-center gap-2 text-xs font-bold px-6 py-3"
                    >
                        <CheckCircle className="h-4 w-4" />
                        Mark As Resolved
                    </button>
                </div>
                <div className="flex items-center gap-4">
                   <p className="text-xs text-gray-400 font-medium">Protocol ID: #INQ-{selectedInquiry.id}</p>
                </div>
             </div>
          </div>
      ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400 dashboard-card bg-white dark:bg-black/60 shadow-xl shadow-gold/5">
              <MessageSquare className="h-16 w-16 opacity-10 mb-6" />
              <p className="uppercase tracking-[0.3em] font-black text-xs opacity-50">Please select an inquiry to view dossier</p>
          </div>
      )}
    </div>
  );
}
