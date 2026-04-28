"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Lock, Mail, Loader2 } from 'lucide-react';

export default function LoginPage() {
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
        router.push('/admin/dashboard');
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch (err) {
      setError('Connection failed. Please check your DB connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4 overflow-hidden">
      {/* Premium Unsplash Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center grayscale opacity-10 dark:opacity-20 transition-all duration-1000 scale-105" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558236714-d117457F179c?q=75&w=3840&auto=format&fit=crop')" }}
      ></div>
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-white via-white/80 to-transparent dark:from-black dark:via-black/90 dark:to-transparent"></div>

      <div className="w-full max-w-md animate-in relative z-10">
        <div className="text-center mb-10">
           <div className="mx-auto h-20 w-20 rounded-[2rem] bg-gold flex items-center justify-center shadow-2xl shadow-gold/30 mb-8 transition-transform hover:rotate-6 duration-500">
              <ShieldCheck className="h-10 w-10 text-white" />
           </div>
           <h1 className="text-4xl font-bold text-gray-900 dark:text-white-100 tracking-tighter uppercase italic font-serif">Executive <span className="text-gold">Nexus</span></h1>
           <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-3 font-black uppercase tracking-[0.4em] opacity-60">Security Protocol Alpha</p>
        </div>

        <div className="dashboard-card border-none bg-white/40 dark:bg-black/60 shadow-[0_50px_100px_rgba(0,0,0,0.1)] dark:shadow-gold/5 backdrop-blur-3xl p-10 ring-1 ring-inset ring-white/20 dark:ring-white/5">
          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-3">
              <label className="label-text flex items-center gap-2">Concierge Identifier</label>
              <div className="relative group/input">
                 <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within/input:text-gold transition-colors">
                    <Mail className="h-4 w-4" />
                 </div>
                 <input 
                    type="email" 
                    className="input-field pl-12 h-14 bg-white/20 dark:bg-slate-900/40 border-slate-200/50 dark:border-slate-800/40" 
                    placeholder="ADMIN@AUREVIA.LUXE"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                 />
              </div>
            </div>

            <div className="space-y-3">
              <label className="label-text flex items-center gap-2">Alpha Cypher</label>
              <div className="relative group/input">
                 <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within/input:text-gold transition-colors">
                    <Lock className="h-4 w-4" />
                 </div>
                 <input 
                    type="password" 
                    className="input-field pl-12 h-14 bg-white/20 dark:bg-slate-900/40 border-slate-200/50 dark:border-slate-800/40" 
                    placeholder="••••••••"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                 />
              </div>
            </div>

            {error && (
              <div className="bg-red-500/10 text-red-500 p-5 rounded-2xl text-[10px] uppercase font-black tracking-widest border border-red-500/20 text-center animate-in">
                 {error}
              </div>
            )}

            <button 
              type="submit" 
              className="btn-primary w-full py-5 text-sm shadow-2xl shadow-gold/20 active:scale-95 transition-all bg-gold border-none"
              disabled={loading}
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'AUTHORIZE ENTRY'}
            </button>
          </form>

          <div className="mt-12 text-center border-t border-gray-100 dark:border-white/5 pt-8">
             <p className="text-[9px] text-gray-400 uppercase tracking-[0.3em] font-black opacity-50">Authorized Personnel Only</p>
          </div>
        </div>
      </div>
    </div>
  );
}

