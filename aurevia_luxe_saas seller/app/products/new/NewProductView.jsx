"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CldUploadWidget } from 'next-cloudinary';
import { 
  Plus, X, Upload, Save, ChevronLeft, Loader2, Package, 
  Image as ImageIcon, RefreshCw, Tag, Ruler, Palette, 
  Layers, ShoppingBag, IndianRupee, Percent, TrendingUp,
  AlertCircle, CheckCircle2
} from 'lucide-react';
import Link from 'next/link';

// Constants
const COMMISSION_RATE = 15; // 15% for Fashion

export default function NewProductView() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    description: '',
    price: '',
    discount_price: '',
    category_id: '',
    stock_quantity: '',
    material: '',
    gender: 'Men', // Men, Women, Kids
    size: [], // Multiple sizes S, M, L, XL
    color: '',
    images: [],
    sku: `AL-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
  });

  const [previews, setPreviews] = useState([]);

  useEffect(() => {
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  // Live Calculations
  const price = parseFloat(formData.price) || 0;
  const discountPrice = parseFloat(formData.discount_price) || 0;
  const effectivePrice = discountPrice > 0 ? discountPrice : price;
  const commission = (effectivePrice * COMMISSION_RATE) / 100;
  const earnings = effectivePrice - commission;

  const handleSizeToggle = (s) => {
    setFormData(prev => ({
      ...prev,
      size: prev.size.includes(s) 
        ? prev.size.filter(size => size !== s) 
        : [...prev.size, s]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.images.length === 0) {
      alert("Please upload at least one image of your product.");
      return;
    }
    
    setLoading(true);
    try {
      // Prepare attributes JSON
      const attributes = {
        brand: formData.brand,
        material: formData.material,
        size: formData.size,
        gender: formData.gender,
        color: formData.color,
        commission_rate: COMMISSION_RATE
      };

      const payload = {
        ...formData,
        attributes: JSON.stringify(attributes),
        main_image: formData.images[0]
      };

      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        router.push('/products');
      } else {
        const error = await res.json();
        alert(error.error || "Failed to create product");
      }
    } catch (error) {
      console.error('Submit error', error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleUploadSuccess = (result) => {
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, result.info.secure_url]
    }));
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 space-y-12 bg-slate-50/50 min-h-screen">
      <Link href="/products" className="inline-flex items-center gap-2 text-slate-500 hover:text-amber-600 font-bold uppercase tracking-widest text-xs transition-all hover:-translate-x-1">
        <ChevronLeft size={16} /> Back to Inventory
      </Link>

      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-4">
             <span className="bg-amber-500 text-white p-2 rounded-xl shadow-lg shadow-amber-500/20">
                <ShoppingBag size={24} />
             </span>
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-600">Merchant Portal</span>
          </div>
          <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
            List New <span className="text-amber-500 underline decoration-slate-900/10 underline-offset-8">Fashion Item</span>
          </h1>
          <p className="text-slate-400 font-medium text-lg mt-4 max-w-2xl">Expand your boutique's presence by adding a new high-fashion creation to the Aurevia Luxe catalog.</p>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Product Info */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Basic Details */}
          <section className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-200/60 dark:border-slate-800">
            <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
              <Package className="text-amber-500" /> General Details
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="md:col-span-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Product Name</label>
                <input 
                  required
                  placeholder="e.g. Vintage Italian Silk Dress"
                  className="w-full bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-bold text-lg"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Brand Name</label>
                <input 
                  required
                  placeholder="e.g. Aurevia Luxe"
                  className="w-full bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-bold"
                  value={formData.brand}
                  onChange={(e) => setFormData({...formData, brand: e.target.value})}
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Collection Category</label>
                <select 
                  required
                  className="w-full bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none font-bold appearance-none cursor-pointer"
                  value={formData.category_id}
                  onChange={(e) => setFormData({...formData, category_id: e.target.value})}
                >
                   <option value="">Select Category</option>
                   {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Product Narrative</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Tell the story of this piece, the craftsmanship, and its unique appeal..."
                  className="w-full bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-medium text-slate-600 dark:text-slate-300"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>
            </div>
          </section>

          {/* Fashion attributes */}
          <section className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-200/60 dark:border-slate-800">
            <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
              <Layers className="text-amber-500" /> Fashion Attributes
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Target Audience</label>
                <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
                  {['Men', 'Women', 'Kids'].map(g => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setFormData({...formData, gender: g})}
                      className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                        formData.gender === g 
                          ? 'bg-white dark:bg-slate-700 text-amber-600 shadow-sm' 
                          : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Primary Color</label>
                <div className="relative">
                   <div className="absolute left-5 top-1/2 -translate-y-1/2">
                      <Palette size={18} className="text-slate-400" />
                   </div>
                   <input 
                    required
                    placeholder="e.g. Midnight Blue"
                    className="w-full bg-slate-50 dark:bg-slate-800 p-5 pl-12 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-bold"
                    value={formData.color}
                    onChange={(e) => setFormData({...formData, color: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 block">Available Sizes</label>
                <div className="flex flex-wrap gap-3">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(sz => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => handleSizeToggle(sz)}
                      className={`h-12 w-14 rounded-xl text-xs font-black transition-all ${
                        formData.size.includes(sz)
                          ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20 ring-2 ring-amber-500/10'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-amber-500 hover:text-amber-500'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Material Heritage</label>
                <div className="relative">
                   <div className="absolute left-5 top-1/2 -translate-y-1/2">
                      <Ruler size={18} className="text-slate-400" />
                   </div>
                   <input 
                    required
                    placeholder="e.g. 100% Egyptian Cotton"
                    className="w-full bg-slate-50 dark:bg-slate-800 p-5 pl-12 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-bold"
                    value={formData.material}
                    onChange={(e) => setFormData({...formData, material: e.target.value})}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Media upload */}
          <section className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-200/60 dark:border-slate-800">
             <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-black flex items-center gap-3">
                  <Upload className="text-amber-500" /> Gallery & Media
                </h3>
             </div>
             
             <div className="space-y-8">
                <CldUploadWidget 
                  options={{ multiple: true, maxFiles: 6, clientAllowedFormats: ['png', 'jpeg', 'jpg', 'webp'] }}
                  uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "ml_default"}
                  onSuccess={handleUploadSuccess}
                >
                  {({ open }) => (
                    <button 
                      type="button"
                      onClick={() => open()}
                      className="w-full py-12 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-[2.5rem] flex flex-col items-center justify-center gap-4 hover:border-amber-500 hover:bg-amber-50/50 dark:hover:bg-amber-500/5 transition-all group relative overflow-hidden"
                    >
                      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-full group-hover:scale-110 transition-transform shadow-sm">
                        <Upload size={28} className="text-slate-400 group-hover:text-amber-500" />
                      </div>
                      <div className="text-center">
                         <span className="text-sm font-black uppercase tracking-[0.2em] text-slate-800 dark:text-white block mb-1">Click to Upload Images</span>
                         <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Recommended: 1000x1000 JPG/PNG (Up to 6)</span>
                      </div>
                    </button>
                  )}
                </CldUploadWidget>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                   {formData.images.map((img, i) => (
                      <div key={i} className="relative aspect-square rounded-2xl overflow-hidden shadow-md group border border-slate-100 dark:border-slate-800">
                         <img src={img} className="w-full h-full object-cover" />
                         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                            <button 
                              type="button"
                              onClick={() => setFormData({...formData, images: formData.images.filter((_, idx) => idx !== i)})}
                              className="w-full h-10 bg-red-500 hover:bg-red-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
                            >
                              <X size={14} /> Remove
                            </button>
                         </div>
                         {i === 0 && (
                           <div className="absolute top-2 left-2 bg-amber-500 text-white text-[8px] font-black px-2 py-1 rounded-lg uppercase tracking-widest shadow-lg">Primary</div>
                         )}
                      </div>
                   ))}
                   {formData.images.length < 6 && [...Array(Math.max(0, 3 - formData.images.length))].map((_, i) => (
                      <div key={i} className="aspect-square rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-center bg-slate-50/50">
                         <ImageIcon className="text-slate-200 dark:text-slate-800" size={24} />
                      </div>
                   ))}
                </div>
             </div>
          </section>
        </div>

        {/* Right Column: Pricing, Commission & Summary */}
        <div className="lg:col-span-4 space-y-8">
           
           {/* Pricing & Strategy */}
           <section className="bg-white dark:bg-slate-900 p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-slate-200/60 dark:border-slate-800 sticky top-10">
              <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                 <TrendingUp size={24} className="text-amber-500" /> Pricing Architecture
              </h3>

              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Boutique Listing Price</label>
                  <div className="relative group">
                     <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-slate-800 dark:text-white text-xl">₹</span>
                     <input 
                       type="number" required
                       placeholder="0.00"
                       className="w-full bg-slate-50 dark:bg-slate-800 p-5 pl-12 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-black text-2xl"
                       value={formData.price}
                       onChange={(e) => setFormData({...formData, price: e.target.value})}
                     />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Special Event Price (Optional)</label>
                  <div className="relative group">
                     <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-slate-400 text-xl">₹</span>
                     <input 
                       type="number"
                       placeholder="Discounted price"
                       className="w-full bg-slate-50 dark:bg-slate-800 p-5 pl-12 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-bold text-xl text-amber-600"
                       value={formData.discount_price}
                       onChange={(e) => setFormData({...formData, discount_price: e.target.value})}
                     />
                  </div>
                  {discountPrice > 0 && discountPrice >= price && (
                    <p className="mt-2 text-red-500 text-[10px] font-bold flex items-center gap-1 uppercase tracking-tighter">
                      <AlertCircle size={12} /> Discount must be lower than original
                    </p>
                  )}
                </div>

                <div>
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Inventory Allocation</label>
                   <input 
                     type="number" required
                     placeholder="Available pieces"
                     className="w-full bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-black text-2xl"
                     value={formData.stock_quantity}
                     onChange={(e) => setFormData({...formData, stock_quantity: e.target.value})}
                   />
                </div>

                {/* Live Commission Display */}
                <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800">
                    <div className="bg-slate-900 dark:bg-black rounded-[2rem] p-8 text-white space-y-6 shadow-2xl">
                        <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Target Value</span>
                            <span className="text-xl font-bold">₹{effectivePrice.toLocaleString('en-IN')}</span>
                        </div>
                        
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Commission</span>
                                <span className="bg-red-500/20 text-red-300 text-[10px] px-2 py-0.5 rounded-full font-black border border-red-500/20">{COMMISSION_RATE}%</span>
                            </div>
                            <span className="text-lg font-black text-red-400">- ₹{commission.toLocaleString('en-IN')}</span>
                        </div>

                        <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-amber-500 block mb-1">Your Payout</span>
                                <span className="text-3xl font-black text-emerald-400 tracking-tighter">
                                    ₹{earnings.toLocaleString('en-IN')}
                                </span>
                            </div>
                            <CheckCircle2 className="text-emerald-500 mb-1" size={28} />
                        </div>
                        
                        <p className="text-[9px] font-bold text-slate-500 leading-relaxed uppercase tracking-tighter text-center pt-2">
                           Calculated in real-time based on your pricing strategy.
                        </p>
                    </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    disabled={loading || (discountPrice > 0 && discountPrice >= price)}
                    className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-slate-200 disabled:cursor-not-allowed text-white py-6 rounded-[2rem] font-black text-xl uppercase tracking-[0.4em] shadow-xl shadow-amber-500/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 group mt-4 overflow-hidden relative"
                  >
                    {loading ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      <>
                        <Save className="group-hover:rotate-12 transition-transform" />
                        <span>Launch Listing</span>
                      </>
                    )}
                    {loading && <span className="ml-2 animate-pulse">Syncing...</span>}
                  </button>
                  <p className="text-center text-[9px] font-black text-slate-400 uppercase tracking-widest mt-6 bg-slate-100 dark:bg-slate-800 py-3 rounded-xl px-4 flex items-center justify-center gap-2">
                    <AlertCircle size={10} className="text-amber-500" /> All listings are subject to Aurevia Luxe quality standards
                  </p>
                </div>
              </div>
           </section>
        </div>
      </form>
    </div>
  );
}
