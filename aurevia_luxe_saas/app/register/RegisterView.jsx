"use client"
import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Lock, User, PlusCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function RegisterView() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState(1); // 1: Info, 2: Verification
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const router = useRouter();

    const handleSendOTP = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');

        try {
            const res = await fetch('/api/auth/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, type: 'signup' }),
            });

            const data = await res.json();
            if (res.ok) {
                setMessage('Verification key dispatched to your inbox.');
                setStep(2);
            } else {
                setError(data.error || 'Failed to send verification key');
            }
        } catch (err) {
            setError('System Error: Unable to initiate protocol.');
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password, otp }),
            });

            const data = await res.json();
            if (res.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                window.dispatchEvent(new Event('auth-change'));
                router.push('/profile');
            } else {
                setError(data.error || 'Registration failed');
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
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gold-500 blur-[250px] rounded-full"></div>
            </div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md bg-black-800 border border-gold-500/10 p-12 md:p-16 relative z-10 shadow-2xl"
            >
                <div className="text-center mb-16">
                     <h2 className="text-3xl font-serif gold-text mb-4 uppercase tracking-[0.2em]">{step === 1 ? 'Initiate Legacy' : 'Verify Identity'}</h2>
                     <p className="text-[10px] uppercase tracking-[0.4em] font-light text-white-100/40">
                         {step === 1 ? 'Become part of the most exclusive circle of jewelry connoisseurs.' : `A 6-digit key has been sent to ${email}.`}
                     </p>
                </div>

                {error && <p className="bg-red-500/10 border border-red-500/40 text-red-400 text-[10px] uppercase tracking-widest p-4 mb-8 text-center">{error}</p>}
                {message && <p className="bg-green-500/10 border border-green-500/40 text-green-400 text-[10px] uppercase tracking-widest p-4 mb-8 text-center">{message}</p>}

                {step === 1 ? (
                    <form onSubmit={handleSendOTP} className="space-y-10">
                        <div className="space-y-6">
                            <div className="relative border-b border-gold-500/20 group focus-within:border-gold-500 transition-all pb-2">
                                 <User className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500/40 group-focus-within:text-gold-500" />
                                 <input 
                                    type="text" 
                                    placeholder="FULL NAME" 
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-transparent border-none outline-none pl-10 text-[10px] uppercase tracking-widest placeholder:text-white-100/10"
                                    required 
                                 />
                            </div>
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
                            {loading ? 'PROCESSING...' : <><PlusCircle className="w-4 h-4" /> <span>INITIATE PROTOCOL</span></>}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleRegister} className="space-y-10">
                        <div className="space-y-6">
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
                                    placeholder="SECURE PASSWORD" 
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
                                    placeholder="CONFIRM PASSWORD" 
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
                            {loading ? 'REGISTERING...' : <><ArrowRight className="w-4 h-4" /> <span>FINALIZE MEMBERSHIP</span></>}
                        </button>
                        
                        <button type="button" onClick={() => setStep(1)} className="w-full text-[8px] uppercase tracking-widest text-white-100/40 hover:text-gold-500 transition-colors">Wrong email? Start Over</button>
                    </form>
                )}

                <div className="text-center mt-12">
                     <p className="text-[8px] uppercase tracking-[0.4em] font-light text-white-100/40">
                         ALREADY AMONG US? <Link href="/login" className="text-gold-500 font-bold hover:underline underline-offset-8">LOG IN SECURELY</Link>
                     </p>
                </div>
            </motion.div>
        </div>
    );
}
