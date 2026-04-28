"use client";
import { Search, Bell, User, Menu, Moon, Sun } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed right-0 top-0 z-30 flex h-28 w-[calc(100%-18rem)] items-center justify-between border-b border-slate-50 dark:border-slate-800/20 bg-white/80 dark:bg-black/60 px-12 backdrop-blur-3xl transition-all">
      <div className="flex w-[32rem] items-center gap-4 rounded-3xl bg-slate-50 dark:bg-slate-900 px-6 py-4 border border-slate-100 dark:border-slate-800 group focus-within:ring-4 focus-within:ring-amber-500/5 focus-within:border-amber-500/20 transition-all">
        <Search className="h-4 w-4 text-slate-400 group-focus-within:text-amber-500 transition-colors" />
        <input 
          type="text" 
          placeholder="Intelligence Query: Search Assets, Orders, Partners..." 
          className="w-full bg-transparent text-[10px] font-black uppercase tracking-widest text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-600"
        />
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4 border-r border-slate-100 dark:border-slate-800 pr-8">
          <button className="relative rounded-2xl p-4 text-slate-400 transition-all hover:bg-slate-50 hover:text-slate-900 dark:hover:bg-slate-900 dark:hover:text-white">
            <Bell className="h-5 w-5" />
            <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-amber-500 shadow-lg shadow-amber-500/40"></span>
          </button>

          <button className="rounded-2xl p-4 text-slate-400 transition-all hover:bg-slate-50 hover:text-slate-900 dark:hover:bg-slate-900 dark:hover:text-white">
            <Moon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center gap-5 group cursor-pointer">
          <div className="text-right">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white leading-none">Global Admin</p>
            <p className="text-[9px] font-black uppercase tracking-[0.25em] text-amber-500 mt-2 opacity-60">Level 4 Access</p>
          </div>
          <div className="h-14 w-14 rounded-3xl bg-slate-900 dark:bg-slate-800 flex items-center justify-center border border-white/10 shadow-2xl transition-transform group-hover:scale-110">
            <User className="h-7 w-7 text-white" />
          </div>
        </div>
      </div>
    </nav>
  );
}

