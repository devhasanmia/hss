import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Users,
  Package,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Calendar,
  Zap,
  Plus,
  Receipt,
  Smartphone,
  Wrench,
  MoreVertical,
  ChevronRight,
  Bell,
  Wallet
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { cn } from '../utils/cn';

const data = [
  { name: 'Sat', sales: 4000, profit: 2400 },
  { name: 'Sun', sales: 3000, profit: 1398 },
  { name: 'Mon', sales: 2000, profit: 9800 },
  { name: 'Tue', sales: 2780, profit: 3908 },
  { name: 'Wed', sales: 1890, profit: 4800 },
  { name: 'Thu', sales: 2390, profit: 3800 },
  { name: 'Fri', sales: 3490, profit: 4300 },
];

const quickActions = [
  { icon: ShoppingCart, label: "নতুন বিক্রয়", path: "/pos", color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-900/20" },
  { icon: Plus, label: "পণ্য যোগ", path: "/products", color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-900/20" },
  { icon: Smartphone, label: "রিচার্জ / ব্যাংকিং", path: "/mobile-banking", color: "text-purple-600", bg: "bg-purple-50 dark:bg-purple-900/20" },
  { icon: Receipt, label: "খরচ লিখুন", path: "/expenses", color: "text-rose-600", bg: "bg-rose-50 dark:bg-rose-900/20" },
];

export default function Dashboard() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const kpis = [
    { label: "আজকের মোট বিক্রয়", value: "৳ ১৫,৪০০", change: "+১২%", trend: "up", icon: ShoppingCart, color: "blue" },
    { label: "আজকের খরচ", value: "৳ ২,১০০", change: "-৫%", trend: "down", icon: Receipt, color: "rose" },
    { label: "আজকের নীট লাভ", value: "৳ ৫,২০০", change: "+৮%", trend: "up", icon: TrendingUp, color: "emerald" },
    { label: "ক্যাশ ইন হ্যান্ড", value: "৳ ৪৪,৮০০", change: "Steady", trend: "neutral", icon: Wallet, color: "amber" },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Premium Hero Header */}
      <div className="relative overflow-hidden bg-slate-900 rounded-[2rem] p-8 md:p-12 text-white shadow-2xl shadow-slate-900/20">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-teal-500/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-60 h-60 bg-blue-500/20 rounded-full blur-[80px]"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="px-3 py-1 bg-teal-500/20 border border-teal-500/30 rounded-full text-[10px] font-black uppercase tracking-widest text-teal-400">
                Live System
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                <Calendar size={14} /> {time.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-black tracking-tight"
            >
              স্বাগতম, <span className="text-teal-400">হাফসা এডমিন</span>
            </motion.h1>
            <p className="text-slate-400 text-sm md:text-base max-w-md">আপনার দোকানের আজকের সব কার্যক্রম একনজরে এখান থেকে নিয়ন্ত্রণ করুন।</p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl flex items-center gap-6"
          >
            <div className="text-center">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">সময়</p>
              <p className="text-2xl font-black font-mono tracking-wider">{time.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit' })}</p>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div className="text-center">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">অ্যাক্টিভ স্টাফ</p>
              <p className="text-2xl font-black">০৩ <span className="text-xs text-slate-500">জন</span></p>
            </div>
          </motion.div>
        </div>

        {/* Quick Floating Actions */}
        <div className="mt-12 flex flex-wrap gap-3">
          {quickActions.map((action, i) => (
            <motion.button
              key={action.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + (i * 0.1) }}
              className="flex items-center gap-3 px-6 py-3 bg-white text-slate-900 rounded-2xl font-bold text-sm hover:bg-teal-400 hover:text-white transition-all shadow-xl shadow-black/20"
            >
              <action.icon size={18} />
              {action.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + (i * 0.1) }}
            key={kpi.label}
            className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-4 rounded-2xl",
                kpi.color === 'blue' ? "bg-blue-50 text-blue-600" :
                  kpi.color === 'rose' ? "bg-rose-50 text-rose-600" :
                    kpi.color === 'emerald' ? "bg-emerald-50 text-emerald-600" :
                      "bg-amber-50 text-amber-600"
              )}>
                <kpi.icon size={24} />
              </div>
              <div className={cn(
                "flex items-center gap-1 text-[10px] font-black px-2 py-1 rounded-full",
                kpi.trend === 'up' ? "bg-emerald-100 text-emerald-600" :
                  kpi.trend === 'down' ? "bg-rose-100 text-rose-600" :
                    "bg-slate-100 text-slate-500"
              )}>
                {kpi.trend === 'up' ? <ArrowUpRight size={10} /> : kpi.trend === 'down' ? <ArrowDownRight size={10} /> : <Zap size={10} />}
                {kpi.change}
              </div>
            </div>
            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{kpi.label}</h3>
            <p className="text-3xl font-black text-slate-800 dark:text-slate-100">{kpi.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Analytics Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">বিক্রয় বিশ্লেষণ</h3>
              <p className="text-xs text-slate-400 mt-1">গত ৭ দিনের বিক্রয় ও লাভের গ্রাফ</p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors"><MoreVertical size={20} /></button>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="sales" stroke="#2dd4bf" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
                <Area type="monotone" dataKey="profit" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorProfit)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Feed / Notifications */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <h3 className="text-xl font-black text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
            <Bell size={20} className="text-teal-500" /> রিসেন্ট অ্যাক্টিভিটি
          </h3>
          <div className="space-y-6">
            {[
              { type: 'sale', title: 'নতুন বিক্রয় সম্পন্ন', amount: '+ ৳ ৮০০', time: '২ মিনিট আগে', icon: ShoppingCart, bg: 'bg-teal-50', color: 'text-teal-600' },
              { type: 'expense', title: 'বিদ্যুৎ বিল প্রদান', amount: '- ৳ ১,৫০০', time: '১৫ মিনিট আগে', icon: Receipt, bg: 'bg-rose-50', color: 'text-rose-600' },
              { type: 'banking', title: 'বিকাশ ক্যাশ-ইন', amount: '+ ৳ ৫,০০০', time: '১ ঘণ্টা আগে', icon: Smartphone, bg: 'bg-blue-50', color: 'text-blue-600' },
              { type: 'stock', title: 'পণ্য স্টক আউট!', amount: '১০ টি পণ্য', time: '৩ ঘণ্টা আগে', icon: Package, bg: 'bg-amber-50', color: 'text-amber-600' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 group cursor-pointer">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110", item.bg, item.color)}>
                  <item.icon size={20} />
                </div>
                <div className="flex-1 min-w-0 border-b border-slate-50 dark:border-slate-800 pb-4">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">{item.title}</h4>
                    <span className={cn("text-xs font-black shrink-0", item.color)}>{item.amount}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-4 bg-slate-50 dark:bg-slate-800 text-slate-500 rounded-2xl text-xs font-bold hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
            সব দেখুন <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=JetBrains+Mono:wght@700&display=swap');
        
        .dashboard-container {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
    </div>
  );
}
