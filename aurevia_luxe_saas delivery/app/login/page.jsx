"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Truck, Lock, Mail, Loader2 } from 'lucide-react';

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
    <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
      <div className="w-full max-w-md animate-in fade-in duration-500">
        <div className="text-center mb-10">
           <div className="mx-auto h-16 w-16 rounded-2xl bg-amber-600 flex items-center justify-center shadow-xl shadow-amber-900/20 mb-6 transition-transform hover:scale-105 duration-300">
              <Truck className="h-8 w-8 text-white" />
           </div>
           <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase">Delivery Access</h1>
           <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium tracking-tight">Log in to your Logistics Dashboard.</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-2xl p-8 rounded-[2rem]">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Agent Email</label>
              <div className="relative group">
                 <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-300 group-focus-within:text-amber-600 transition-colors">
                    <Mail className="h-5 w-5" />
                 </div>
                 <input 
                    type="email" 
                    className="w-full bg-slate-50 dark:bg-slate-800 py-4 pl-12 pr-4 rounded-2xl border border-slate-100 dark:border-slate-700 outline-none focus:ring-4 ring-amber-600/10 focus:border-amber-600 transition-all font-bold placeholder:text-slate-300" 
                    placeholder="agent@aurevia.logistics"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                 />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Secret Token</label>
              <div className="relative group">
                 <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-300 group-focus-within:text-amber-600 transition-colors">
                    <Lock className="h-5 w-5" />
                 </div>
                 <input 
                    type="password" 
                    className="w-full bg-slate-50 dark:bg-slate-800 py-4 pl-12 pr-4 rounded-2xl border border-slate-100 dark:border-slate-700 outline-none focus:ring-4 ring-amber-600/10 focus:border-amber-600 transition-all font-bold placeholder:text-slate-300" 
                    placeholder="••••••••"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                 />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 p-4 rounded-xl text-xs font-bold border border-red-100 dark:border-red-900/50 uppercase tracking-widest">
                 {error}
              </div>
            )}

            <button 
              type="submit" 
              className="bg-slate-900 dark:bg-amber-600 text-white w-full py-4 rounded-2xl font-black text-xs uppercase tracking-[0.25em] shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center h-14"
              disabled={loading}
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Enter Platform'}
            </button>
          </form>

          <div className="mt-8 text-center border-t border-slate-50 dark:border-slate-800 pt-6">
             <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Aurevia Logistics Protocol • v0.1</p>
          </div>
        </div>
      </div>
    </div>
  );
}
