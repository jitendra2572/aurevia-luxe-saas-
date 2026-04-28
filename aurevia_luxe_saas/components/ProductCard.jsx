"use client"
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Eye, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductCard({ product }) {
  // Format price
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const [imgSrc, setImgSrc] = useState((product.image_url && product.image_url.trim() !== "") ? product.image_url : (product.image && product.image.trim() !== "") ? product.image : 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=200');

  return (
    <div className="group relative flex flex-col items-center bg-black-900 border border-gold-500/5 hover:border-gold-500/20 transition-all duration-500 shadow-2xl overflow-hidden p-6 md:p-8">
      
      {/* Badges/Category */}
      <div className="absolute top-6 left-6 z-10 flex flex-col space-y-2">
        <span className="text-gold-500/60 uppercase tracking-[0.4em] text-[8px] font-semibold">{product.category_name}</span>
        {product.is_featured && (
            <span className="text-[8px] tracking-[0.4em] text-white-100 bg-gold-500/20 px-2 py-1 uppercase font-bold border border-gold-500/40">Limited</span>
        )}
      </div>

      <div className="absolute top-6 right-6 z-10">
        <button className="text-white-100/40 hover:text-gold-500 transition-colors">
          <Heart className="w-5 h-5" />
        </button>
      </div>

      {/* Image Container */}
      <Link href={`/products/${product.id}`} className="relative h-[480px] w-full mb-8 overflow-hidden">
        <Image 
          src={imgSrc} 
          alt={product.name || 'Aurevia Masterpiece'} 
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-[2s] object-top"
          onError={() => setImgSrc('https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=200')}
        />
        <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors duration-500"></div>
        
        {/* Quick Actions Overlay Icons */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-6 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
           <button className="bg-white text-black p-4 rounded-full hover:bg-gold-500 hover:text-black transition-colors shadow-2xl">
              <ShoppingBag className="w-5 h-5" />
           </button>
           <button className="bg-white text-black p-4 rounded-full hover:bg-gold-500 hover:text-black transition-colors shadow-2xl">
              <Eye className="w-5 h-5" />
           </button>
        </div>
      </Link>

      {/* Product Information */}
      <div className="flex flex-col items-center text-center space-y-4">
        <Link href={`/products/${product.id}`} className="text-white-100 hover:text-gold-500 transition-colors text-lg md:text-xl uppercase tracking-[0.1em] font-serif">
          {product.name}
        </Link>
        <div className="h-[1px] w-12 bg-gold-500/20 group-hover:w-24 group-hover:bg-gold-500 transition-all duration-500"></div>
        <p className="text-gold-500 tracking-[0.2em] font-bold text-sm">
          {formatPrice(product.price)}
        </p>
      </div>

      <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <Link href={`/products/${product.id}`} className="text-[10px] uppercase tracking-[0.4em] font-semibold text-white-100/60 hover:text-gold-500 underline underline-offset-8 decoration-gold-500/20 hover:decoration-gold-500 transition-all">
          Details
        </Link>
      </div>

    </div>
  );
}
