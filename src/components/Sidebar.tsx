import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Wrench,
  History as HistoryIcon,
  Users,
  CreditCard,
  Receipt,
  Wallet,
  Smartphone,
  BarChart3,
  MessageSquare,
  Bell,
  Settings,
  ChevronLeft,
  ChevronRight,
  Store,
  Briefcase,
  ShoppingBag,
  Contact,
  ClipboardList,
  LogOut
} from 'lucide-react';
import { cn } from '../utils/cn';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { logout } from '../store/authSlice';

const menuItems = [
  { icon: LayoutDashboard, label: 'ড্যাশবোর্ড', path: '/' },
  { icon: ShoppingCart, label: 'বিক্রয় / POS', path: '/pos' },
  { icon: Package, label: 'পণ্য ব্যবস্থাপনা', path: '/products' },
  { icon: ShoppingBag, label: 'ক্রয় ব্যবস্থাপনা', path: '/purchases' },
  { icon: Briefcase, label: 'সাপ্লায়ার', path: '/suppliers' },
  { icon: Wrench, label: 'সার্ভিস প্রাইজ লিস্ট', path: '/services' },
  { icon: MessageSquare, label: 'এসএমএস মার্কেটিং', path: '/sms-marketing' },
  { icon: Smartphone, label: 'মোবাইল ব্যাংকিং', path: '/mobile-banking' },
  { icon: CreditCard, label: 'বাকি ব্যবস্থাপনা', path: '/due' },
  { icon: Users, label: 'কাস্টমার', path: '/customers' },
  { icon: Contact, label: 'স্টাফ ব্যবস্থাপনা', path: '/staff' },
  { icon: Wallet, label: 'হিসাব / ক্যাশবুক', path: '/cash' },
  { icon: Receipt, label: 'খরচ ব্যবস্থাপনা', path: '/expenses' },
  { icon: ClipboardList, label: 'ডেইলি ক্লোজিং', path: '/daily-closing' },
  { icon: BarChart3, label: 'রিপোর্ট', path: '/reports' },
  { icon: Settings, label: 'সেটিংস', path: '/settings' },
  { icon: CreditCard, label: 'সাবস্ক্রিপশন', path: '/subscription' },
];

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export const Sidebar = ({ isCollapsed, setIsCollapsed }: SidebarProps) => {
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const userInitial = user?.name ? user.name.charAt(0) : 'আ';
  const roleName = user?.role === 'ADMIN' ? 'অ্যাডমিন' : 
                   user?.role === 'SALES_ASSISTANT' ? 'বিক্রয় সহকারী' : 
                   user?.role === 'OPERATOR' ? 'অপারেটর' : user?.role || 'স্টাফ';

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      className={cn(
        "fixed left-0 top-0 h-screen z-50 flex flex-col transition-all duration-300 bg-slate-950 text-slate-300",
        isCollapsed ? "items-center" : ""
      )}
    >
      <div className={cn("p-6 flex items-center justify-between w-full border-b border-slate-800/50", isCollapsed ? "justify-center" : "")}>
        {!isCollapsed ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 overflow-hidden"
          >
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white shadow-lg shrink-0">
              <HistoryIcon size={24} />
            </div>
            <div className="whitespace-nowrap">
              <h1 className="font-bold text-lg leading-tight text-white">হাফসা স্মার্ট সলিউশন</h1>
              <p className="text-xs text-slate-400">চন্দ্রপুর, গুরুদাসপুর, নাটোর</p>
            </div>
          </motion.div>
        ) : (
          <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white shadow-lg">
            <Store size={24} />
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={cn(
            "absolute -right-3 top-10 w-6 h-6 bg-teal-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-[60]"
          )}
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      <nav className="flex-1 px-4 overflow-y-auto space-y-1 py-6 custom-sidebar-scroll w-full">
        {menuItems.map((item) => (
          <NavLink
            key={item.label + item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group relative",
              isActive
                ? "bg-teal-600/20 text-teal-400 border-l-4 border-teal-500 rounded-l-none"
                : "hover:bg-slate-900 hover:text-white",
              isCollapsed && "justify-center px-0 rounded-l-xl border-l-0"
            )}
          >
            <item.icon size={20} className="shrink-0" />
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-medium whitespace-nowrap"
              >
                {item.label}
              </motion.span>
            )}
            {isCollapsed && (
              <div className="absolute left-full ml-4 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-xl border border-white/10">
                {item.label}
              </div>
            )}
          </NavLink>
        ))}
      </nav>

      <div className={cn("p-6 mt-auto border-t border-slate-800/50 w-full bg-slate-900/50", isCollapsed ? "px-4 flex flex-col items-center gap-4" : "px-6")}>
        <div className="flex items-center justify-between w-full overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white shrink-0">
              {userInitial}
            </div>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="overflow-hidden whitespace-nowrap"
              >
                <p className="font-semibold text-sm text-white truncate">{user?.name || 'স্টাফ'}</p>
                <p className="text-xs text-slate-400 truncate">{roleName}</p>
              </motion.div>
            )}
          </div>
          {!isCollapsed && (
            <button 
              onClick={handleLogout}
              className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-rose-500 rounded-lg transition-colors cursor-pointer"
              title="লগআউট"
            >
              <LogOut size={16} />
            </button>
          )}
        </div>
        {isCollapsed && (
          <button 
            onClick={handleLogout}
            className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-rose-500 rounded-lg transition-colors cursor-pointer"
            title="লগআউট"
          >
            <LogOut size={16} />
          </button>
        )}
      </div>
    </motion.aside>
  );
};


const styles = `
  .custom-sidebar-scroll::-webkit-scrollbar {
    width: 6px;
  }
  .custom-sidebar-scroll::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.02);
    border-radius: 10px;
  }
  .custom-sidebar-scroll::-webkit-scrollbar-thumb {
    background: rgba(20, 184, 166, 0.15);
    border-radius: 10px;
    border: 1px solid transparent;
    background-clip: padding-box;
    transition: all 0.2s ease-in-out;
    cursor: grab;
  }
  .custom-sidebar-scroll:hover::-webkit-scrollbar-thumb {
    background: rgba(20, 184, 166, 0.4);
    cursor: grab;
  }
  .custom-sidebar-scroll::-webkit-scrollbar-thumb:hover {
    background: rgba(20, 184, 166, 0.7) !important;
    width: 8px;
    cursor: grab;
  }
  .custom-sidebar-scroll::-webkit-scrollbar-thumb:active {
    background: rgba(20, 184, 166, 0.9) !important;
    cursor: grabbing;
  }
`;

if (typeof document !== 'undefined') {
  const styleTag = document.createElement('style');
  styleTag.textContent = styles;
  document.head.appendChild(styleTag);
}

