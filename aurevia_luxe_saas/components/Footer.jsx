import Link from 'next/link';
import { Mail, Phone, Instagram, Navigation, Clock, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const years = new Date().getFullYear();

  return (
    <footer className="bg-black-900 text-white-100 py-24 border-t border-gold-500/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8">
        
        {/* Brand Section */}
        <div className="col-span-1 md:col-span-1 flex flex-col space-y-6">
          <Link href="/" className="text-3xl font-serif tracking-widest gold-text font-bold">
            AUREVIA
          </Link>
          <p className="text-sm text-gold-500/60 leading-relaxed font-light uppercase tracking-widest max-w-[280px]">
            Masterpieces of timeless elegance. Curated for the few who appreciate true luxury.
          </p>
          <div className="flex space-x-6">
            <Link href="#" className="hover:text-gold-500 transition-colors"><Instagram className="w-5 h-5" /></Link>
            <Link href="#" className="hover:text-gold-500 transition-colors"><Navigation className="w-5 h-5" /></Link>
          </div>
        </div>

        {/* Links Section 1 */}
        <div className="flex flex-col space-y-8">
          <h3 className="text-sm font-serif group cursor-default">
            EXPLORE
            <div className="h-[2px] w-8 bg-gold-500 mt-2 group-hover:w-16 transition-all duration-300"></div>
          </h3>
          <ul className="flex flex-col space-y-4 text-[10px] tracking-[0.2em] font-semibold text-white-100/60 transition-colors uppercase">
            <li><Link href="/products?category=jewelry" className="hover:text-gold-500">Fine Jewelry</Link></li>
            <li><Link href="/products?category=wear" className="hover:text-gold-500">Luxury Wear</Link></li>
            <li><Link href="/collections" className="hover:text-gold-500">Exclusive Series</Link></li>
            <li><Link href="/bespoke" className="hover:text-gold-500">Bespoke Design</Link></li>
          </ul>
        </div>

        {/* Links Section 2 */}
        <div className="flex flex-col space-y-8">
          <h3 className="text-sm font-serif group cursor-default">
            ASSISTANCE
            <div className="h-[2px] w-8 bg-gold-500 mt-2 group-hover:w-16 transition-all duration-300"></div>
          </h3>
          <ul className="flex flex-col space-y-4 text-[10px] tracking-[0.2em] font-semibold text-white-100/60 transition-colors uppercase">
            <li><Link href="/track" className="hover:text-gold-500 font-bold text-gold-500">Track Order</Link></li>
            <li><Link href="/orders" className="hover:text-gold-500">Order History</Link></li>
            <li><Link href="/faq" className="hover:text-gold-500">Customer Support</Link></li>
            <li><Link href="/shipping" className="hover:text-gold-500">Shipping & Returns</Link></li>
            <li><Link href="/sizing" className="hover:text-gold-500">Size Guides</Link></li>
            <li><Link href="/care" className="hover:text-gold-500">Product Care</Link></li>
          </ul>
        </div>

        {/* Contacts Section */}
        <div className="flex flex-col space-y-8">
          <h3 className="text-sm font-serif group cursor-default">
            CONNECT
            <div className="h-[2px] w-8 bg-gold-500 mt-2 group-hover:w-16 transition-all duration-300"></div>
          </h3>
          <div className="flex flex-col space-y-6">
             <div className="flex items-center space-x-4">
                <Mail className="w-4 h-4 text-gold-500" />
                <span className="text-[10px] uppercase tracking-widest font-semibold">concierge@aurevia.luxe</span>
             </div>
             <div className="flex items-center space-x-4">
                <Phone className="w-4 h-4 text-gold-500" />
                <span className="text-[10px] uppercase tracking-widest font-semibold">+1 (800) LUXE-AURE</span>
             </div>
             <div className="mt-4 flex items-center space-x-4 p-4 border border-gold-500/10 rounded-sm">
                <ShieldCheck className="w-6 h-6 text-gold-500" />
                <span className="text-[8px] tracking-[0.2em] leading-tight font-light uppercase">Secure payment and certified logistics partners.</span>
             </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-24 flex flex-col md:flex-row justify-between items-center py-10 border-t border-gold-500/5 text-[8px] uppercase tracking-[0.4em] font-light text-white-100/40">
        <p>&copy; {years} AUREVIA LUXE - ALL RIGHTS RESERVED.</p>
        <div className="flex space-x-10 mt-6 md:mt-0">
          <Link href="/privacy" className="hover:text-gold-500 transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-gold-500 transition-colors">Terms of Service</Link>
          <Link href="/cookies" className="hover:text-gold-500 transition-colors">Cookie Settings</Link>
        </div>
      </div>
    </footer>
  );
}
