"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Mail, Loader2, ArrowRight } from 'lucide-react';

export default function LoginView() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        router.push('/');
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch (err) {
      setError('Connection failed. Please check your network.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4 overflow-hidden bg-black">
      {/* Premium Unsplash Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center grayscale opacity-10 dark:opacity-30 transition-all duration-1000 scale-105" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558236714-d117457F179c?q=75&w=3840&auto=format&fit=crop')" }}
      ></div>
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-black via-black/80 to-transparent"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-10">
           <div className="mx-auto h-20 w-20 rounded-3xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B] flex items-center justify-center shadow-[0_20px_50px_rgba(212,175,55,0.3)] mb-8 transition-transform hover:rotate-3 duration-500">
              <ShieldCheck className="h-10 w-10 text-black" />
           </div>
           <h1 className="text-4xl font-bold gold-text tracking-tight mb-2 italic font-serif">Partner <span className="text-white opacity-80">Vault</span></h1>
           <p className="text-slate-500 text-[10px] uppercase tracking-[0.4em] font-black opacity-60">Secure Access Protocol</p>
        </div>

        <div className="bg-black/40 backdrop-blur-3xl border border-[#D4AF37]/10 p-10 md:p-12 shadow-[0_30px_100px_rgba(0,0,0,0.5)] relative overflow-hidden group">
          {/* Subtle border shine effect */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-right from-transparent via-[#D4AF37]/30 to-transparent"></div>
          
          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-2">
              <label className="label-text">IDENTIFICATION</label>
              <div className="relative group/input">
                 <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500 group-focus-within/input:text-[#D4AF37] transition-colors">
                    <Mail className="h-4 w-4" />
                 </div>
                 <input 
                    type="email" 
                    className="w-full bg-white/5 border border-white/5 rounded-none px-12 py-4 text-sm focus:border-[#D4AF37]/50 focus:bg-white/[0.08] outline-none transition-all placeholder:text-slate-700" 
                    placeholder="PARTNER EMAIL"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                 />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="label-text">CYPHER</label>
                <Link href="/forgot-password" title="Recover account" className="text-[9px] uppercase tracking-widest text-slate-500 hover:text-[#D4AF37] transition-colors">Recovery</Link>
              </div>
              <div className="relative group/input">
                 <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500 group-focus-within/input:text-[#D4AF37] transition-colors">
                    <Lock className="h-4 w-4" />
                 </div>
                 <input 
                    type="password" 
                    className="w-full bg-white/5 border border-white/5 rounded-none px-12 py-4 text-sm focus:border-[#D4AF37]/50 focus:bg-white/[0.08] outline-none transition-all placeholder:text-slate-700" 
                    placeholder="PASSWORD"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                 />
              </div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-red-500/10 text-red-500 p-4 text-[10px] uppercase tracking-widest border border-red-500/20 text-center"
              >
                 {error}
              </motion.div>
            )}

            <button 
              type="submit" 
              className="btn-gold w-full py-5 flex items-center justify-center space-x-3 shadow-[0_15px_40px_rgba(212,175,55,0.2)] hover:shadow-[0_20px_50px_rgba(212,175,55,0.4)] transition-all"
              disabled={loading}
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin text-black" /> : (
                <>
                  <span>AUTHENTICATE</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-12 text-center pt-8 border-t border-white/5">
             <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-medium">
                New Partner? <Link href="/register" className="text-[#D4AF37] font-bold hover:underline underline-offset-4">Register Interest</Link>
             </p>
          </div>
        </div>
        
        <p className="mt-8 text-center text-[8px] text-slate-700 uppercase tracking-[0.5em]">
          Powered by Aurevia Luxe Central Intelligence
        </p>
      </motion.div>
    </div>
  );
}

