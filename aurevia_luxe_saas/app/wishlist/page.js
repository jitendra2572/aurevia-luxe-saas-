"use client"
import Link from 'next/link';
import { Heart, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WishlistPage() {
    return (
        <div className="bg-black-900 min-h-screen pt-24 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto overflow-hidden">
            <header className="mb-20">
                <Link href="/products" className="flex items-center space-x-4 text-white-100/40 hover:text-gold-500 mb-12 transition-colors uppercase tracking-[0.3em] text-[10px] font-semibold">
                    <ArrowLeft className="w-4 h-4" />
                    <span>Return to Boutique</span>
                </Link>
                <h1 className="text-4xl md:text-6xl gold-text uppercase tracking-widest font-serif">Your Wishlist</h1>
                <p className="text-[10px] uppercase tracking-[0.4em] font-light text-white-100/40 mt-4 italic">Artifacts you've marked for future acquisition</p>
            </header>

            <div className="flex flex-col items-center justify-center space-y-12 py-32 border-t border-gold-500/10">
                <div className="relative">
                    <div className="absolute inset-0 bg-gold-500/10 blur-3xl rounded-full"></div>
                    <Heart className="w-24 h-24 text-gold-500/20 relative z-10 stroke-[0.5px]" />
                </div>
                <div className="text-center space-y-4">
                    <h2 className="text-xl gold-text uppercase tracking-widest">Wishlist is Empty</h2>
                    <p className="text-[10px] text-white-100/40 uppercase tracking-[0.3em]">Explore our collection to find your next masterpiece</p>
                </div>
                <Link href="/products" className="bg-gold-500 text-black px-12 py-4 text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-gold-600 transition-all">
                    Browse All Collections
                </Link>
            </div>
        </div>
    );
}
