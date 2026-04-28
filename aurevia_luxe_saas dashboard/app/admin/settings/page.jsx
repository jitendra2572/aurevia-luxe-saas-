"use client";
import { Settings, Globe, Shield, CreditCard, Layout, BellRing, Loader2, Mail, Phone, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';

const settingTabs = [
  { id: 'general', name: 'General', icon: Globe },
  { id: 'security', name: 'Security', icon: Shield },
  { id: 'payment', name: 'Payments', icon: CreditCard },
  { id: 'layout', name: 'Theme & Layout', icon: Layout },
  { id: 'notify', name: 'Notifications', icon: BellRing },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    site_name: '',
    contact_email: '',
    contact_phone: '',
    address: '',
    currency: 'USD'
  });

  useEffect(() => {
    fetch('/api/admin/settings')
      .then(res => res.json())
      .then(data => {
        setSettings(data);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      if (res.ok) toast.success('Platform configuration updated!');
    } catch (err) { toast.error('Update failed'); }
    finally { setSaving(false); }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center gap-3">
         <div className="h-12 w-12 bg-gold/10 rounded-2xl flex items-center justify-center text-gold shadow-glow">
            <Settings className="h-6 w-6" />
         </div>
         <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white-100">Platform Settings</h1>
            <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold opacity-60">Global configuration engine</p>
         </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="lg:w-72 flex flex-col gap-2">
           {settingTabs.map((tab) => (
             <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-3 px-6 py-4 rounded-2xl text-sm font-bold tracking-tight transition-all group border border-transparent",
                  activeTab === tab.id 
                    ? "bg-white dark:bg-black/60 text-gold border-gray-100 dark:border-gray-900 shadow-xl shadow-gold/5 scale-105"
                    : "text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-900 hover:text-gray-900 dark:hover:text-white"
                )}
             >
                <tab.icon className={cn("h-4 w-4 transition-transform group-hover:scale-110", activeTab === tab.id ? "text-gold" : "text-gray-400 group-hover:text-gray-900")} />
                {tab.name}
             </button>
           ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 space-y-8">
           {loading ? (
               <div className="dashboard-card h-96 flex flex-col items-center justify-center text-gray-500 gap-4">
                   <Loader2 className="h-10 w-10 animate-spin text-gold" />
                   <p className="tracking-widest text-xs font-black uppercase opacity-60">Initializing core...</p>
               </div>
           ) : (
               <div className="dashboard-card animate-in border-none bg-white dark:bg-black/40 shadow-2xl shadow-gold/5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                  
                  <h3 className="text-xl font-black text-gray-900 dark:text-white mb-10 border-b border-gray-50 dark:border-gray-950 pb-8 capitalize flex items-center gap-3 tracking-tight">
                    <span className="h-2 w-2 rounded-full bg-gold"></span>
                    {activeTab} Domain Configuration
                  </h3>
                  
                  {activeTab === 'general' ? (
                      <div className="space-y-8 max-w-2xl relative z-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                           <div className="space-y-3">
                              <label className="label-text flex items-center gap-2"><Globe className="h-3 w-3" /> Platform Identity</label>
                              <input type="text" className="input-field" value={settings.site_name} onChange={e => setSettings({...settings, site_name: e.target.value})} />
                              <p className="text-[10px] text-gray-400 italic">Overrides SEO titles and email branding.</p>
                           </div>

                           <div className="space-y-3">
                              <label className="label-text flex items-center gap-2"><CreditCard className="h-3 w-3" /> Default Tender</label>
                              <select className="input-field" value={settings.currency} onChange={e => setSettings({...settings, currency: e.target.value})}>
                                 <option value="USD">USD - Imperial Dollar</option>
                                 <option value="EUR">EUR - Royal Euro</option>
                                 <option value="GBP">GBP - British Pound</option>
                                 <option value="INR">INR - Indian Rupee</option>
                              </select>
                           </div>

                           <div className="space-y-3">
                              <label className="label-text flex items-center gap-2"><Mail className="h-3 w-3" /> Concierge Email</label>
                              <input type="email" className="input-field" value={settings.contact_email} onChange={e => setSettings({...settings, contact_email: e.target.value})} />
                           </div>

                           <div className="space-y-3">
                              <label className="label-text flex items-center gap-2"><Phone className="h-3 w-3" /> Customer Hotline</label>
                              <input type="text" className="input-field" value={settings.contact_phone} onChange={e => setSettings({...settings, contact_phone: e.target.value})} />
                           </div>

                           <div className="col-span-full space-y-3">
                              <label className="label-text flex items-center gap-2"><MapPin className="h-3 w-3" /> Flagship Address</label>
                              <textarea className="input-field min-h-[100px] py-4 resize-none" value={settings.address} onChange={e => setSettings({...settings, address: e.target.value})}></textarea>
                           </div>
                        </div>

                        <div className="pt-10 flex gap-4 border-t border-gray-50 dark:border-gray-950">
                           <button 
                             disabled={saving}
                             onClick={handleSave}
                             className="btn-primary px-12 py-4 shadow-2xl shadow-gold/20 flex items-center gap-3 text-sm font-black tracking-widest uppercase"
                           >
                             {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Settings className="h-4 w-4" />}
                             {saving ? 'Syncing...' : 'Deploy Changes'}
                           </button>
                           <button className="btn-secondary px-8 font-bold text-xs uppercase tracking-widest">Rollback</button>
                        </div>
                     </div>
                  ) : (
                      <div className="h-64 flex flex-col items-center justify-center text-center">
                          <div className="h-16 w-16 bg-gray-50 dark:bg-gray-950 rounded-full flex items-center justify-center mb-4 text-gray-300">
                             <Shield className="h-8 w-8" />
                          </div>
                          <h4 className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em]">Restricted Partition</h4>
                          <p className="text-xs text-gray-500 mt-2">These parameters are currently locked for your admin tier.</p>
                      </div>
                  )}
               </div>
           )}
        </div>
      </div>
    </div>
  );
}
