import React from 'react';
import { motion } from 'framer-motion';
import {
  Receipt,
  Plus,
  Download,
  TrendingDown,
  ShoppingBag,
  Zap,
  Wifi,
  Users,
  MoreVertical
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { cn } from '../utils/cn';

const expenseCategories = [
  { name: 'দোকান ভাড়া', value: 8000, color: '#0d9488', icon: ShoppingBag },
  { name: 'বিদ্যুৎ বিল', value: 2500, color: '#f59e0b', icon: Zap },
  { name: 'ইন্টারনেট', value: 1200, color: '#3b82f6', icon: Wifi },
  { name: 'পণ্য ক্রয়', value: 45000, color: '#ef4444', icon: Receipt },
  { name: 'বেতন', value: 12000, color: '#8b5cf6', icon: Users },
];

const recentExpenses = [
  { id: 1, title: 'পেপার স্টক ক্রয়', category: 'পণ্য ক্রয়', amount: 4500, date: 'আজ, ১০:৩০ AM', method: 'ক্যাশ' },
  { id: 2, title: 'ইন্টারনেট মাসিক বিল', category: 'ইন্টারনেট', amount: 1200, date: 'গতকাল', method: 'বিকাশ' },
  { id: 3, title: 'বিদ্যুৎ বিল (এপ্রিল)', category: 'বিদ্যুৎ বিল', amount: 2450, date: '২ দিন আগে', method: 'নগদ' },
  { id: 4, title: 'দোকান ভাড়া (মে)', category: 'দোকান ভাড়া', amount: 8000, date: '৫ দিন আগে', method: 'ব্যাংক' },
];

export default function Expenses() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">খরচ ব্যবস্থাপনা</h1>
          <p className="text-slate-500 text-sm mt-1">দোকানের যাবতীয় খরচ এবং ক্যাশ ফ্লো ট্র্যাক করুন।</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-slate-50 transition-colors">
            <Download size={16} /> রিপোর্ট
          </button>
          <button className="px-4 py-2 bg-teal-600 text-white rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-teal-700 transition-all shadow-sm shadow-teal-600/20">
            <Plus size={16} /> নতুন খরচ যোগ করুন
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Breakdown Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100 mb-6">খরচ বিভাজন</h3>
          <div className="h-[200px] w-full mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseCategories}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {expenseCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {expenseCategories.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between group">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }}></div>
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{cat.name}</span>
                </div>
                <span className="text-xs font-black text-slate-800 dark:text-slate-200">৳ {cat.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Expense History */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-rose-50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-900/20 p-5 rounded-xl flex items-center justify-between shadow-sm">
              <div>
                <p className="text-[10px] font-bold text-rose-600 uppercase tracking-wider mb-1">এই মাসের খরচ</p>
                <h3 className="text-2xl font-black text-rose-700 dark:text-rose-400">৳ ৬৮,৭০০</h3>
              </div>
              <div className="w-12 h-12 bg-rose-600 rounded-xl flex items-center justify-center text-white">
                <TrendingDown size={24} />
              </div>
            </div>
            <div className="bg-teal-50 dark:bg-teal-900/10 border border-teal-100 dark:border-teal-900/20 p-5 rounded-xl flex items-center justify-between shadow-sm">
              <div>
                <p className="text-[10px] font-bold text-teal-600 uppercase tracking-wider mb-1">অবশিষ্ট বাজেট</p>
                <h3 className="text-2xl font-black text-teal-700 dark:text-teal-400">৳ ১২,৩০০</h3>
              </div>
              <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center text-white">
                <Receipt size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
              <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">সাম্প্রতিক খরচ</h3>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentExpenses.map((expense, i) => (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={expense.id}
                  className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-400">
                      <Receipt size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100">{expense.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[9px] uppercase font-bold text-slate-400">{expense.category}</span>
                        <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                        <span className="text-[9px] text-slate-400">{expense.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <div>
                      <p className="font-black text-xs text-rose-600">৳ {expense.amount}</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase">{expense.method}</p>
                    </div>
                    <button className="p-1.5 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
                      <MoreVertical size={14} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
