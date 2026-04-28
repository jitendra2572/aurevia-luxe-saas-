"use client";
import { useState, useEffect } from 'react';
import { Layers, Plus, Search, MoreHorizontal, Trash2, Edit, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newCat, setNewCat] = useState({ name: '', slug: '', parent_id: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/admin/categories');
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCat)
      });
      if (res.ok) {
        toast.success('Category created successfully');
        setNewCat({ name: '', slug: '', parent_id: '' });
        fetchCategories();
      } else {
        toast.error('Failed to create category');
      }
    } catch (err) {
      toast.error('An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
             <Layers className="h-8 w-8 text-gold" />
             Categories
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Organize your products for easy browsing.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="dashboard-card !p-0 overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 dark:bg-gray-900/40">
                  <th className="table-th">Category Name</th>
                  <th className="table-th">Slug</th>
                  <th className="table-th">Type</th>
                  <th className="table-th">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="4" className="p-8 text-center text-gray-500">
                      <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-gold" />
                      Loading categories...
                    </td>
                  </tr>
                ) : categories.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="p-8 text-center text-gray-500">No categories found.</td>
                  </tr>
                ) : categories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors">
                    <td className="table-td font-semibold text-gray-900 dark:text-white">
                      <div className="flex items-center gap-2">
                        {cat.parent_id && <span className="text-gray-400">└─</span>}
                        {cat.name}
                      </div>
                    </td>
                    <td className="table-td text-gray-500">{cat.slug}</td>
                    <td className="table-td font-medium">
                      {cat.parent_id ? (
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">Sub-category</span>
                      ) : (
                        <span className="text-xs bg-gold/10 text-gold px-2 py-1 rounded">Parent</span>
                      )}
                    </td>
                    <td className="table-td">
                       <div className="flex items-center gap-3">
                          <button className="p-2 text-gray-400 hover:text-gold transition-colors"><Edit className="h-4 w-4" /></button>
                          <button className="p-2 text-gray-400 hover:text-red-500 transition-colors"><Trash2 className="h-4 w-4" /></button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
           <div className="dashboard-card sticky top-24">
              <h3 className="text-lg font-bold mb-6">Quick Create</h3>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                   <label className="label-text">Category Name</label>
                   <input 
                    type="text" 
                    className="input-field" 
                    placeholder="e.g. Watches" 
                    required
                    value={newCat.name}
                    onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
                   />
                </div>
                <div>
                   <label className="label-text">Select Parent (Optional)</label>
                   <select 
                    className="input-field"
                    value={newCat.parent_id}
                    onChange={(e) => setNewCat({ ...newCat, parent_id: e.target.value })}
                   >
                     <option value="">No Parent (Main Category)</option>
                     {categories.filter(c => !c.parent_id).map(c => (
                       <option key={c.id} value={c.id}>{c.name}</option>
                     ))}
                   </select>
                </div>
                <div>
                   <label className="label-text">Custom Slug (Optional)</label>
                   <input 
                    type="text" 
                    className="input-field" 
                    placeholder="e.g. luxury-watches" 
                    value={newCat.slug}
                    onChange={(e) => setNewCat({ ...newCat, slug: e.target.value })}
                   />
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn-primary w-full shadow-lg shadow-gold/20 flex items-center justify-center gap-2"
                >
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {isSubmitting ? 'Creating...' : 'Create Category'}
                </button>
              </form>
           </div>
        </div>
      </div>
    </div>
  );
}
