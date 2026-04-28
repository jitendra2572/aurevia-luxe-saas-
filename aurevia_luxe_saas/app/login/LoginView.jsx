"use client"
import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginView() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();
            if (res.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                window.dispatchEvent(new Event('auth-change'));
                router.push('/profile');
            } else {
                setError(data.error || 'Login failed');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-black-900 min-h-screen pt-24 px-6 md:px-12 flex items-center justify-center overflow-hidden">
            <div className="max-w-[1440px] absolute inset-0 mx-auto opacity-10 pointer-events-none">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-500 blur-[200px] rounded-full"></div>
            </div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md bg-black-800 border border-gold-500/10 p-12 md:p-16 relative z-10 shadow-2xl"
            >
                <div className="text-center mb-16">
                     <h2 className="text-3xl font-serif gold-text mb-4 uppercase tracking-[0.2em]">Welcome Back</h2>
                     <p className="text-[10px] uppercase tracking-[0.4em] font-light text-white-100/40">Enter your credentials to access your private enclave.</p>
                </div>

                {error && <p className="bg-red-500/10 border border-red-500/40 text-red-400 text-[10px] uppercase tracking-widest p-4 mb-8 text-center">{error}</p>}

                <form onSubmit={handleLogin} className="space-y-10">
                    <div className="space-y-6">
                        <div className="relative border-b border-gold-500/20 group focus-within:border-gold-500 transition-all pb-2">
                             <Mail className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500/40 group-focus-within:text-gold-500" />
                             <input 
                                type="email" 
                                placeholder="EMAIL ADDRESS" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-transparent border-none outline-none pl-10 text-[10px] uppercase tracking-widest placeholder:text-white-100/10"
                                required 
                             />
                        </div>
                        <div className="relative border-b border-gold-500/20 group focus-within:border-gold-500 transition-all pb-2">
                             <Lock className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500/40 group-focus-within:text-gold-500" />
                             <input 
                                type="password" 
                                placeholder="PASSWORD" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-transparent border-none outline-none pl-10 text-[10px] uppercase tracking-widest placeholder:text-white-100/10"
                                required 
                             />
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.2em] font-bold text-white-100/40">
                         <div className="flex items-center space-x-2">
                             <input type="checkbox" className="w-3 h-3 bg-transparent border-gold-500/20 rounded-none focus:ring-0 checked:bg-gold-500" />
                             <span>Remember For 30 Days</span>
                         </div>
                         <Link href="/forgot-password" title="Recover account" className="hover:text-gold-500 transition-colors">Forgotten Password?</Link>
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full btn-gold py-5 flex items-center justify-center space-x-4 shadow-[0_10px_40px_-10px_rgba(212,175,55,0.3)] hover:shadow-[0_20px_60px_-12px_rgba(212,175,55,0.5)]"
                    >
                        {loading ? 'AUTHENTICATING...' : <><LogIn className="w-4 h-4" /> <span>AUTHENTICATE</span></>}
                    </button>
                    
                    <div className="text-center mt-12">
                         <p className="text-[8px] uppercase tracking-[0.4em] font-light text-white-100/40">
                             NOT YET A MEMBER? <Link href="/register" className="text-gold-500 font-bold hover:underline underline-offset-8">INITIATE MEMBERSHIP</Link>
                         </p>
                    </div>

                </form>
            </motion.div>
        </div>
    );
}
