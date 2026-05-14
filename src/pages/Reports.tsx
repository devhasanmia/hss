import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Download,
  Printer,
  FileSpreadsheet,
  TrendingUp,
  ShoppingCart,
  Receipt,
  Smartphone,
  Calendar,
  ChevronDown,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  PieChart as PieChartIcon,
  Users,
  Target,
  Zap,
  Package
} from 'lucide-react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { cn } from '../utils/cn';

const monthlySales = [
  { name: 'Jan', sales: 180000, profit: 45000 },
  { name: 'Feb', sales: 210000, profit: 52000 },
  { name: 'Mar', sales: 250000, profit: 68000 },
  { name: 'Apr', sales: 195000, profit: 48000 },
  { name: 'May', sales: 230000, profit: 58000 },
  { name: 'Jun', sales: 280000, profit: 75000 },
];

const categoryData = [
  { name: 'Mobile Banking', value: 45, color: '#3b82f6' },
  { name: 'Photostat/Print', value: 25, color: '#0d9488' },
  { name: 'Accessories', value: 20, color: '#f59e0b' },
  { name: 'Other Services', value: 10, color: '#6366f1' },
];

export default function Reports() {
  const [activeTab, setActiveTab] = useState('sales');

  return (
    <div className="space-y-8 pb-12">
      {/* Header & Global Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <FileText className="text-teal-600" size={32} /> ব্যবসায়িক রিপোর্ট
          </h1>
          <p className="text-slate-500 text-sm mt-1 font-medium italic">হাফসা স্মার্ট সলিউশনের বিস্তারিত ব্যবসায়িক তথ্য বিশ্লেষণ</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex p-1 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl">
            <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-bold text-teal-600 shadow-sm flex items-center gap-2">
              <Calendar size={14} /> মে, ২০২৪ <ChevronDown size={12} />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-500 hover:text-teal-600 hover:border-teal-500 transition-all shadow-sm">
              <Printer size={20} />
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-teal-600/20 hover:bg-teal-700 transition-all">
              <Download size={18} /> রিপোর্ট ডাউনলোড
            </button>
          </div>
        </div>
      </div>

      {/* Main Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "মোট আয় (Revenue)", value: "৳ ২,৭৫,৮০০", change: "+১৫.৪%", up: true, icon: ShoppingCart, color: "teal" },
          { label: "মোট খরচ (Expense)", value: "৳ ৪২,৪০০", change: "-২.১%", up: false, icon: Receipt, color: "rose" },
          { label: "মোট লাভ (Profit)", value: "৳ ৮৫,২০০", change: "+১২.৮%", up: true, icon: TrendingUp, color: "emerald" },
          { label: "মোবাইল কমিশন", value: "৳ ১২,৫০০", change: "+৫.৬%", up: true, icon: Smartphone, color: "blue" },
        ].map((stat, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label}
            className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-4 rounded-2xl",
                stat.color === 'teal' ? "bg-teal-50 text-teal-600" :
                  stat.color === 'rose' ? "bg-rose-50 text-rose-600" :
                    stat.color === 'emerald' ? "bg-emerald-50 text-emerald-600" :
                      "bg-blue-50 text-blue-600"
              )}>
                <stat.icon size={24} />
              </div>
              <div className={cn("flex items-center gap-0.5 text-[10px] font-black px-2 py-1 rounded-full",
                stat.up ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
              )}>
                {stat.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                {stat.change}
              </div>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Trend Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">আয় ও ব্যয়ের গ্রাফ</h3>
              <p className="text-xs text-slate-400 font-medium mt-1">গত ৬ মাসের ব্যবসায়িক পারফরম্যান্স</p>
            </div>
            <div className="flex p-1 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
              <button onClick={() => setActiveTab('sales')} className={cn("px-4 py-2 rounded-xl text-xs font-black transition-all", activeTab === 'sales' ? "bg-white dark:bg-slate-800 text-teal-600 shadow-sm" : "text-slate-400")}>আয়</button>
              <button onClick={() => setActiveTab('profit')} className={cn("px-4 py-2 rounded-xl text-xs font-black transition-all", activeTab === 'profit' ? "bg-white dark:bg-slate-800 text-teal-600 shadow-sm" : "text-slate-400")}>লাভ</button>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySales}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }} />
                <Tooltip contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }} />
                <Area type="monotone" dataKey={activeTab === 'sales' ? 'sales' : 'profit'} stroke="#0d9488" strokeWidth={5} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 flex items-center gap-2">
            <PieChartIcon size={20} className="text-indigo-600" /> আয়ের উৎস (ক্যাটাগরি)
          </h3>
          <p className="text-xs text-slate-400 font-medium mb-8">কোন সেকশন থেকে কত লাভ হচ্ছে</p>

          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-8 space-y-3">
            {categoryData.map((item) => (
              <div key={item.name} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{item.name}</span>
                </div>
                <span className="text-xs font-black text-slate-900 dark:text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Products & Staff Performance Table Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
          <h3 className="text-xl font-black text-slate-900 dark:text-white mb-6">সেরা বিক্রিত পণ্য</h3>
          <div className="space-y-4">
            {[
              { name: 'A4 Paper Bundle', sales: 120, total: '৳ ১৮,০০০', trend: '+১২%' },
              { name: 'Printer Ink (Black)', sales: 45, total: '৳ ১২,৫০০', trend: '+৮%' },
              { name: 'Passport Size Photo', sales: 340, total: '৳ ৮,৫০০', trend: '+১৫%' },
              { name: 'Laminating Pouch', sales: 85, total: '৳ ৪,২৫০', trend: '-২%' },
            ].map((p, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-3xl border border-slate-50 dark:border-slate-800 hover:border-teal-500/30 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-teal-600 transition-colors">
                    <Package size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{p.name}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{p.sales} টি বিক্রয়</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-slate-900 dark:text-white">{p.total}</p>
                  <p className="text-[10px] font-black text-emerald-600">{p.trend}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
          <h3 className="text-xl font-black text-slate-900 dark:text-white mb-6">স্টাফ পারফরম্যান্স</h3>
          <div className="space-y-4">
            {[
              { name: 'মোঃ আমিন', role: 'অ্যাডমিন', sales: '৳ ৮৫,০০০', rating: 4.8 },
              { name: 'রাহুল হাসান', role: 'সেলস', sales: '৳ ৬২,৪০০', rating: 4.5 },
              { name: 'মিশকাত আহমেদ', role: 'সার্ভিস', sales: '৳ ৪৫,৮০০', rating: 4.9 },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-3xl border border-slate-50 dark:border-slate-800 hover:border-indigo-500/30 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-xs font-black text-slate-400 group-hover:text-indigo-600">
                    {s.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">{s.name}</h4>
                    <p className="text-[10px] text-indigo-600 font-bold uppercase">{s.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-slate-900 dark:text-white">{s.sales}</p>
                  <p className="text-[10px] font-black text-amber-500">★ {s.rating}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-6 bg-slate-900 rounded-3xl text-white">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">মাসের সেরা কর্মী</h4>
              <Zap size={14} className="text-amber-400" fill="currentColor" />
            </div>
            <p className="text-lg font-black text-teal-400">মিশকাত আহমেদ</p>
            <p className="text-[10px] text-slate-400 mt-1">সবচেয়ে বেশি কাস্টমার হ্যান্ডলিং ও পজিটিভ রিভিউ।</p>
          </div>
        </div>
      </div>
    </div>
  );
}
