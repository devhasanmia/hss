import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Download,
  Printer,
  TrendingUp,
  ShoppingCart,
  Receipt,
  Smartphone,
  Calendar,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  PieChart as PieChartIcon,
  Package
} from 'lucide-react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { cn } from '../utils/cn';
import {
  useGetDashboardStatsQuery,
  useGetChartDataQuery,
  useGetPaymentMethodDistributionQuery
} from '../store/apiSlice';

const colorDistribution: { [key: string]: string } = {
  'CASH': '#0d9488',
  'BKASH': '#db2777',
  'NAGAD': '#ea580c',
  'ROCKET': '#9333ea',
  'BANK': '#2563eb',
  'DUE': '#f43f5e'
};

const paymentMethodBengali: { [key: string]: string } = {
  'CASH': 'ক্যাশ',
  'BKASH': 'বিকাশ',
  'NAGAD': 'নগদ',
  'ROCKET': 'রকেট',
  'BANK': 'ব্যাংক',
  'DUE': 'বাকি'
};

export default function Reports() {
  const [activeTab, setActiveTab] = useState('sales');
  const [groupBy, setGroupBy] = useState<'day' | 'week' | 'month'>('day');

  // RTK Queries
  const { data: stats } = useGetDashboardStatsQuery();
  const { data: chartDataRaw = [], isLoading: chartLoading } = useGetChartDataQuery({ groupBy });
  const { data: paymentDistribution = [] } = useGetPaymentMethodDistributionQuery();

  // Process payment distribution data for Pie Chart
  const categoryData = paymentDistribution.map(item => ({
    name: paymentMethodBengali[item.paymentMethod] || item.paymentMethod,
    value: Math.round(item.percentage),
    color: colorDistribution[item.paymentMethod] || '#64748b',
    totalAmount: item.totalAmount
  }));

  // Process Area chart data
  const chartData = chartDataRaw.map(item => ({
    name: item.date,
    sales: item.sales,
    profit: Math.max(0, item.sales - item.expenses)
  }));

  const reportStats = [
    { 
      label: "আজকের বিক্রয় (Revenue)", 
      value: stats ? `৳ ${stats.todaySales.toLocaleString('bn-BD')}` : "৳ ০", 
      change: stats ? `${stats.salesTrendPercentage >= 0 ? '+' : ''}${stats.salesTrendPercentage}%` : "0%", 
      up: stats ? stats.salesTrendPercentage >= 0 : true, 
      icon: ShoppingCart, 
      color: "teal" 
    },
    { 
      label: "আজকের খরচ (Expense)", 
      value: stats ? `৳ ${stats.todayExpenses.toLocaleString('bn-BD')}` : "৳ ০", 
      change: "Steady", 
      up: false, 
      icon: Receipt, 
      color: "rose" 
    },
    { 
      label: "আজকের লাভ (Profit)", 
      value: stats ? `৳ ${stats.todayProfit.toLocaleString('bn-BD')}` : "৳ ০", 
      change: "Steady", 
      up: true, 
      icon: TrendingUp, 
      color: "emerald" 
    },
    { 
      label: "বাকি পরিমাণ (Dues Alert)", 
      value: stats ? `${stats.lowStockCount} আইটেম` : "০ আইটেম", 
      change: "কম স্টক", 
      up: false, 
      icon: Package, 
      color: "blue" 
    },
  ];

  return (
    <div className="space-y-8 pb-12 font-sans">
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
            <select 
              value={groupBy}
              onChange={(e) => setGroupBy(e.target.value as any)}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-bold text-teal-600 outline-none border-none cursor-pointer"
            >
              <option value="day">দৈনিক (Daily)</option>
              <option value="week">সাপ্তাহিক (Weekly)</option>
              <option value="month">মাসিক (Monthly)</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-500 hover:text-teal-600 hover:border-teal-500 transition-all shadow-sm cursor-pointer">
              <Printer size={20} />
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-2xl font-black text-sm shadow-xl shadow-teal-600/20 hover:bg-teal-700 transition-all cursor-pointer">
              <Download size={18} /> রিপোর্ট ডাউনলোড
            </button>
          </div>
        </div>
      </div>

      {/* Main Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reportStats.map((stat, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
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
              <h3 className="text-xl font-black text-slate-900 dark:text-white">আয় ও লাভের বিশ্লেষণ</h3>
              <p className="text-xs text-slate-400 font-medium mt-1">ব্যবসায়িক পারফরম্যান্স ট্র্যাকিং</p>
            </div>
            <div className="flex p-1 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
              <button onClick={() => setActiveTab('sales')} className={cn("px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer", activeTab === 'sales' ? "bg-white dark:bg-slate-800 text-teal-600 shadow-sm" : "text-slate-400")}>আয়</button>
              <button onClick={() => setActiveTab('profit')} className={cn("px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer", activeTab === 'profit' ? "bg-white dark:bg-slate-800 text-teal-600 shadow-sm" : "text-slate-400")}>লাভ</button>
            </div>
          </div>
          <div className="h-[350px] w-full">
            {chartLoading ? (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">গ্রাফ লোড হচ্ছে...</div>
            ) : chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-slate-800" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 700 }} />
                  <Tooltip contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }} />
                  <Area type="monotone" dataKey={activeTab === 'sales' ? 'sales' : 'profit'} stroke="#0d9488" strokeWidth={5} fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">কোনো আর্থিক ডাটা পাওয়া যায়নি।</div>
            )}
          </div>
        </div>

        {/* Payment Method Distribution */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 flex items-center gap-2">
            <PieChartIcon size={20} className="text-indigo-600" /> আয়ের মাধ্যম (পেমেন্ট পদ্ধতি)
          </h3>
          <p className="text-xs text-slate-400 font-medium mb-8">কোন মাধ্যমে কত লেনদেন সম্পন্ন হয়েছে</p>

          <div className="h-[240px] w-full">
            {categoryData.length > 0 ? (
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
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">কোনো পেমেন্ট রেকর্ড নেই।</div>
            )}
          </div>

          <div className="mt-8 space-y-3 max-h-[180px] overflow-y-auto pr-1">
            {categoryData.map((item) => (
              <div key={item.name} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{item.name}</span>
                </div>
                <span className="text-xs font-black text-slate-900 dark:text-white">{item.value}% (৳{item.totalAmount.toLocaleString()})</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
