"use client";
import { MessageSquare, Plus, Trash2, Loader2, ListOrdered, Tag } from "lucide-react";
import { useState, useEffect } from 'react';
import { toast } from 'sonner';

export default function AdminFAQPage() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newFaq, setNewFaq] = useState({
      category: '',
      question: '',
      answer: '',
      sort_order: 0
  });

  const fetchFaqs = async () => {
    try {
      const res = await fetch('/api/admin/faq');
      if (res.ok) setFaqs(await res.json());
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchFaqs(); }, []);

  const handleCreate = async (e) => {
      e.preventDefault();
      try {
          const res = await fetch('/api/admin/faq', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(newFaq)
          });
          if (res.ok) {
              toast.success('FAQ Added');
              setNewFaq({ category: '', question: '', answer: '', sort_order: 0 });
              setShowAdd(false);
              fetchFaqs();
          }
      } catch (err) { toast.error('Creation failed'); }
  };

  const handleDelete = async (id) => {
      if (!confirm('Delete this entry?')) return;
      try {
          await fetch(`/api/admin/faq?id=${id}`, { method: 'DELETE' });
          toast.success('Deleted');
          fetchFaqs();
      } catch (err) { toast.error('Deletion failed'); }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white flex items-center gap-3">
             <MessageSquare className="h-8 w-8 text-gold" />
             Knowledge Base
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 uppercase tracking-widest text-[10px] font-bold opacity-60">Architect the public intelligence repository</p>
        </div>
        <button onClick={() => setShowAdd(!showAdd)} className="btn-primary w-full sm:w-auto min-w-[200px]">
          <Plus className="h-4 w-4" />
          {showAdd ? 'Archives' : 'New Entry'}
        </button>
      </div>

      {showAdd ? (
          <div className="max-w-3xl mx-auto dashboard-card animate-in border-none shadow-premium bg-white dark:bg-black/60">
              <h3 className="text-xl font-black mb-10 border-b border-gray-50 dark:border-gray-950 pb-8 uppercase tracking-tight">Draft New Intelligence Entry</h3>
              <form onSubmit={handleCreate} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="md:col-span-1">
                          <label className="label-text">Domain Category</label>
                          <input required type="text" className="input-field" placeholder="e.g. LOGISTICS / CRAFT" value={newFaq.category} onChange={e => setNewFaq({...newFaq, category: e.target.value})} />
                      </div>
                      <div className="md:col-span-1">
                          <label className="label-text">Display Hierarchy (Weight)</label>
                          <input type="number" className="input-field" value={newFaq.sort_order} onChange={e => setNewFaq({...newFaq, sort_order: Number(e.target.value)})} />
                      </div>
                      <div className="col-span-full">
                          <label className="label-text">Public Inquiry (Question)</label>
                          <input required type="text" className="input-field border-gold/10" placeholder="State the inquiry clearly..." value={newFaq.question} onChange={e => setNewFaq({...newFaq, question: e.target.value})} />
                      </div>
                      <div className="col-span-full">
                          <label className="label-text">Concierge Response (Answer)</label>
                          <textarea required className="input-field min-h-[150px] py-4" placeholder="Provide the definitive solution..." value={newFaq.answer} onChange={e => setNewFaq({...newFaq, answer: e.target.value})}></textarea>
                      </div>
                  </div>
                  <button type="submit" className="btn-primary w-full py-5 text-xs font-black tracking-[0.2em] uppercase shadow-2xl shadow-gold/20">Commit to Repository</button>
              </form>
          </div>
      ) : (
          <div className="grid grid-cols-1 gap-6">
            {loading ? (
                <div className="h-64 flex flex-col items-center justify-center gap-6 text-gray-400">
                    <Loader2 className="h-10 w-10 animate-spin text-gold" />
                    <p className="font-black tracking-widest text-[10px] uppercase opacity-40">Synchronizing Vault...</p>
                </div>
            ) : faqs.length === 0 ? (
                <div className="h-96 flex flex-col items-center justify-center gap-6 border-dashed border-2 border-gray-100 dark:border-gray-900 rounded-[50px] bg-white dark:bg-black/20">
                    <MessageSquare className="h-12 w-12 opacity-10" />
                    <p className="text-xs font-black uppercase tracking-[0.3em] opacity-40">The repository is currently void of inquiries.</p>
                </div>
            ) : (
                faqs.map((faq) => (
                  <div key={faq.id} className="dashboard-card border-none bg-white dark:bg-black/40 shadow-xl shadow-gold/5 flex flex-col p-8 group relative overflow-hidden transition-all hover:translate-x-2">
                     <div className="flex flex-col md:flex-row justify-between gap-8">
                        <div className="flex-1 space-y-4">
                            <div className="flex items-center gap-4">
                                <span className="px-3 py-1 bg-gold/10 text-gold text-[9px] font-black uppercase tracking-widest rounded-lg border border-gold/10 italic flex items-center gap-1.5"><Tag className="h-2.5 w-2.5" /> {faq.category}</span>
                                <span className="text-[10px] text-gray-400 font-mono uppercase">Position #{faq.sort_order}</span>
                            </div>
                            <h3 className="text-xl font-serif text-gray-900 dark:text-white-100 leading-tight italic">"{faq.question}"</h3>
                            <p className="text-xs text-gray-500 leading-relaxed font-light dark:text-gray-400 border-l-2 border-gold/5 pl-6 py-2 uppercase tracking-widest">{faq.answer}</p>
                        </div>
                        <div className="flex items-center gap-3 self-end md:self-center">
                            <button className="h-10 w-10 bg-gray-50 dark:bg-gray-900 rounded-xl flex items-center justify-center text-gray-400 hover:text-gold transition-colors"><ListOrdered className="h-4 w-4" /></button>
                            <button onClick={() => handleDelete(faq.id)} className="h-10 w-10 bg-red-50 dark:bg-red-950/20 rounded-xl flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all"><Trash2 className="h-4 w-4" /></button>
                        </div>
                     </div>
                  </div>
                ))
            )}
          </div>
      )}
    </div>
  );
}
