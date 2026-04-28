"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Loader2, ArrowRight, User, PlusCircle } from 'lucide-react';

export default function RegisterView() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    otp: '',
    shop_name: '',
    description: '',
    gst_number: '',
    bank_account_number: '',
    ifsc_code: '',
    bank_name: '',
    account_holder_name: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const router = useRouter();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, type: 'signup' }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage('Verification key dispatched to your inbox.');
        nextStep();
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
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/register-seller', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        router.push('/login?registered=true');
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
    <div className="flex min-h-screen items-center justify-center bg-[#050505] p-4 overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#D4AF37]/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#D4AF37]/5 blur-[120px] rounded-full"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl relative z-10 py-12"
      >
        <div className="text-center mb-10">
           <div className="mx-auto h-20 w-20 rounded-3xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B] flex items-center justify-center shadow-[0_20px_50px_rgba(212,175,55,0.3)] mb-8">
              <PlusCircle className="h-10 w-10 text-black" />
           </div>
           <h1 className="text-4xl font-bold gold-text tracking-tight mb-2">Partner Onboarding</h1>
           <div className="flex justify-center space-x-2 mt-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className={`h-1 w-8 rounded-full transition-all duration-500 ${step >= i ? 'bg-[#D4AF37]' : 'bg-white/5'}`}></div>
              ))}
           </div>
        </div>

        <div className="bg-black/40 backdrop-blur-3xl border border-[#D4AF37]/10 p-10 md:p-12 shadow-[0_30px_100px_rgba(0,0,0,0.5)] relative overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.form 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleSendOTP} 
                className="space-y-8"
              >
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="label-text">PARTNER NAME</label>
                    <div className="relative group/input">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input 
                        type="text" 
                        name="name"
                        className="w-full bg-white/5 border border-white/5 rounded-none px-12 py-4 text-sm focus:border-[#D4AF37]/50 outline-none transition-all placeholder:text-slate-700"
                        placeholder="FULL NAME"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="label-text">OFFICIAL EMAIL</label>
                    <div className="relative group/input">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input 
                        type="email" 
                        name="email"
                        className="w-full bg-white/5 border border-white/5 rounded-none px-12 py-4 text-sm focus:border-[#D4AF37]/50 outline-none transition-all placeholder:text-slate-700"
                        placeholder="partner@example.com"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>

                {error && <p className="text-red-500 text-[10px] uppercase tracking-widest text-center">{error}</p>}

                <button 
                  type="submit" 
                  disabled={loading}
                  className="btn-gold w-full py-5 flex items-center justify-center space-x-3"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><span>SEND VERIFICATION KEY</span> <ArrowRight className="h-4 w-4" /></>}
                </button>
              </motion.form>
            )}

            {step === 2 && (
              <motion.form 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={(e) => { e.preventDefault(); nextStep(); }}
                className="space-y-8"
              >
                <div className="space-y-6">
                   <div className="space-y-2">
                    <label className="label-text">VERIFICATION KEY</label>
                    <input 
                      type="text" 
                      name="otp"
                      maxLength={6}
                      className="w-full bg-white/5 border border-white/5 rounded-none px-6 py-4 text-center text-xl tracking-[1em] focus:border-[#D4AF37]/50 outline-none transition-all placeholder:text-slate-700"
                      placeholder="000000"
                      required
                      value={formData.otp}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="label-text">ESTABLISH CYPHER</label>
                    <div className="relative group/input">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input 
                        type="password" 
                        name="password"
                        className="w-full bg-white/5 border border-white/5 rounded-none px-12 py-4 text-sm focus:border-[#D4AF37]/50 outline-none transition-all placeholder:text-slate-700"
                        placeholder="PASSWORD"
                        required
                        value={formData.password}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="label-text">CONFIRM CYPHER</label>
                    <div className="relative group/input">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input 
                        type="password" 
                        name="confirmPassword"
                        className="w-full bg-white/5 border border-white/5 rounded-none px-12 py-4 text-sm focus:border-[#D4AF37]/50 outline-none transition-all placeholder:text-slate-700"
                        placeholder="RE-ENTER PASSWORD"
                        required
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button type="button" onClick={prevStep} className="w-1/3 text-[10px] uppercase tracking-widest text-slate-500 border border-white/5">Back</button>
                  <button type="submit" className="btn-gold flex-1 py-5">CONTINUE</button>
                </div>
              </motion.form>
            )}

            {step === 3 && (
              <motion.form 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={(e) => { e.preventDefault(); nextStep(); }}
                className="space-y-8"
              >
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="label-text">BOUTIQUE NAME</label>
                    <input 
                      type="text" 
                      name="shop_name"
                      className="w-full bg-white/5 border border-white/5 rounded-none px-6 py-4 text-sm focus:border-[#D4AF37]/50 outline-none transition-all"
                      placeholder="SHOP NAME"
                      required
                      value={formData.shop_name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="label-text">BOUTIQUE DESCRIPTION</label>
                    <textarea 
                      name="description"
                      rows={4}
                      className="w-full bg-white/5 border border-white/5 rounded-none px-6 py-4 text-sm focus:border-[#D4AF37]/50 outline-none transition-all"
                      placeholder="Tell us about your luxury collections..."
                      required
                      value={formData.description}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                <div className="flex space-x-4">
                  <button type="button" onClick={prevStep} className="w-1/3 text-[10px] uppercase tracking-widest text-slate-500 border border-white/5">Back</button>
                  <button type="submit" className="btn-gold flex-1 py-5">CONTINUE</button>
                </div>
              </motion.form>
            )}

            {step === 4 && (
              <motion.form 
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                onSubmit={handleRegister}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="label-text">GST NUMBER</label>
                    <input name="gst_number" className="w-full bg-white/5 border border-white/5 p-4 text-xs" required value={formData.gst_number} onChange={handleInputChange} />
                  </div>
                  <div className="space-y-2">
                    <label className="label-text">HOLDER NAME</label>
                    <input name="account_holder_name" className="w-full bg-white/5 border border-white/5 p-4 text-xs" required value={formData.account_holder_name} onChange={handleInputChange} />
                  </div>
                  <div className="space-y-2">
                    <label className="label-text">ACCOUNT NUMBER</label>
                    <input name="bank_account_number" className="w-full bg-white/5 border border-white/5 p-4 text-xs" required value={formData.bank_account_number} onChange={handleInputChange} />
                  </div>
                  <div className="space-y-2">
                    <label className="label-text">IFSC CODE</label>
                    <input name="ifsc_code" className="w-full bg-white/5 border border-white/5 p-4 text-xs" required value={formData.ifsc_code} onChange={handleInputChange} />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="label-text">BANK NAME</label>
                    <input name="bank_name" className="w-full bg-white/5 border border-white/5 p-4 text-xs" required value={formData.bank_name} onChange={handleInputChange} />
                  </div>
                </div>
                
                {error && <p className="text-red-500 text-[10px] uppercase tracking-widest text-center">{error}</p>}

                <div className="flex space-x-4">
                  <button type="button" onClick={prevStep} className="w-1/3 text-[10px] uppercase tracking-widest text-slate-500 border border-white/5">Back</button>
                  <button type="submit" disabled={loading} className="btn-gold flex-1 py-5">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'FINALIZE PROTOCOL'}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8 text-center">
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-medium">
                Already Registered? <Link href="/login" className="text-[#D4AF37] font-bold">Secure Login</Link>
            </p>
        </div>
      </motion.div>
    </div>
  );
}
