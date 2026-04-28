"use client"
import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Lock, ShieldAlert, ArrowRight, ShieldCheck, Mail } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';

function ResetPasswordFormSnippet() {
    const searchParams = useSearchParams();
    const emailFromUrl = searchParams.get('email') || '';
    
    const [email, setEmail] = useState(emailFromUrl);
    const [otp, setOtp] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleReset = async (e) => {
        e.preventDefault();
        
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        setError('');
        setMessage('');

        try {
            const res = await fetch('/api/auth/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, otp, newPassword: password }),
            });

            const data = await res.json();
            if (res.ok) {
                setMessage('Security protocol complete. Redirecting...');
                setTimeout(() => router.push('/login'), 2000);
            } else {
                setError(data.error);
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleReset} className="space-y-10">
            <div className="text-center mb-16">
                 <h2 className="text-3xl font-serif gold-text mb-4 uppercase tracking-[0.2em]">New Credential</h2>
                 <p className="text-[10px] uppercase tracking-[0.4em] font-light text-white-100/40">Verify with your key and establish a new access key.</p>
            </div>

            {error && <p className="bg-red-500/10 border border-red-500/40 text-red-400 text-[10px] uppercase tracking-widest p-4 mb-8 text-center">{error}</p>}
            {message && <p className="bg-green-500/10 border border-green-500/40 text-green-400 text-[10px] uppercase tracking-widest p-4 mb-8 text-center">{message}</p>}

            <div className="space-y-6">
                {!emailFromUrl && (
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
                )}
                <div className="relative border-b border-gold-500/20 group focus-within:border-gold-500 transition-all pb-2">
                     <ShieldCheck className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500/40 group-focus-within:text-gold-500" />
                     <input 
                        type="text" 
                        placeholder="6-DIGIT VERIFICATION KEY" 
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        maxLength={6}
                        className="w-full bg-transparent border-none outline-none pl-10 text-[10px] uppercase tracking-widest placeholder:text-white-100/10"
                        required 
                     />
                </div>
                <div className="relative border-b border-gold-500/20 group focus-within:border-gold-500 transition-all pb-2">
                     <Lock className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500/40 group-focus-within:text-gold-500" />
                     <input 
                        type="password" 
                        placeholder="NEW SECURE PASSWORD" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-transparent border-none outline-none pl-10 text-[10px] uppercase tracking-widest placeholder:text-white-100/10"
                        required 
                     />
                </div>
                <div className="relative border-b border-gold-500/20 group focus-within:border-gold-500 transition-all pb-2">
                     <Lock className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500/40 group-focus-within:text-gold-500" />
                     <input 
                        type="password" 
                        placeholder="CONFIRM NEW PASSWORD" 
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full bg-transparent border-none outline-none pl-10 text-[10px] uppercase tracking-widest placeholder:text-white-100/10"
                        required 
                     />
                </div>
            </div>

            <button 
                type="submit" 
                disabled={loading}
                className="w-full btn-gold py-5 flex items-center justify-center space-x-4 shadow-[0_10px_40px_-10px_rgba(212,175,55,0.3)] hover:shadow-[0_20px_60px_-12px_rgba(212,175,55,0.5)]"
            >
                {loading ? 'SECURING...' : <><ArrowRight className="w-4 h-4" /> <span>FINALIZE RESET</span></>}
            </button>
        </form>
    );
}

export default function ResetPasswordPage() {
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
                <Suspense fallback={<div className="text-gold-500 text-center animate-pulse">Loading...</div>}>
                    <ResetPasswordFormSnippet />
                </Suspense>
            </motion.div>
        </div>
    );
}
