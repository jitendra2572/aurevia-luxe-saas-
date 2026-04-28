"use client";
import React, { useState, useEffect } from 'react';
import { 
  User, 
  Store, 
  CreditCard, 
  Shield, 
  Bell, 
  Save, 
  Loader2, 
  Camera, 
  Layout, 
  FileText,
  Lock,
  Sparkles,
  ShieldCheck,
  Building2,
  ChevronRight,
  TrendingUp,
  Image as ImageIcon
} from 'lucide-react';
import { CldUploadWidget } from 'next-cloudinary';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function SettingsView() {
  const [activeTab, setActiveTab] = useState('shop');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState({
    shop_name: '',
    description: '',
    logo_url: '',
    banner_url: '',
    gst_number: '',
    business_license: '',
    bank_account_number: '',
    ifsc_code: '',
    bank_name: '',
    account_holder_name: '',
    user_name: '',
    avatar_url: '',
    email: '',
    status: '',
    aadhar_card_url: '',
    pan_card_url: '',
    bank_passbook_url: '',
    gst_certificate_url: ''
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/seller/profile');
      if (res.ok) {
        const data = await res.json();
        setProfile(data);
      }
    } catch (error) {
      toast.error('Failed to load profile settings');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/seller/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });
      if (res.ok) {
        toast.success('Boutique protocol synchronized');
      } else {
        const data = await res.json();
        toast.error(data.error || 'Failed to sync settings');
      }
    } catch (error) {
      toast.error('Internal Synchronization Failure');
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: 'shop', name: 'Boutique Profile', icon: Store },
    { id: 'verification', name: 'Verification Documents', icon: ShieldCheck },
    { id: 'banking', name: 'Settlement Vault', icon: CreditCard },
    { id: 'account', name: 'Curator Identity', icon: User },
    { id: 'security', name: 'Security Logic', icon: Shield },
  ];

  if (loading) return (
    <div className="h-[60vh] flex flex-col items-center justify-center space-y-8">
        <div className="h-16 w-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-400 font-black tracking-[0.6em] uppercase text-[10px] italic">Accessing Imperial Registry...</p>
    </div>
  );

  return (
    <div className="space-y-16 py-12 animate-in fade-in duration-1000">
      <header className="flex flex-col gap-6 border-b border-slate-50 dark:border-slate-800 pb-16">
        <div className="flex items-center gap-4 bg-amber-500/10 px-6 py-3 rounded-full w-fit border border-amber-500/20">
           <ShieldCheck size={14} className="text-amber-500 animate-pulse" />
           <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.4em]">Governance Protocol</span>
        </div>
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 dark:text-white leading-none">
            Master <span className="text-amber-500 italic font-serif">Registry</span>
          </h1>
          <p className="text-slate-500 font-medium text-xl max-w-4xl leading-relaxed italic">
            Refine your boutique's presence, secure your artifact settlement assets, and manage the elite curator identity of your brand.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
         {/* Navigation Arch */}
         <div className="lg:col-span-3 space-y-4">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "w-full flex items-center justify-between px-10 py-7 rounded-[2rem] transition-all duration-700 font-black uppercase text-[10px] tracking-[0.3em] group relative overflow-hidden shadow-sm",
                    isActive 
                      ? "bg-slate-950 text-white dark:bg-amber-600 shadow-2xl scale-[1.02]" 
                      : "text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 hover:text-slate-900 dark:hover:text-white"
                  )}
                >
                  <div className="flex items-center gap-6 relative z-10">
                    <Icon size={18} className={cn("transition-transform duration-500", isActive && "rotate-12")} />
                    <span>{tab.name}</span>
                  </div>
                  {isActive && <ChevronRight size={14} />}
                  {isActive && <motion.div layoutId="tab-highlight" className="absolute left-0 top-0 bottom-0 w-2 bg-amber-500" />}
                </button>
              );
            })}
         </div>

         {/* Protocol Terminal */}
         <div className="lg:col-span-9">
            <form onSubmit={handleUpdateProfile} className="bg-white dark:bg-slate-900 p-12 lg:p-20 rounded-[4.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 space-y-16 relative overflow-hidden group shadow-amber-500/5">
               
               {activeTab === 'shop' && (
                  <div className="space-y-12 animate-in fade-in slide-in-from-right-10 duration-700">
                     <div className="flex justify-between items-center border-b border-slate-50 dark:border-slate-800 pb-10">
                        <div className="space-y-2">
                           <h3 className="text-3xl font-black uppercase tracking-tighter flex items-center gap-4 text-slate-900 dark:text-white italic font-serif">Boutique Identity</h3>
                           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Merchant Class Status: {profile.status === 'verified' ? 'Premium Heritage' : 'Pend-Audit'}</p>
                        </div>
                        <Sparkles className="text-amber-500/20 w-12 h-12" />
                     </div>

                     <div className="space-y-12">
                         {/* Banner Upload */}
                         <div className="space-y-6">
                            <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 block px-4 italic">Boutique Cinematic Banner</label>
                            <CldUploadWidget uploadPreset="ml_default" onSuccess={(r) => setProfile({...profile, banner_url: r.info.secure_url})}>
                               {({ open }) => (
                                  <div onClick={() => open()} className="h-48 md:h-64 rounded-[2.5rem] border-2 border-dashed border-slate-100 dark:border-slate-800 overflow-hidden group/banner cursor-pointer hover:border-amber-500/40 transition-all relative">
                                     {profile.banner_url ? (
                                        <img src={profile.banner_url} className="w-full h-full object-cover transition-transform duration-[5s] group-hover/banner:scale-110" />
                                     ) : (
                                        <div className="flex flex-col items-center justify-center h-full bg-slate-50 dark:bg-slate-800/40 text-slate-400 text-center p-8">
                                            <ImageIcon size={32} className="mb-4 opacity-40" />
                                            <p className="text-[9px] font-black uppercase tracking-[0.5em]">Digitize Imperial Banner</p>
                                        </div>
                                     )}
                                     <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/banner:opacity-100 transition-all"> <Camera className="text-white w-8 h-8" /> </div>
                                  </div>
                               )}
                            </CldUploadWidget>
                         </div>

                         <div className="grid grid-cols-1 md:grid-cols-10 gap-16">
                            {/* Logo Upload */}
                            <div className="md:col-span-3 space-y-6">
                               <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 block px-4 italic text-center">Boutique Insignia</label>
                               <div className="flex justify-center">
                                  <CldUploadWidget uploadPreset="ml_default" onSuccess={(r) => setProfile({...profile, logo_url: r.info.secure_url})}>
                                     {({ open }) => (
                                        <div onClick={() => open()} className="w-40 h-40 rounded-[3rem] border-4 border-slate-100 dark:border-slate-800 overflow-hidden relative shadow-2xl cursor-pointer group/logo bg-white">
                                           {profile.logo_url ? <img src={profile.logo_url} className="w-full h-full object-cover" /> : <div className="h-full w-full bg-amber-500/10 flex items-center justify-center"> <Store size={40} className="text-amber-500/40" /> </div>}
                                           <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover/logo:opacity-100 transition-all"> <Camera className="text-white" /> </div>
                                        </div>
                                     )}
                                  </CldUploadWidget>
                               </div>
                            </div>

                            <div className="md:col-span-7 space-y-10">
                               <div className="space-y-4">
                                  <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 block px-4 italic">Boutique Title</label>
                                  <input 
                                    className="w-full bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 font-black text-xl text-slate-900 dark:text-white outline-none focus:border-amber-500/50 transition-all uppercase tracking-tighter"
                                    value={profile.shop_name}
                                    onChange={(e) => setProfile({...profile, shop_name: e.target.value})}
                                  />
                               </div>
                               <div className="space-y-4">
                                  <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 block px-4 italic">Boutique Narrative</label>
                                  <textarea 
                                    rows={4}
                                    className="w-full bg-slate-50 dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 font-medium text-slate-500 outline-none focus:border-amber-500/50 transition-all leading-loose italic font-serif"
                                    value={profile.description}
                                    onChange={(e) => setProfile({...profile, description: e.target.value})}
                                    placeholder="Tell your brand's century-old story..."
                                  />
                               </div>
                            </div>
                         </div>
                     </div>
                  </div>
               )}

               {activeTab === 'verification' && (
                  <div className="space-y-16 animate-in fade-in slide-in-from-right-10 duration-700">
                     <div className="flex justify-between items-center border-b border-slate-50 dark:border-slate-800 pb-10">
                        <div className="space-y-2">
                           <h3 className="text-3xl font-black uppercase tracking-tighter flex items-center gap-4 text-slate-900 dark:text-white italic font-serif text-amber-500">Identity Protocols</h3>
                           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Government Vetting Documents (Mandatory for verification)</p>
                        </div>
                        <ShieldCheck className="text-amber-500/20 w-12 h-12" />
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        {[
                           { label: 'Aadhaar Card (Front/Back)', key: 'aadhar_card_url', icon: FileText },
                           { label: 'PAN Card (Official)', key: 'pan_card_url', icon: FileText },
                           { label: 'Bank Passbook / Cancelled Cheque', key: 'bank_passbook_url', icon: CreditCard },
                           { label: 'GST Registration Certificate', key: 'gst_certificate_url', icon: Building2 }
                        ].map((doc) => (
                           <div key={doc.key} className="space-y-6">
                              <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 block px-4 italic">{doc.label}</label>
                              <CldUploadWidget uploadPreset="ml_default" onSuccess={(r) => setProfile({...profile, [doc.key]: r.info.secure_url})}>
                                 {({ open }) => (
                                    <div 
                                      onClick={() => open()} 
                                      className="h-40 rounded-[2rem] border-2 border-dashed border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-amber-500/40 transition-all bg-slate-50/30 group/doc relative overflow-hidden"
                                    >
                                       {profile[doc.key] ? (
                                          <div className="text-center p-6 space-y-2">
                                             <ShieldCheck className="text-emerald-500 mx-auto" size={24} />
                                             <p className="text-[9px] font-black uppercase tracking-widest text-emerald-500">Document Transmitted</p>
                                             <p className="text-[8px] text-slate-400 truncate max-w-[200px]">{profile[doc.key]}</p>
                                          </div>
                                       ) : (
                                          <>
                                             <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl text-slate-400 group-hover/doc:scale-110 transition-transform">
                                                <doc.icon size={20} />
                                             </div>
                                             <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Digitize Asset</span>
                                          </>
                                       )}
                                       {profile[doc.key] && (
                                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover/doc:opacity-100 transition-all">
                                             <Camera className="text-white" />
                                          </div>
                                       )}
                                    </div>
                                 )}
                              </CldUploadWidget>
                           </div>
                        ))}
                     </div>
                  </div>
               )}

               {activeTab === 'banking' && (
                  <div className="space-y-16 animate-in fade-in slide-in-from-right-10 duration-700">
                     <div className="flex justify-between items-center border-b border-slate-50 dark:border-slate-800 pb-10">
                        <div className="space-y-2">
                           <h3 className="text-3xl font-black uppercase tracking-tighter flex items-center gap-4 text-slate-900 dark:text-white italic font-serif">Settlement Vault</h3>
                           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 text-emerald-500">Insured Indian Payout Channel (₹)</p>
                        </div>
                        <CreditCard className="text-amber-500/20 w-12 h-12" />
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-4">
                           <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 block px-4">Financial Institution</label>
                           <input 
                             placeholder="ICICI BANK / HDFC"
                             className="w-full bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 font-bold outline-none uppercase tracking-widest text-[11px]"
                             value={profile.bank_name}
                             onChange={(e) => setProfile({...profile, bank_name: e.target.value})}
                           />
                        </div>
                        <div className="space-y-4">
                           <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 block px-4">Vault Holder Title</label>
                           <input 
                             placeholder="MATCHING BANK RECORDS"
                             className="w-full bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 font-bold outline-none uppercase tracking-widest text-[11px]"
                             value={profile.account_holder_name}
                             onChange={(e) => setProfile({...profile, account_holder_name: e.target.value})}
                           />
                        </div>
                        <div className="space-y-4">
                           <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 block px-4">Master Account Identifier</label>
                           <input 
                             placeholder="•••• •••• •••• ••88"
                             className="w-full bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 font-bold outline-none text-[14px] tracking-tighter"
                             value={profile.bank_account_number}
                             onChange={(e) => setProfile({...profile, bank_account_number: e.target.value})}
                           />
                        </div>
                        <div className="space-y-4">
                           <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 block px-4">IFSC / Routing Protocol</label>
                           <input 
                             placeholder="ICIC000XXXX"
                             className="w-full bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 font-black text-amber-500 outline-none uppercase tracking-widest text-[12px]"
                             value={profile.ifsc_code}
                             onChange={(e) => setProfile({...profile, ifsc_code: e.target.value})}
                           />
                        </div>
                        <div className="space-y-4 md:col-span-2">
                           <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 block px-4">GST / PAN Vetting ID</label>
                           <input 
                             className="w-full bg-amber-500/5 dark:bg-amber-500/5 p-6 rounded-2xl border border-amber-500/20 font-black text-slate-900 dark:text-white outline-none uppercase tracking-[0.3em] text-[12px]"
                             value={profile.gst_number}
                             onChange={(e) => setProfile({...profile, gst_number: e.target.value})}
                           />
                           <p className="text-[9px] font-medium text-slate-400 px-4 uppercase tracking-widest opacity-60">Required for multi-vendor tax synchronization during fiscal settlement.</p>
                        </div>
                     </div>
                  </div>
               )}

               {activeTab === 'account' && (
                  <div className="space-y-16 animate-in fade-in slide-in-from-right-10 duration-700">
                     <h3 className="text-3xl font-black uppercase tracking-tighter flex items-center gap-4 text-slate-900 dark:text-white border-b border-slate-50 dark:border-slate-800 pb-10 italic font-serif">Curator Identity</h3>
                     <div className="grid grid-cols-1 md:grid-cols-10 gap-16 items-center">
                        <div className="md:col-span-3 flex justify-center">
                           <CldUploadWidget uploadPreset="ml_default" onSuccess={(r) => setProfile({...profile, avatar_url: r.info.secure_url})}>
                              {({ open }) => (
                                 <div onClick={() => open()} className="w-48 h-48 rounded-[3.5rem] border-4 border-slate-100 dark:border-slate-800 overflow-hidden relative shadow-2xl cursor-pointer group/curator">
                                    {profile.avatar_url ? <img src={profile.avatar_url} className="w-full h-full object-cover" /> : <div className="h-full w-full bg-slate-900 flex items-center justify-center font-black text-white/20">UPLO-AD</div>}
                                    <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center opacity-0 group-hover/curator:opacity-100 transition-all text-white gap-2">
                                        <Camera />
                                        <span className="text-[8px] font-black uppercase tracking-widest">Update Portait</span>
                                    </div>
                                 </div>
                              )}
                           </CldUploadWidget>
                        </div>
                        <div className="md:col-span-7 space-y-10">
                           <div className="space-y-4">
                              <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 block px-4">Authorized Curator Name</label>
                              <input 
                                className="w-full bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 font-bold outline-none focus:border-amber-500/50 transition-all"
                                value={profile.user_name}
                                onChange={(e) => setProfile({...profile, user_name: e.target.value})}
                              />
                           </div>
                           <div className="space-y-4">
                              <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 block px-4 opacity-40 italic">Global Registry Email (Locked)</label>
                              <div className="w-full bg-slate-100 dark:bg-slate-950 p-6 rounded-3xl border border-slate-100 dark:border-slate-900 font-bold text-slate-400 tracking-widest text-xs flex items-center gap-4">
                                 <Lock size={14} /> {profile.email}
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               )}

               {activeTab === 'security' && (
                  <div className="space-y-16 animate-in fade-in slide-in-from-right-10 duration-700">
                     <h3 className="text-3xl font-black uppercase tracking-tighter flex items-center gap-4 text-slate-900 dark:text-white border-b border-slate-50 dark:border-slate-800 pb-10 italic font-serif">Security Protocol</h3>
                     <div className="max-w-xl space-y-12">
                        <div className="p-10 bg-slate-950 border border-slate-900 rounded-[3rem] flex items-start gap-8 shadow-2xl group/shield">
                           <ShieldCheck className="text-amber-500 shrink-0 group-hover:scale-125 transition-transform duration-700" size={32} />
                           <div className="space-y-4">
                                <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.3em]">Synetic Shield Status: Active</p>
                                <p className="text-sm font-medium text-slate-400 leading-bold">
                                    Your boutique access is currently protected by RSA-2048 encryption. Biometric verification is available via mobile companion.
                                </p>
                           </div>
                        </div>
                        <div className="space-y-8 px-6">
                           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Rotate Authentication Phrase</p>
                           <div className="space-y-6">
                              <input type="password" placeholder="Current Master Secret" className="w-full bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 outline-none focus:border-amber-500 transition-all font-serif" />
                              <div className="h-[1px] w-full bg-slate-100 dark:border-slate-800"></div>
                              <input type="password" placeholder="New Secret Phrase" className="w-full bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 outline-none focus:border-amber-500 transition-all font-serif" />
                              <input type="password" placeholder="Re-Verify New Phrase" className="w-full bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 outline-none focus:border-amber-500 transition-all font-serif" />
                           </div>
                           <button type="button" className="text-[9px] font-black uppercase tracking-[0.6em] text-amber-500 hover:text-amber-600 transition-colors border-b border-amber-500/20 pb-2 active:scale-95">Synchronize Credentials</button>
                        </div>
                     </div>
                  </div>
               )}

               {/* Commitment Bar */}
               <div className="pt-16 border-t border-slate-50 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-12">
                  <p className="text-[9px] font-medium text-slate-400 uppercase tracking-[0.5em] italic max-w-sm text-center md:text-left leading-loose">Commitment to this registry updates your global profile across the entire Aurevia ecosystem instantly.</p>
                  <button 
                    type="submit"
                    disabled={saving}
                    className="bg-slate-950 dark:bg-white text-white dark:text-black px-16 py-7 rounded-[3rem] font-black text-[11px] uppercase tracking-[0.6em] shadow-2xl hover:scale-110 active:scale-95 transition-all duration-700 flex items-center gap-6 group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gold-500/10 translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                    {saving ? <Loader2 className="animate-spin relative z-10" /> : <Save className="relative z-10 group-hover:rotate-45 transition-transform" /> }
                    <span className="relative z-10">{saving ? 'Synchronizing...' : 'Commit Protocol'}</span>
                  </button>
               </div>

            </form>
         </div>
      </div>
    </div>
  );
}
