"use client"
import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, HelpCircle, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleForgot = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');

        try {
            const res = await fetch('/api/auth/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, type: 'reset' }),
            });

            const data = await res.json();
            if (res.ok) {
                setMessage('Verification key dispatched to your inbox.');
                setTimeout(() => router.push(`/reset-password?email=${email}`), 2000);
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
                     <h2 className="text-3xl font-serif gold-text mb-4 uppercase tracking-[0.2em]">Recover Access</h2>
                     <p className="text-[10px] uppercase tracking-[0.4em] font-light text-white-100/40">Enter your email to request an authentication reset protocol.</p>
                </div>

                {error && <p className="bg-red-500/10 border border-red-500/40 text-red-400 text-[10px] uppercase tracking-widest p-4 mb-8 text-center">{error}</p>}
                {message && <p className="bg-green-500/10 border border-green-500/40 text-green-400 text-[10px] uppercase tracking-widest p-4 mb-8 text-center">{message}</p>}

                <form onSubmit={handleForgot} className="space-y-10">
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
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full btn-gold py-5 flex items-center justify-center space-x-4 shadow-[0_10px_40px_-10px_rgba(212,175,55,0.3)] hover:shadow-[0_20px_60px_-12px_rgba(212,175,55,0.5)]"
                    >
                        {loading ? 'PROCESSING...' : <><HelpCircle className="w-4 h-4" /> <span>RESET PROTOCOL</span></>}
                    </button>
                    
                    <div className="text-center mt-12">
                         <Link href="/login" className="text-[8px] uppercase tracking-[0.4em] font-light text-white-100/40 hover:text-gold-500 transition-colors flex items-center justify-center space-x-2">
                             <ArrowLeft className="w-3 h-3" /> <span>Back to Authentication</span>
                         </Link>
                    </div>

                </form>
            </motion.div>
        </div>
    );
}
