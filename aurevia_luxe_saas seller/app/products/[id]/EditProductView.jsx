"use client";
import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { CldUploadWidget } from 'next-cloudinary';
import { 
  Plus, X, Upload, Save, ChevronLeft, Loader2, Package, 
  Image as ImageIcon, RefreshCw, Tag, Ruler, Palette, 
  Layers, ShoppingBag, IndianRupee, Percent, TrendingUp,
  AlertCircle, CheckCircle2, History, AlertTriangle
} from 'lucide-react';
import Link from 'next/link';

// Constants
const COMMISSION_RATE = 15; // 15% for Fashion

export default function EditProductView() {
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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
    gender: 'Men',
    size: [],
    color: '',
    images: [],
    sku: '',
    status: 'ACTIVE'
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          fetch('/api/categories'),
          fetch(`/api/products/${params.id}`)
        ]);
        
        const cats = await catRes.json();
        const product = await prodRes.json();
        
        setCategories(cats);
        
        // Parse attributes from JSON if they exist
        let attributes = {};
        try {
           attributes = typeof product.attributes === 'string' ? JSON.parse(product.attributes) : (product.attributes || {});
        } catch (e) {
           console.error("error parsing attributes", e);
        }

        setFormData({
          ...product,
          brand: attributes.brand || '',
          material: attributes.material || '',
          size: Array.isArray(attributes.size) ? attributes.size : [],
          gender: attributes.gender || 'Men',
          color: attributes.color || '',
          images: Array.isArray(product.images) ? product.images : (product.main_image ? [product.main_image] : [])
        });
      } catch (error) {
        console.error('Fetch error', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [params.id]);

  // Live Calculations
  const price = parseFloat(formData.price) || 0;
  const discountPrice = parseFloat(formData.discount_price) || 0;
  const effectivePrice = (discountPrice > 0 && discountPrice < price) ? discountPrice : price;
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
    setSaving(true);
    try {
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

      const res = await fetch(`/api/products/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        router.push('/products');
      }
    } catch (error) {
      console.error('Update error', error);
    } finally {
      setSaving(false);
    }
  };

  const handleUploadSuccess = (result) => {
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, result.info.secure_url]
    }));
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-slate-50">
       <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin text-amber-500 h-12 w-12" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Loading Boutique Metadata...</span>
       </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 space-y-12 bg-slate-50/50 min-h-screen">
      <Link href="/products" className="inline-flex items-center gap-2 text-slate-500 hover:text-amber-600 font-bold uppercase tracking-widest text-xs transition-all hover:-translate-x-1">
        <ChevronLeft size={16} /> Back to Vault
      </Link>

      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-4">
             <span className="bg-slate-900 text-white p-2 rounded-xl shadow-lg shadow-slate-900/20">
                <RefreshCw size={24} />
             </span>
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Curator Interface</span>
          </div>
          <h2 className="text-[10px] font-bold text-amber-500 uppercase tracking-[0.5em] mb-2">Refine Metadata</h2>
          <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
            Modify <span className="text-amber-500 underline decoration-slate-900/10 underline-offset-8">Catalogue Item</span>
          </h1>
        </div>
        <div className="bg-slate-200 dark:bg-slate-800 px-6 py-4 rounded-2xl flex items-center gap-4">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global SKU:</span>
            <span className="font-bold font-mono text-slate-900 dark:text-white">{formData.sku || 'UNASSIGNED'}</span>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column */}
        <div className="lg:col-span-8 space-y-8">
          
          <section className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-200/60 dark:border-slate-800">
            <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
              <Package className="text-amber-500" /> Essential Inventory Data
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="md:col-span-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Product Title</label>
                <input 
                  required
                  placeholder="Official product name"
                  className="w-full bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-bold text-lg"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Boutique Brand</label>
                <input 
                  required
                  placeholder="Designer or manufacturer"
                  className="w-full bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-bold"
                  value={formData.brand}
                  onChange={(e) => setFormData({...formData, brand: e.target.value})}
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Collection Segment</label>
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
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Boutique Narrative</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Detail the materials and craftsmanship..."
                  className="w-full bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-medium text-slate-600 dark:text-slate-300"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-200/60 dark:border-slate-800">
            <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
              <Layers className="text-amber-500" /> Fashion Metadata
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
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Exhibition Color</label>
                <div className="relative">
                   <div className="absolute left-4 top-1/2 -translate-y-1/2">
                      <Palette size={18} className="text-slate-400" />
                   </div>
                   <input 
                    required
                    className="w-full bg-slate-50 dark:bg-slate-800 p-5 pl-12 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-bold"
                    value={formData.color}
                    onChange={(e) => setFormData({...formData, color: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 block">Available Variations (Sizes)</label>
                <div className="flex flex-wrap gap-3">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(sz => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => handleSizeToggle(sz)}
                      className={`h-12 w-14 rounded-xl text-xs font-black transition-all ${
                        formData.size.includes(sz)
                          ? 'bg-amber-500 text-white shadow-lg'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-amber-500 hover:text-amber-500'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Heritage Material</label>
                <div className="relative">
                   <div className="absolute left-4 top-1/2 -translate-y-1/2">
                      <Ruler size={18} className="text-slate-400" />
                   </div>
                   <input 
                    required
                    className="w-full bg-slate-50 dark:bg-slate-800 p-5 pl-12 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-bold"
                    value={formData.material}
                    onChange={(e) => setFormData({...formData, material: e.target.value})}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-200/60 dark:border-slate-800">
             <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
               <Upload className="text-amber-500" /> Media Archives
             </h3>
             
             <div className="space-y-8">
                <CldUploadWidget 
                  options={{ multiple: true, maxFiles: 6 }}
                  uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "ml_default"}
                  onSuccess={handleUploadSuccess}
                >
                  {({ open }) => (
                    <button 
                      type="button"
                      onClick={() => open()}
                      className="w-full py-12 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-[2.5rem] flex flex-col items-center justify-center gap-4 hover:border-amber-500 hover:bg-amber-50/50 dark:hover:bg-amber-500/5 transition-all group shadow-sm"
                    >
                      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-full group-hover:scale-110 transition-transform">
                        <Upload size={28} className="text-slate-400 group-hover:text-amber-500" />
                      </div>
                      <div className="text-center">
                         <span className="text-sm font-black uppercase tracking-[0.2em] text-slate-800 dark:text-white block mb-1">Add Image Media</span>
                         <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Recommended hi-res PNG/JPG (Up to 6)</span>
                      </div>
                    </button>
                  )}
                </CldUploadWidget>

                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                   {formData.images.map((img, i) => (
                      <div key={i} className="relative aspect-square rounded-2xl overflow-hidden shadow-md group border border-slate-100 dark:border-slate-800">
                         <img src={img} className="w-full h-full object-cover" />
                         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                            <button 
                              type="button"
                              onClick={() => setFormData({...formData, images: formData.images.filter((_, idx) => idx !== i)})}
                              className="w-full h-10 bg-red-500 hover:bg-red-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg"
                            >
                              <X size={14} /> Remove
                            </button>
                         </div>
                         {i === 0 && (
                           <div className="absolute top-2 left-2 bg-amber-500 text-white text-[8px] font-black px-2 py-1 rounded-lg uppercase tracking-widest shadow-xl">Lead Image</div>
                         )}
                      </div>
                   ))}
                </div>
             </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-4 space-y-8">
           
           <section className="bg-white dark:bg-slate-900 p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-slate-200/60 dark:border-slate-800 top-10 sticky">
              <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                 <TrendingUp size={24} className="text-amber-500" /> Revenue Controls
              </h3>

              <div className="space-y-6">
                <div>
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Publication Status</label>
                   <select 
                     className={`w-full p-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] appearance-none cursor-pointer border transition-all ${
                        formData.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                        formData.status === 'PENDING' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                        'bg-red-50 text-red-600 border-red-100'
                     }`}
                     value={formData.status}
                     onChange={(e) => setFormData({...formData, status: e.target.value})}
                   >
                      <option value="ACTIVE">ACTIVE</option>
                      <option value="PENDING">PENDING</option>
                      <option value="OUT_OF_STOCK">OUT_OF_STOCK</option>
                      <option value="PREORDER">PREORDER</option>
                   </select>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Boutique Listing Price (₹)</label>
                  <div className="relative group">
                     <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-slate-800 dark:text-white text-xl">₹</span>
                     <input 
                       type="number" required
                       className="w-full bg-slate-50 dark:bg-slate-800 p-5 pl-12 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-black text-2xl"
                       value={formData.price}
                       onChange={(e) => setFormData({...formData, price: e.target.value})}
                     />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Campaign Price (₹)</label>
                  <div className="relative">
                     <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-slate-400 text-xl">₹</span>
                     <input 
                       type="number"
                       className="w-full bg-slate-50 dark:bg-slate-800 p-5 pl-12 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-bold text-xl text-amber-600"
                       value={formData.discount_price}
                       onChange={(e) => setFormData({...formData, discount_price: e.target.value})}
                     />
                  </div>
                </div>

                <div>
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Inventory Units</label>
                   <div className="relative">
                      <Package className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="number" required
                        className="w-full bg-slate-50 dark:bg-slate-800 p-5 pl-12 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-4 ring-amber-500/10 transition-all font-black text-2xl text-slate-900 dark:text-white"
                        value={formData.stock_quantity}
                        onChange={(e) => setFormData({...formData, stock_quantity: e.target.value})}
                      />
                   </div>
                </div>

                <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800">
                    <div className="bg-slate-900 rounded-[2rem] p-8 text-white space-y-6 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-amber-500/20 transition-all" />
                        
                        <div className="flex justify-between items-center relative">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Merchant Listing</span>
                            <span className="text-xl font-bold">₹{effectivePrice.toLocaleString('en-IN')}</span>
                        </div>
                        
                        <div className="flex justify-between items-center relative">
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Commission</span>
                                <span className="bg-red-500/20 text-red-300 text-[10px] px-2 py-0.5 rounded-full font-black border border-red-500/20">{COMMISSION_RATE}%</span>
                            </div>
                            <span className="text-lg font-black text-red-400">- ₹{commission.toLocaleString('en-IN')}</span>
                        </div>

                        <div className="pt-4 border-t border-white/10 flex justify-between items-end relative">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-amber-500 block mb-1">Your Earnings</span>
                                <span className="text-3xl font-black text-emerald-400 tracking-tighter">
                                    ₹{earnings.toLocaleString('en-IN')}
                                </span>
                            </div>
                            <CheckCircle2 className="text-emerald-500 mb-1 shadow-lg" size={32} />
                        </div>
                    </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    disabled={saving}
                    className="w-full bg-slate-900 dark:bg-amber-600 text-white py-6 rounded-[2rem] font-black text-xl uppercase tracking-[0.4em] shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 group"
                  >
                    {saving ? <Loader2 className="animate-spin" /> : <Save className="group-hover:rotate-12 transition-transform" />}
                    {saving ? 'SYNCING...' : 'Update Merchant Listing'}
                  </button>
                  <div className="mt-8 p-6 bg-amber-50 dark:bg-amber-500/5 rounded-3xl border border-amber-100 dark:border-amber-500/10 flex items-start gap-4">
                     <AlertTriangle className="text-amber-500 shrink-0 mt-1" size={18} />
                     <p className="text-[10px] font-medium text-amber-800 dark:text-amber-400 leading-relaxed uppercase tracking-tighter">
                        Changes to the Catalogue Item are logged and may trigger a secondary quality review by Aurevia Luxe curators.
                     </p>
                  </div>
                </div>
              </div>
           </section>
        </div>
      </form>
    </div>
  );
}
