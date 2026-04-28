"use client"
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ShoppingCart, Heart, User, Search, Menu, X, ShieldCheck, Briefcase } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  const fetchCartCount = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
          setCartCount(0);
          return;
      }
      try {
          const res = await fetch('/api/cart', {
              headers: { 'Authorization': `Bearer ${token}` }
          });
          if (res.ok) {
              const data = await res.json();
              setCartCount(data.length);
          } else {
              setCartCount(0);
          }
      } catch (err) {
          setCartCount(0);
      }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    const checkUser = () => {
        const storedUser = localStorage.getItem('user');
        setUser(storedUser ? JSON.parse(storedUser) : null);
        fetchCartCount();
    };

    checkUser();
    fetchCartCount();
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('auth-change', checkUser);
    window.addEventListener('cart-change', fetchCartCount);
    
    return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('auth-change', checkUser);
        window.removeEventListener('cart-change', fetchCartCount);
    }
  }, []);

  const navLinks = [
    { name: 'Jewelry', href: '/products?category=Jewelry' },
    { name: 'Couture', href: '/products?category=Couture' },
    { name: 'Collections', href: '/collections' },
    { name: 'Legacy', href: '/about' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glassmorphism py-3 shadow-2xl' : 'bg-transparent py-5'}`}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex justify-between items-center">
        
        {/* Left Side: Mobile Menu Button */}
        <div className="flex items-center space-x-4 md:hidden">
          <button onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-6 h-6 text-gold-500" />
          </button>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-10 uppercase tracking-[0.2em] text-[10px] font-black">
          {navLinks.slice(0, 2).map((link) => (
            <Link key={link.name} href={link.href} className="text-white-100 hover:text-gold-500 transition-colors">
              {link.name}
            </Link>
          ))}
        </div>

        {/* Center: Brand Logo */}
        <div className="flex-1 flex justify-center md:flex-initial">
          <Link href="/" className="flex flex-col items-center group">
            <span className="text-2xl md:text-3xl font-serif tracking-[0.4em] gold-text font-black group-hover:scale-105 transition-transform duration-700">AUREVIA LUXE</span>
            <div className="h-[1px] w-0 group-hover:w-full bg-gold-500/40 transition-all duration-700"></div>
          </Link>
        </div>

        {/* Right Side: Desktop Nav Links + Icons */}
        <div className="hidden md:flex items-center space-x-10 uppercase tracking-[0.2em] text-[10px] font-black mr-10">
          {navLinks.slice(2).map((link) => (
            <Link key={link.name} href={link.href} className="text-white-100/60 hover:text-gold-500 transition-colors">
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-8">
          {/* Internal Access Portals */}
          {user?.role === 'admin' && (
             <a href="http://localhost:5001/admin/dashboard" target="_blank" className="hidden lg:flex items-center space-x-2 text-gold-500/40 hover:text-gold-500 transition-all group">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-[8px] uppercase font-black tracking-widest hidden xl:block">Admin Console</span>
             </a>
          )}
          {user?.role === 'seller' && (
             <a href="http://localhost:5002/seller/dashboard" target="_blank" className="hidden lg:flex items-center space-x-2 text-amber-500/40 hover:text-amber-500 transition-all group">
                <Briefcase className="w-4 h-4" />
                <span className="text-[8px] uppercase font-black tracking-widest hidden xl:block">Brand Registry</span>
             </a>
          )}

          <button onClick={() => setSearchOpen(!searchOpen)} className="text-white-100/40 hover:text-gold-500 transition-colors">
            <Search className="w-5 h-5" />
          </button>
          
          <Link href="/cart" className="text-white-100/40 hover:text-gold-500 relative transition-colors">
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-gold-500 text-black text-[8px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-black-900">{cartCount}</span>
            )}
          </Link>

          <div className="flex items-center">
            <Link href="/profile" className="text-white-100/40 hover:text-gold-500 flex items-center space-x-3 group">
              <div className="hidden lg:flex flex-col items-end -space-y-1">
                <span className="text-[7px] tracking-[0.4em] font-black text-white-100/20 uppercase"> {user ? 'Elite Member' : 'Private'} </span>
                <span className="text-[10px] tracking-[0.2em] font-black uppercase truncate max-w-[80px] text-white-100 group-hover:text-gold-500"> {user ? user.name.split(' ')[0] : 'LOGIN'} </span>
              </div>
              <div className="h-10 w-10 rounded-full border border-gold-500/10 flex items-center justify-center group-hover:border-gold-500/40 transition-all bg-white-100/5">
                 <User className="w-4 h-4" />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-0 bg-black-900 z-[60] flex flex-col p-12"
          >
            <div className="flex justify-between items-center mb-20">
              <span className="text-xs font-black gold-text tracking-[0.5em] uppercase">Private Curation</span>
              <button onClick={() => setMobileMenuOpen(false)} className="h-12 w-12 rounded-full bg-white-100/5 flex items-center justify-center">
                <X className="w-6 h-6 text-gold-500" />
              </button>
            </div>
            <div className="flex flex-col space-y-10 uppercase tracking-[0.4em] font-serif text-3xl italic">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="hover:text-gold-500 transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>
            
            <div className="mt-auto pt-10 border-t border-gold-500/10">
                {user?.role === 'admin' && (
                    <a href="http://localhost:5001/admin/dashboard" className="flex items-center gap-4 text-gold-500/60 uppercase tracking-widest text-xs mb-8">
                        <ShieldCheck size={20} /> Imperial Oversight
                    </a>
                )}
                <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-6 text-gold-500 group">
                    <div className="h-20 w-20 rounded-full border border-gold-500/20 flex items-center justify-center bg-white-100/5">
                        <User className="w-8 h-8" />
                    </div>
                    <div className="flex flex-col -space-y-1">
                        <span className="text-[10px] tracking-[0.4em] font-black text-white-100/20 uppercase">{user ? 'Greetings,' : 'Join the'}</span>
                        <span className="text-2xl tracking-widest font-serif italic text-white-100">{user ? user.name.split(' ')[0] : 'PATRONAGE'}</span>
                    </div>
                </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div 
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            className="absolute top-0 left-0 w-full h-screen bg-black-900/90 flex items-center justify-center p-8 z-[100]"
          >
            <div className="max-w-4xl w-full relative">
              <input 
                type="text" 
                placeholder="search for your next treasure..." 
                className="w-full bg-transparent border-b border-gold-500/20 text-4xl md:text-6xl font-serif italic py-8 focus:border-gold-500 outline-none text-white-100 transition-all placeholder:text-white-100/10"
                autoFocus
              />
              <button 
                onClick={() => setSearchOpen(false)}
                className="absolute -top-20 right-0 h-14 w-14 rounded-full border border-gold-500/20 flex items-center justify-center text-gold-500 hover:bg-gold-500 hover:text-black transition-all"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="mt-8 flex flex-wrap gap-4 text-[10px] uppercase tracking-widest font-black text-white-100/40">
                  <span>Trending:</span>
                  <Link href="/products?category=Apparel" className="hover:text-gold-500">Fine Silk</Link>
                  <Link href="/products?category=Jewelry" className="hover:text-gold-500">Velvet Rings</Link>
                  <Link href="/products?category=Watches" className="hover:text-gold-500">Heirlooms</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
