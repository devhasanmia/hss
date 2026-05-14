import React from 'react';
import { motion } from 'framer-motion';
import { 
  Smartphone, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Plus, 
  Search,
  Filter,
  Download,
  MoreHorizontal
} from 'lucide-react';
import { walletStats } from '../data/dummyData';
import { cn } from '../utils/cn';

const mbTransactions = [
  { id: 'TXN001', type: 'ক্যাশ আউট', method: 'বিকাশ', amount: '৳ ৫,০০০', charge: '৳ ৯৩.৫', commission: '৳ ৭৫', number: '০১৭২৩৪৫৬৭৮', date: '২৮/০৩/২০২৬ ২০:৩০' },
  { id: 'TXN002', type: 'ক্যাশ ইন', method: 'বিকাশ', amount: '৳ ৩,০০০', charge: '৳ ০', commission: '৳ ৩০', number: '০১৮১২৩৪৫৬৭', date: '২৮/০৩/২০২৬ ২২:০০' },
  { id: 'TXN003', type: 'সেন্ড মানি', method: 'নগদ', amount: '৳ ১০,০০০', charge: '৳ ১০', commission: '৳ ৫০', number: '০১৯১২৩৪৫৬৭', date: '২৮/০৩/২০২৬ ১১:০০' },
  { id: 'TXN004', type: 'পেমেন্ট', method: 'বিকাশ', amount: '৳ ২,৫০০', charge: '৳ ০', commission: '৳ ২৫', number: '০১৬১২৩৪৫৬৭', date: '২৮/০৩/২০২৬ ২১:০০' },
  { id: 'TXN005', type: 'ক্যাশ আউট', method: 'নগদ', amount: '৳ ৮,০০০', charge: '৳ ১৪৯', commission: '৳ ১২০', number: '০১৫১২৩৪৫৬৭', date: '২৮/০৩/২০২৬ ০৬:০০' },
];

export default function MobileBanking() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">মোবাইল ব্যাংকিং</h1>
          <p className="text-slate-500 text-sm mt-1">বিকাশ, নগদ, রকেট লেনদেন ট্র্যাকিং</p>
        </div>
        <button className="px-4 py-2 bg-teal-600 text-white rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-teal-700 transition-all shadow-sm shadow-teal-600/20">
          <Plus size={18} /> নতুন লেনদেন
        </button>
      </div>

      {/* Wallet Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {walletStats.slice(1).map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={cn(
              "p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex justify-between items-center shadow-sm"
            )}
          >
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{stat.label}</p>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{stat.value}</h3>
            </div>
            <div className={cn("p-2 rounded-lg bg-slate-50 dark:bg-slate-800")}>
              <Smartphone className={cn("w-5 h-5", stat.color)} />
            </div>
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-5 rounded-xl border border-teal-100 bg-teal-50 dark:bg-teal-900/10 flex justify-between items-center shadow-sm"
        >
          <div>
            <p className="text-[10px] font-bold text-teal-600 uppercase tracking-wider mb-1">আজকের কমিশন</p>
            <h3 className="text-xl font-bold text-teal-700 dark:text-teal-400">৳ ৩১৮</h3>
          </div>
          <div className="p-2 rounded-lg bg-white/50 dark:bg-teal-900/20">
            <ArrowUpRight className="w-5 h-5 text-teal-600" />
          </div>
        </motion.div>
      </div>

      {/* Transactions Table Section */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {/* Table Filters */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {['সব', 'বিকাশ', 'নগদ', 'রকেট'].map((filter) => (
              <button
                key={filter}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                  filter === 'সব' 
                    ? "bg-teal-600 text-white" 
                    : "bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input 
                type="text" 
                placeholder="নম্বর বা ট্রানজেকশন আইডি..." 
                className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-1.5 pl-9 pr-4 text-xs outline-none focus:ring-1 focus:ring-teal-600/50 w-64"
              />
            </div>
            <button className="p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800">
              <Download size={16} />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="px-6 py-4">ধরন</th>
                <th className="px-6 py-4">পদ্ধতি</th>
                <th className="px-6 py-4">পরিমাণ</th>
                <th className="px-6 py-4">চার্জ</th>
                <th className="px-6 py-4">কমিশন</th>
                <th className="px-6 py-4">কাস্টমার নম্বর</th>
                <th className="px-6 py-4">রেফারেন্স</th>
                <th className="px-6 py-4">তারিখ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {mbTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        tx.type.includes('ইন') ? "bg-emerald-500" : "bg-rose-500"
                      )} />
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{tx.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-bold",
                      tx.method === 'বিকাশ' ? "bg-pink-50 text-pink-600" : 
                      tx.method === 'নগদ' ? "bg-orange-50 text-orange-600" : "bg-purple-50 text-purple-600"
                    )}>{tx.method}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{tx.amount}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-slate-500">{tx.charge}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-bold text-emerald-600">{tx.commission}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-slate-600 dark:text-slate-400">{tx.number}</span>
                  </td>
                  <td className="px-6 py-4 font-mono text-[10px] text-slate-400">
                    {tx.id}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] text-slate-500">{tx.date}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
