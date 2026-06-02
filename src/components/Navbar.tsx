import React from 'react';
import { Search, Bell, Moon, Sun, SearchIcon, Globe, Maximize } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { useAppSelector } from '../store/hooks';

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const user = useAppSelector((state) => state.auth.user);

  const userInitial = user?.name ? user.name.charAt(0) : 'আ';
  const roleName = user?.role === 'ADMIN' ? 'অ্যাডমিন' : 
                   user?.role === 'SALES_ASSISTANT' ? 'বিক্রয় সহকারী' : 
                   user?.role === 'OPERATOR' ? 'অপারেটর' : user?.role || 'স্টাফ';

  return (
    <header className="h-16 sticky top-0 z-40 flex items-center justify-between px-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full group">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="খুঁজুন..." 
            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-lg py-2 pl-12 pr-4 focus:ring-1 focus:ring-teal-600/50 transition-all outline-none text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-500 hover:text-teal-600 transition-all active:scale-95">
          <Globe size={20} />
        </button>

        <button 
          onClick={toggleTheme}
          className="p-2 text-slate-500 hover:text-teal-600 transition-all active:scale-95"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <div className="relative">
          <button className="p-2 text-slate-500 hover:text-teal-600 transition-all active:scale-95">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
          </button>
        </div>

        <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 mx-2"></div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{user?.name || 'স্টাফ'}</p>
            <p className="text-[10px] text-slate-400">{roleName}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 dark:text-teal-400 font-bold border border-teal-200 dark:border-teal-800 cursor-pointer">
            {userInitial}
          </div>
        </div>
      </div>
    </header>
  );
};

