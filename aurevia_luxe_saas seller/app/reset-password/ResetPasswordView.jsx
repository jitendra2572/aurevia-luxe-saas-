"use client";
import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Lock, Loader2, ArrowRight, ArrowLeft } from 'lucide-react';

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const emailParam = searchParams.get('email') || '';
  
  const [formData, setFormData] = useState({
    email: emailParam,
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const router = useRouter();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.newPassword !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Identity secured. Password updated successfully.');
        setTimeout(() => {
          router.push('/login');
        }, 2000);
      } else {
        setError(data.error || 'Failed to recalibrate identity.');
      }
    } catch (err) {
      setError('Connection failed. Please check your network.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-black/40 backdrop-blur-3xl border border-[#D4AF37]/10 p-10 md:p-12 shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="label-text">REGISTERED EMAIL</label>
            <input 
              type="email" 
              name="email"
              className="w-full bg-white/5 border border-white/5 rounded-none p-4 text-sm focus:border-[#D4AF37]/50 outline-none transition-all placeholder:text-slate-700" 
              placeholder="partner@example.com"
              required
              value={formData.email}
              onChange={handleInputChange}
            />
          </div>
          <div className="space-y-2">
            <label className="label-text">6-DIGIT RECOVERY KEY</label>
            <input 
              type="text" 
              name="otp"
              maxLength={6}
              className="w-full bg-white/5 border border-white/5 rounded-none p-4 text-center text-xl tracking-[1em] focus:border-[#D4AF37]/50 outline-none transition-all placeholder:text-slate-700" 
              placeholder="000000"
              required
              value={formData.otp}
              onChange={handleInputChange}
            />
          </div>
          <div className="space-y-2">
            <label className="label-text">NEW CYPHER</label>
            <div className="relative group/input">
               <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500 group-focus-within/input:text-[#D4AF37] transition-colors">
                  <Lock className="h-4 w-4" />
               </div>
               <input 
                  type="password" 
                  name="newPassword"
                  className="w-full bg-white/5 border border-white/5 rounded-none px-12 py-4 text-sm focus:border-[#D4AF37]/50 outline-none transition-all placeholder:text-slate-700" 
                  placeholder="NEW PASSWORD"
                  required
                  value={formData.newPassword}
                  onChange={handleInputChange}
               />
            </div>
          </div>
          <div className="space-y-2">
            <label className="label-text">CONFIRM CYPHER</label>
            <div className="relative group/input">
               <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500 group-focus-within/input:text-[#D4AF37] transition-colors">
                  <Lock className="h-4 w-4" />
               </div>
               <input 
                  type="password" 
                  name="confirmPassword"
                  className="w-full bg-white/5 border border-white/5 rounded-none px-12 py-4 text-sm focus:border-[#D4AF37]/50 outline-none transition-all placeholder:text-slate-700" 
                  placeholder="RE-ENTER NEW PASSWORD"
                  required
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
               />
            </div>
          </div>
        </div>

        {error && <div className="bg-red-500/10 text-red-500 p-4 text-[10px] uppercase tracking-widest border border-red-500/20 text-center">{error}</div>}
        {message && <div className="bg-[#D4AF37]/10 text-[#D4AF37] p-4 text-[10px] uppercase tracking-widest border border-[#D4AF37]/20 text-center">{message}</div>}

        <button 
          type="submit" 
          className="btn-gold w-full py-5 flex items-center justify-center space-x-3 shadow-[0_15px_40px_rgba(212,175,55,0.2)]"
          disabled={loading}
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin text-black" /> : (
            <>
              <span>SECURE IDENTITY</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default function ResetPasswordView() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050505] p-4 overflow-hidden relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#D4AF37]/5 blur-[120px] rounded-full"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10 py-10"
      >
        <div className="text-center mb-10">
           <div className="mx-auto h-20 w-20 rounded-3xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mb-8">
              <Lock className="h-10 w-10 text-[#D4AF37]" />
           </div>
           <h1 className="text-4xl font-bold gold-text tracking-tight mb-2">Cypher Recalibration</h1>
           <p className="text-slate-500 text-xs uppercase tracking-[0.4em] font-medium">Reset Security Protocol</p>
        </div>

        <Suspense fallback={<div className="text-center gold-text uppercase animate-pulse">Initializing Terminal...</div>}>
          <ResetPasswordForm />
        </Suspense>

        <div className="mt-12 text-center">
             <Link href="/login" className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-medium flex items-center justify-center space-x-2 hover:text-[#D4AF37] transition-all">
                <ArrowLeft className="h-3 w-3" />
                <span>Return to Secure Login</span>
             </Link>
          </div>
      </motion.div>
    </div>
  );
}
