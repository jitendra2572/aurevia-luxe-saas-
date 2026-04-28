"use client";
import { useState, useEffect } from 'react';
import { Loader2, Plus, X, Upload, Save, Package, Trash2, Image as ImageIcon } from 'lucide-react';
import { CldUploadWidget } from 'next-cloudinary';

export default function ProductForm({ initialData = null, onSubmit, isLoading = false }) {
  const [formData, setFormData] = useState(initialData || {
    name: '',
    description: '',
    price: 0,
    discount_price: 0,
    category_id: '',
    stock: 0,
    is_featured: false,
    variants: [],
    images: [], // For Cloudinary URLs
    material: '',
    gender: 'unisex'
  });

  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('/api/admin/categories');
        if (res.ok) {
          const data = await res.json();
          setCategories(data);
        }
      } catch (err) {
        console.error('Failed to fetch categories:', err);
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  const [newVariant, setNewVariant] = useState({ name: 'Size', value: '', stock: 0, price_adjustment: 0 });

  const addVariant = () => {
    if (newVariant.value) {
      setFormData({ ...formData, variants: [...formData.variants, { ...newVariant, id: Date.now() }] });
      setNewVariant({ name: 'Size', value: '', stock: 0, price_adjustment: 0 });
    }
  };

  const removeVariant = (id) => {
    setFormData({ ...formData, variants: formData.variants.filter(v => v.id !== id) });
  };

  const handleUploadSuccess = (result) => {
    if (result.event === 'success') {
      const newUrl = result.info.secure_url;
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, newUrl]
      }));
    }
  };

  const removeImage = (urlToRemove) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter(url => url !== urlToRemove)
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        {/* Basic Information */}
        <div className="dashboard-card">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
             <Package className="h-5 w-5 text-gold" />
             Basic Information
          </h3>
          <div className="space-y-6">
            <div>
              <label className="label-text">Product Name</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="e.g. Royal Gold Necklace" 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label className="label-text">Description</label>
              <textarea 
                className="input-field min-h-[150px] resize-none py-4" 
                placeholder="Describe the luxury product in detail..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              ></textarea>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label-text">Base Price ($)</label>
                <input 
                  type="number" 
                  className="input-field" 
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                />
              </div>
              <div>
                <label className="label-text">Discount Price ($)</label>
                <input 
                  type="number" 
                  className="input-field" 
                  value={formData.discount_price}
                  onChange={(e) => setFormData({ ...formData, discount_price: Number(e.target.value) })}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Variants Management */}
        <div className="dashboard-card">
          <h3 className="text-lg font-bold mb-6">Product Variants</h3>
          <div className="space-y-4">
             <div className="grid grid-cols-4 gap-3 items-end bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-4 rounded-xl">
               <div className="col-span-1">
                 <label className="label-text">Type</label>
                 <select 
                    className="input-field"
                    value={newVariant.name}
                    onChange={(e) => setNewVariant({ ...newVariant, name: e.target.value })}
                 >
                    <option value="Size">Size</option>
                    <option value="Color">Color</option>
                    <option value="Material">Material</option>
                 </select>
               </div>
               <div className="col-span-1">
                 <label className="label-text">Value</label>
                 <input 
                    type="text" 
                    className="input-field" 
                    placeholder="e.g. XL"
                    value={newVariant.value}
                    onChange={(e) => setNewVariant({ ...newVariant, value: e.target.value })}
                 />
               </div>
               <div className="col-span-1">
                 <label className="label-text">Adj. Price</label>
                 <input 
                    type="number" 
                    className="input-field"
                    value={newVariant.price_adjustment}
                    onChange={(e) => setNewVariant({ ...newVariant, price_adjustment: Number(e.target.value) })}
                 />
               </div>
               <button onClick={addVariant} className="h-[42px] btn-primary w-full">
                 <Plus className="h-4 w-4" /> Add
               </button>
             </div>

             <div className="space-y-2">
               {formData.variants.map((v) => (
                 <div key={v.id} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 dark:border-gray-900 bg-white dark:bg-black group">
                    <div className="flex items-center gap-4">
                       <span className="text-xs font-bold uppercase text-gold py-1 px-2 bg-gold/5 rounded-md border border-gold/10">{v.name}</span>
                       <span className="text-sm font-medium">{v.value}</span>
                       <span className="text-xs text-gray-400">({v.price_adjustment >= 0 ? '+' : ''}${v.price_adjustment})</span>
                    </div>
                    <button onClick={() => removeVariant(v.id)} className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg group-hover:bg-red-50 transition-colors">
                      <Trash2 className="h-4 w-4" />
                    </button>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {/* Actions */}
        <div className="dashboard-card">
          <button 
            disabled={isLoading}
            onClick={() => onSubmit(formData)} 
            className="btn-primary w-full py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Save className="h-5 w-5" />
            )}
            {isLoading ? 'Processing...' : (initialData ? 'Update Product' : 'Save Product')}
          </button>
          <button className="btn-secondary w-full mt-4" disabled={isLoading}>Save to Drafts</button>
        </div>

        {/* Categories & Stock */}
        <div className="dashboard-card">
           <div className="space-y-6">
             <div>
               <label className="label-text">Category</label>
               <select 
                  className="input-field"
                  disabled={loadingCategories}
                  value={formData.category_id}
                  onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
               >
                 <option value="">{loadingCategories ? 'Loading...' : 'Select Category'}</option>
                 {categories.filter(c => !c.parent_id).map(parent => (
                    <optgroup key={parent.id} label={parent.name}>
                      <option value={parent.id}>{parent.name} (Main)</option>
                      {categories.filter(sub => sub.parent_id === parent.id).map(sub => (
                        <option key={sub.id} value={sub.id}>&nbsp;&nbsp;{sub.name}</option>
                      ))}
                    </optgroup>
                 ))}
                 {/* Standalone categories that don't have sub-categories nor are they parents can go here? 
                     Actually, my seed lists them with parents.
                 */}
               </select>
             </div>
             <div>
               <label className="label-text">Material</label>
               <input 
                  type="text" 
                  className="input-field"
                  placeholder="e.g. 18K Gold, Silk"
                  value={formData.material}
                  onChange={(e) => setFormData({ ...formData, material: e.target.value })}
               />
             </div>
             <div>
               <label className="label-text">Base Stock</label>
               <input 
                  type="number" 
                  className="input-field"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
               />
             </div>
             <div>
               <label className="label-text">Target Gender</label>
               <select 
                  className="input-field"
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
               >
                 <option value="unisex">Unisex</option>
                 <option value="men">Men</option>
                 <option value="women">Women</option>
                 <option value="kids">Kids</option>
               </select>
             </div>
             <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-4 rounded-xl">
                <div>
                  <label className="block text-sm font-semibold">Featured Product</label>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Display this on the luxury home showcase.</p>
                </div>
                <input 
                  type="checkbox" 
                  className="h-5 w-5 rounded-md accent-gold"
                  checked={formData.is_featured}
                  onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                />
             </div>
           </div>
        </div>

        {/* Media Management */}
        <div className="dashboard-card">
          <h3 className="text-sm font-bold mb-4 uppercase tracking-widest text-gray-400">Product Media</h3>
          
          {/* Image Preview Grid */}
          {formData.images.length > 0 && (
            <div className="grid grid-cols-2 gap-4 mb-6">
              {formData.images.map((url, index) => (
                <div key={index} className="relative aspect-square rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 group">
                  <img src={url} alt="Product" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      type="button"
                      onClick={() => removeImage(url)}
                      className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <CldUploadWidget 
            uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "ml_default"} 
            onSuccess={handleUploadSuccess}
            options={{
              maxFiles: 5,
              resourceType: "image",
              clientAllowedFormats: ["png", "jpeg", "jpg", "webp"],
            }}
          >
            {({ open }) => (
              <div 
                onClick={() => open()}
                className="border-dashed border-2 border-gold/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-gold/5 transition-all group"
              >
                 <div className="h-12 w-12 rounded-full bg-gold/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                   <Upload className="h-6 w-6 text-gold" />
                 </div>
                 <p className="text-sm font-bold text-gray-900 dark:text-white">Upload Images</p>
                 <p className="text-xs text-gray-500 mt-1">Images will be stored on Cloudinary</p>
              </div>
            )}
          </CldUploadWidget>
        </div>
      </div>
    </div>
  );
}
