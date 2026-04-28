"use client"
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { User, Edit3, Save, LogOut, Package, ArrowRight, ShieldCheck, Camera, MapPin } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { CldUploadWidget } from 'next-cloudinary';
import Image from 'next/image';

export default function ProfileView() {
    const [user, setUser] = useState(null);
    const [isEditingAddress, setIsEditingAddress] = useState(false);
    const [isEditingPatron, setIsEditingPatron] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    
    // Patron details state
    const [patronName, setPatronName] = useState('');
    const [patronEmail, setPatronEmail] = useState('');
    const [avatarUrl, setAvatarUrl] = useState(null);

    const [address, setAddress] = useState({
        full_name: 'Julian Montgomery',
        address_line1: '12 Emerald Estate',
        address_line2: 'Apt 402',
        city: 'Monte Carlo',
        state: 'Monaco',
        zip: '45910',
        phone: '+1 (800) 555-9000'
    });
    const router = useRouter();

    useEffect(() => {
        const storedUser = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            setPatronName(parsedUser.name);
            setPatronEmail(parsedUser.email);
            setAvatarUrl(parsedUser.avatar_url && parsedUser.avatar_url.trim() !== "" ? parsedUser.avatar_url : null);
            
            if (parsedUser.address) {
                try {
                    const parsedAddress = JSON.parse(parsedUser.address);
                    setAddress(parsedAddress);
                } catch (e) {
                    console.error("Failed to parse address", e);
                }
            }
        } else {
            router.push('/login');
        }
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.dispatchEvent(new Event('auth-change'));
        router.push('/login');
    };

    const handleAvatarUpload = async (result) => {
        const newAvatarUrl = result.info.secure_url;
        setAvatarUrl(newAvatarUrl);
        
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('/api/user/update', {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ 
                    name: patronName, 
                    email: patronEmail, 
                    avatar_url: newAvatarUrl,
                    address: JSON.stringify(address),
                    phone: address.phone
                }),
            });

            if (res.ok) {
                const data = await res.json();
                setUser(data.user);
                localStorage.setItem('user', JSON.stringify(data.user));
                window.dispatchEvent(new Event('auth-change'));
                setMessage('Avatar Ceremony Complete');
                setTimeout(() => setMessage(''), 3000);
            }
        } catch (err) {
            setError('Failed to update avatar in vault');
        }
    };

    const handleUpdatePatron = async () => {
        setLoading(true);
        setError('');
        setMessage('');

        try {
            const token = localStorage.getItem('token');
            const res = await fetch('/api/user/update', {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ name: patronName, email: patronEmail, avatar_url: avatarUrl }),
            });

            const data = await res.json();
            if (res.ok) {
                const updatedUser = data.user;
                setUser(updatedUser);
                localStorage.setItem('user', JSON.stringify(updatedUser));
                window.dispatchEvent(new Event('auth-change'));
                setMessage('Patron Record Updated Securely');
                setIsEditingPatron(false);
                setTimeout(() => setMessage(''), 3000);
            } else {
                setError(data.error);
            }
        } catch (err) {
            setError('System Error: Unable to sync with secure vault.');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateAddress = async () => {
        setLoading(true);
        setError('');
        setMessage('');

        try {
            const token = localStorage.getItem('token');
            const res = await fetch('/api/user/update', {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ 
                    name: patronName, 
                    email: patronEmail, 
                    avatar_url: avatarUrl,
                    address: JSON.stringify(address), 
                    phone: address.phone 
                }),
            });

            const data = await res.json();
            if (res.ok) {
                const updatedUser = data.user;
                setUser(updatedUser);
                localStorage.setItem('user', JSON.stringify(updatedUser));
                window.dispatchEvent(new Event('auth-change'));
                setMessage('Private Enclave Secured');
                setIsEditingAddress(false);
                setTimeout(() => setMessage(''), 3000);
            } else {
                setError(data.error);
            }
        } catch (err) {
            setError('System Error: Unable to sync with secure vault.');
        } finally {
            setLoading(false);
        }
    };

    if (!user) return <div className="h-screen w-full flex items-center justify-center bg-black-900 text-gold-500 text-2xl animate-pulse font-serif tracking-[0.5em] uppercase px-12 text-center">Identifying Patron...</div>;

    return (
        <div className="bg-black-900 min-h-screen pt-24 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto overflow-hidden">
            
            <header className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-end border-b border-gold-500/10 pb-20">
                 <div className="space-y-8 flex flex-col items-start text-left">
                      <div className="relative group cursor-pointer">
                          <CldUploadWidget 
                            uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'ml_default'}
                            onSuccess={handleAvatarUpload}
                          >
                            {({ open }) => (
                                <div onClick={() => open()} className="relative">
                                    <div className="absolute inset-0 bg-gold-500 blur-[40px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                                    <div className="w-32 h-32 relative z-10 overflow-hidden border border-gold-500/30 group-hover:border-gold-500 transition-colors">
                                        {avatarUrl ? (
                                            <Image src={avatarUrl} alt="Patron Avatar" fill className="object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-black-800">
                                                <User className="w-8 h-8 text-gold-500/40" />
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Camera className="w-6 h-6 text-gold-500" />
                                        </div>
                                    </div>
                                </div>
                            )}
                          </CldUploadWidget>
                      </div>
                      <div className="space-y-4">
                           <h1 className="text-4xl md:text-6xl gold-text uppercase tracking-widest leading-tight">{user.name}</h1>
                           <p className="text-[10px] uppercase tracking-[0.4em] font-light text-white-100/40">Patron Since March 2026 | ID {user.id.toString().padStart(6, '0')}</p>
                      </div>
                 </div>
                 <div className="flex flex-col md:items-end space-y-6">
                      <div className="flex items-center space-x-6 text-[10px] uppercase tracking-[0.3em] font-bold">
                           <Link href="/orders" className="hover:text-gold-500 transition-all flex items-center space-x-3">
                                <span>Order Archives</span>
                                <ArrowRight className="w-3 h-3" />
                           </Link>
                           <button onClick={handleLogout} className="flex items-center space-x-3 text-red-500/60 hover:text-red-500 transition-colors uppercase border border-red-500/20 px-6 py-2">
                                <LogOut className="w-4 h-4" />
                                <span>Logout</span>
                           </button>
                      </div>
                 </div>
            </header>

            {(message || error) && (
                <div className={`mb-8 p-4 text-[10px] uppercase tracking-widest text-center border ${error ? 'bg-red-500/10 border-red-500/40 text-red-400' : 'bg-green-500/10 border-green-500/40 text-green-400'}`}>
                    {error || message}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
                
                {/* Profile Information */}
                <div className="space-y-16">
                     <div className="space-y-8">
                          <div className="flex justify-between items-center border-b border-gold-500/10 pb-4">
                               <h3 className="text-sm font-serif gold-text uppercase tracking-widest">Patron Details</h3>
                               {!isEditingPatron ? (
                                    <Edit3 onClick={() => setIsEditingPatron(true)} className="w-4 h-4 text-gold-500 cursor-pointer" />
                               ) : (
                                    <div className="flex space-x-2">
                                         <button disabled={loading} onClick={handleUpdatePatron} className="text-green-400 uppercase text-[8px] font-bold tracking-[0.2em]">{loading ? 'SYNCING...' : 'SAVE'}</button>
                                         <button onClick={() => setIsEditingPatron(false)} className="text-white-100/40 uppercase text-[8px] font-bold tracking-[0.2em]">CANCEL</button>
                                    </div>
                               )}
                          </div>
                          <div className="space-y-6">
                               <div className="space-y-1 uppercase tracking-widest text-[8px] font-bold text-white-100/40">
                                   <label>Full Name</label>
                                   {!isEditingPatron ? (
                                       <p className="text-[10px] text-white-100">{user.name}</p>
                                   ) : (
                                       <input type="text" value={patronName} onChange={(e) => setPatronName(e.target.value)} className="w-full bg-black-800 border-none outline-none text-[10px] text-white-100 italic" />
                                   )}
                               </div>
                               <div className="space-y-1 uppercase tracking-widest text-[8px] font-bold text-white-100/40">
                                   <label>Email Address</label>
                                   {!isEditingPatron ? (
                                       <p className="text-[10px] text-white-100">{user.email}</p>
                                   ) : (
                                       <input type="email" value={patronEmail} onChange={(e) => setPatronEmail(e.target.value)} className="w-full bg-black-800 border-none outline-none text-[10px] text-white-100 italic" />
                                   )}
                               </div>
                               <div className="space-y-1 uppercase tracking-widest text-[8px] font-bold text-white-100/40">
                                   <label>Password Protocal</label>
                                   <div className="flex justify-between items-center">
                                       <p className="text-[10px] text-white-100">••••••••••••••</p>
                                       <Link href="/forgot-password" title="Change password" className="text-gold-500 text-[8px] hover:underline underline-offset-4">RESET</Link>
                                   </div>
                               </div>
                               <div className="space-y-1 uppercase tracking-widest text-[8px] font-bold text-white-100/40">
                                   <label>Authentication Status</label>
                                   <div className="flex items-center space-x-2 text-[10px] text-green-400 font-bold italic">
                                       <ShieldCheck className="w-3 h-3" />
                                       <span>Verified Patron</span>
                                   </div>
                               </div>
                          </div>
                     </div>
                </div>

                {/* Shipping & Private Enclave */}
                <div className="lg:col-span-2 space-y-16">
                     <div className="space-y-8">
                          <div className="flex justify-between items-center border-b border-gold-500/10 pb-4">
                               <h3 className="text-sm font-serif gold-text uppercase tracking-widest">Private Enclave (Delivery Address)</h3>
                               {!isEditingAddress ? (
                                   <button onClick={() => setIsEditingAddress(true)} className="flex items-center space-x-2 text-gold-500 text-[10px] tracking-widest"> <Edit3 className="w-3 h-3" /> <span>Update</span> </button>
                               ) : (
                                   <button disabled={loading} onClick={handleUpdateAddress} className="flex items-center space-x-2 text-green-400 text-[10px] tracking-widest uppercase"> <Save className="w-4 h-4" /> <span>{loading ? 'SECURING...' : 'SECURE Changes'}</span> </button>
                               )}
                          </div>

                          {!isEditingAddress ? (
                               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-black-800 border border-gold-500/5 p-10 flex flex-col md:flex-row justify-between items-center gap-12 group">
                                    <div className="flex flex-col space-y-2 text-center md:text-left">
                                         <p className="text-xl md:text-2xl font-serif text-white-100">{address.full_name}</p>
                                         <p className="text-[10px] uppercase tracking-widest text-white-100/40 leading-relaxed font-light">
                                             {address.address_line1}, {address.address_line2} <br />
                                             {address.city}, {address.state} {address.zip}
                                         </p>
                                    </div>
                                    <div className="flex flex-col items-center md:items-end space-y-4">
                                         <div className="flex items-center space-x-2 text-[10px] uppercase font-bold tracking-widest text-white-100/80">
                                             <MapPin className="w-4 h-4 text-gold-500" />
                                             <span>PRIMARY RESIDENCE</span>
                                         </div>
                                         <p className="text-[10px] text-white-100/40 font-bold">{address.phone}</p>
                                    </div>
                                </motion.div>
                          ) : (
                               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-black-800 p-10 border border-gold-500/10">
                                    <div className="space-y-4">
                                         <label className="text-[8px] tracking-[0.4em] uppercase text-white-100/40 font-bold">FULL NAME</label>
                                         <input type="text" value={address.full_name} onChange={(e) => setAddress({...address, full_name: e.target.value})} className="w-full bg-black-900 border border-gold-500/10 rounded-none p-4 text-[10px] uppercase tracking-widest focus:border-gold-500 outline-none" />
                                    </div>
                                    <div className="space-y-4">
                                         <label className="text-[8px] tracking-[0.4em] uppercase text-white-100/40 font-bold">ADDRESS LINE 1</label>
                                         <input type="text" value={address.address_line1} onChange={(e) => setAddress({...address, address_line1: e.target.value})} className="w-full bg-black-900 border border-gold-500/10 rounded-none p-4 text-[10px] uppercase tracking-widest focus:border-gold-500 outline-none" />
                                    </div>
                                    <div className="space-y-4">
                                         <label className="text-[8px] tracking-[0.4em] uppercase text-white-100/40 font-bold">CITY / PROVINCE</label>
                                         <input type="text" value={address.city} onChange={(e) => setAddress({...address, city: e.target.value})} className="w-full bg-black-900 border border-gold-500/10 rounded-none p-4 text-[10px] uppercase tracking-widest focus:border-gold-500 outline-none" />
                                    </div>
                                    <div className="space-y-4">
                                         <label className="text-[8px] tracking-[0.4em] uppercase text-white-100/40 font-bold">CONTACT NUMBER</label>
                                         <input type="text" value={address.phone} onChange={(e) => setAddress({...address, phone: e.target.value})} className="w-full bg-black-900 border border-gold-500/10 rounded-none p-4 text-[10px] uppercase tracking-widest focus:border-gold-500 outline-none" />
                                    </div>
                               </motion.div>
                          )}

                           {/* Archive & Acquisitions */}
                           <div className="pt-20 border-t border-gold-500/10 space-y-8">
                                <div className="flex justify-between items-center">
                                     <h3 className="text-xl font-serif gold-text uppercase tracking-widest">Archive & Acquisitions</h3>
                                     <Link href="/orders" className="text-gold-500 text-[10px] uppercase tracking-[0.4em] font-bold border-b border-gold-500/30 hover:border-gold-500 transition-all pb-1">VIEW ALL ORDERS</Link>
                                </div>
                                <p className="text-[10px] uppercase tracking-[0.4em] font-light text-white-100/40 leading-relaxed max-w-2xl">
                                     Access your historical records of secured masterpieces. Every acquisition is logged 
                                     here for your reference and provenance verification.
                                </p>
                                <Link href="/orders" className="flex items-center space-x-6 p-8 bg-black-800 border border-gold-500/10 hover:border-gold-500/40 transition-all group">
                                     <Package className="w-8 h-8 text-gold-500 group-hover:scale-110 transition-transform" />
                                     <div className="flex flex-col space-y-1">
                                          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Track My Shipments</span>
                                          <span className="text-[8px] uppercase tracking-[0.4em] text-white-100/40">Insured Worldwide Concierge Status</span>
                                     </div>
                                     <ArrowRight className="w-4 h-4 text-gold-500 ml-auto opacity-0 group-hover:opacity-100 transition-all" />
                                </Link>
                           </div>
                      </div>
                </div>

            </div>
        </div>
    );
}
