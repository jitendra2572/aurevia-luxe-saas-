"use client"
import { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import { Filter, Search } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductsView() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState('all');
    const [sort, setSort] = useState('newest');

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await fetch('/api/categories');
                if (res.ok) {
                    const data = await res.json();
                    setCategories(data);
                }
            } catch (err) {
                console.error('Fetch categories error:', err);
            }
        };
        fetchCategories();
    }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const params = new URLSearchParams();
                if (category !== 'all') params.append('category', category);
                if (sort !== 'newest') params.append('sort', sort);
                
                const res = await fetch(`/api/products?${params.toString()}`);
                if (res.ok) {
                    const data = await res.json();
                    setProducts(data);
                }
            } catch (err) {
                console.error('Fetch collections error:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [category, sort]);

    return (
        <div className="bg-black-900 min-h-screen pt-12 pb-24">
            
            {/* Header */}
            <header className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 text-center border-b border-gold-500/10">
                <h1 className="text-4xl md:text-6xl mb-6 gold-text">Collections</h1>
                <p className="text-white-100/40 uppercase tracking-[0.4em] text-[10px] font-light max-w-xl mx-auto leading-relaxed">
                    Discover our meticulously crafted treasures, where every piece tells a story of unmatched artisanry and timeless luxury.
                </p>
            </header>

            {/* Filter Bar */}
            <div className="sticky top-20 z-40 glassmorphism border-y border-gold-500/10 py-6 mb-12">
                <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-wrap justify-between items-center gap-6">
                    
                    <div className="flex items-center space-x-8 text-[10px] uppercase tracking-[0.3em] font-semibold overflow-x-auto no-scrollbar whitespace-nowrap">
                        <button 
                            onClick={() => setCategory('all')} 
                            className={`${category === 'all' ? 'text-gold-500 underline underline-offset-8' : 'text-white-100/60 hover:text-white-100'} transition-all`}
                        >
                            All Pieces
                        </button>
                        {categories.filter(c => !c.parent_id).map(cat => (
                            <button 
                                key={cat.id}
                                onClick={() => setCategory(cat.slug)} 
                                className={`${category === cat.slug ? 'text-gold-500 underline underline-offset-8' : 'text-white-100/60 hover:text-white-100'} transition-all`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center space-x-6">
                        <div className="hidden md:flex items-center space-x-2 border-b border-gold-500/30 px-2 py-1">
                             <Search className="w-3 h-3 text-gold-500" />
                             <input type="text" placeholder="Search..." className="bg-transparent border-none p-0 text-[10px] uppercase tracking-widest placeholder:text-white-100/20 w-32 focus:ring-0" />
                        </div>
                        <button className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] font-semibold text-white-100/80 hover:text-gold-500">
                             <Filter className="w-4 h-4" />
                             <span>Filters</span>
                        </button>
                        <select 
                            className="bg-transparent text-[10px] uppercase tracking-[0.3em] font-semibold text-white-100/80 border-none outline-none focus:ring-0 cursor-pointer hover:text-gold-500 p-0"
                            onChange={(e) => setSort(e.target.value)}
                        >
                            <option value="newest">Newest First</option>
                            <option value="price_asc">Price: Low to High</option>
                            <option value="price_desc">Price: High to Low</option>
                        </select>
                    </div>

                </div>
            </div>

            {/* Grid */}
            <section className="max-w-[1440px] mx-auto px-6 md:px-12">
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                        {[1, 2, 3, 4, 5, 6].map((idx) => (
                            <div key={idx} className="h-[600px] bg-black-800 animate-pulse border border-gold-500/5"></div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
                        {products.map((product, idx) => (
                            <motion.div 
                                key={product.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: (idx % 3) * 0.1 }}
                            >
                                <ProductCard product={product} />
                            </motion.div>
                        ))}
                    </div>
                )}
            </section>

        </div>
    );
}
