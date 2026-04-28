"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShieldAlert, Mail, Loader2, ArrowRight, ArrowLeft } from 'lucide-react';

export default function ForgotPasswordView() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Recovery key dispatched to your inbox.');
        setTimeout(() => {
          router.push(`/reset-password?email=${encodeURIComponent(email)}`);
        }, 2000);
      } else {
        setError(data.error || 'Failed to initiate recovery.');
      }
    } catch (err) {
      setError('Connection failed. Please check your network.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050505] p-4 overflow-hidden relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#D4AF37]/5 blur-[120px] rounded-full"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-10">
           <div className="mx-auto h-20 w-20 rounded-3xl bg-white/5 flex items-center justify-center border border-white/10 mb-8">
              <ShieldAlert className="h-10 w-10 text-[#D4AF37]" />
           </div>
           <h1 className="text-4xl font-bold gold-text tracking-tight mb-2">Recovery Terminal</h1>
           <p className="text-slate-500 text-xs uppercase tracking-[0.4em] font-medium">Identity Verification Required</p>
        </div>

        <div className="bg-black/40 backdrop-blur-3xl border border-[#D4AF37]/10 p-10 md:p-12 shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="label-text">REGISTERED EMAIL</label>
              <div className="relative">
                 <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500">
                    <Mail className="h-4 w-4" />
                 </div>
                 <input 
                    type="email" 
                    className="w-full bg-white/5 border border-white/5 rounded-none px-12 py-4 text-sm focus:border-[#D4AF37]/50 outline-none transition-all placeholder:text-slate-700" 
                    placeholder="partner@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                 />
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
                  <span>INITIATE RECOVERY</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-12 text-center pt-8 border-t border-white/5">
             <Link href="/login" className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-medium flex items-center justify-center space-x-2 hover:text-[#D4AF37] transition-all">
                <ArrowLeft className="h-3 w-3" />
                <span>Return to Secure Login</span>
             </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
