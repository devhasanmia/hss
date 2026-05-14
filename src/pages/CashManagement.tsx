import React from 'react';
import { motion } from 'framer-motion';
import { 
  Wallet, 
  Building2, 
  Smartphone, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Scale,
  Search,
  Download,
  Calendar
} from 'lucide-react';
import { walletStats } from '../data/dummyData';
import { cn } from '../utils/cn';

const cashTransactions = [
  { id: 1, date: '২৮/০৩/২০২৬', desc: 'প্রারম্ভিক ব্যালেন্স', credit: '৳ ৬৭,৮০০', debit: '-', balance: '৳ ৬৭,৮০০' },
  { id: 2, date: '২৮/০৩/২০২৬', desc: 'বিক্রয় - রহিম মিয়া', credit: '৳ ১,২৫০', debit: '-', balance: '৳ ৬৯,০৫০' },
  { id: 3, date: '২৮/০৩/২০২৬', desc: 'সেবা - করিম সাহেব', credit: '৳ ৫০০', debit: '-', balance: '৳ ৬৯,৫৫০' },
  { id: 4, date: '২৮/০৩/২০২৬', desc: 'বিদ্যুৎ বিল পরিশোধ', credit: '-', debit: '৳ ২,৫০০', balance: '৳ ৬৭,০৫০' },
  { id: 5, date: '২৮/০৩/২০২৬', desc: 'ক্রয় - ABC সাপ্লায়ার', credit: '-', debit: '৳ ৮,৫০০', balance: '৳ ৫৮,৫৫০' },
  { id: 6, date: '২৮/০৩/২০২৬', desc: 'বিক্রয় - জাহিদ হাসান', credit: '৳ ৭,৮০০', debit: '-', balance: '৳ ৬৬,৩৫০' },
];

export default function CashManagement() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">হিসাব / ক্যাশবুক</h1>
          <p className="text-slate-500 text-sm mt-1">দৈনিক আয়-ব্যয়ের সারসংক্ষেপ</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-bold flex items-center gap-2">
            <Calendar size={14} /> ২৮ মার্চ, ২০২৬
          </button>
          <button className="px-4 py-2 bg-teal-600 text-white rounded-lg text-xs font-bold hover:bg-teal-700 transition-all">
            আজকের হিসাব বন্ধ করুন
          </button>
        </div>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">হাতে নগদ</p>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">৳ ৬৭,৮০০</h3>
            <Wallet size={16} className="text-emerald-500" />
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">ব্যাংক ব্যালেন্স</p>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">৳ ৫২,০০০</h3>
            <Building2 size={16} className="text-blue-500" />
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">বিকাশ</p>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">৳ ৩৪,৫০০</h3>
            <Smartphone size={16} className="text-pink-500" />
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">নগদ</p>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">৳ ১৮,২০০</h3>
            <Smartphone size={16} className="text-orange-500" />
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">রকেট</p>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">৳ ৪,৭০০</h3>
            <Smartphone size={16} className="text-purple-500" />
          </div>
        </div>
        <div className="p-4 bg-teal-50 dark:bg-teal-900/10 border border-teal-100 dark:border-teal-900/20 rounded-xl shadow-sm">
          <p className="text-[10px] font-bold text-teal-600 uppercase tracking-wider mb-1">সর্বমোট</p>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-teal-700 dark:text-teal-400">৳ ১,৮১,২০০</h3>
            <Scale size={16} className="text-teal-600" />
          </div>
        </div>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/20 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-emerald-600 uppercase mb-1">আজকের জমা</p>
            <h2 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">৳ ৭৭,৩৫০</h2>
          </div>
          <ArrowUpCircle size={32} className="text-emerald-500 opacity-50" />
        </div>
        <div className="p-6 bg-rose-50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-900/20 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-rose-600 uppercase mb-1">আজকের খরচ</p>
            <h2 className="text-2xl font-bold text-rose-700 dark:text-rose-400">৳ ১১,০০০</h2>
          </div>
          <ArrowDownCircle size={32} className="text-rose-500 opacity-50" />
        </div>
        <div className="p-6 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/20 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-blue-600 uppercase mb-1">ক্লোজিং ব্যালেন্স</p>
            <h2 className="text-2xl font-bold text-blue-700 dark:text-blue-400">৳ ৬৬,৩৫০</h2>
          </div>
          <Scale size={32} className="text-blue-500 opacity-50" />
        </div>
      </div>

      {/* Cashbook Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-slate-800 dark:text-slate-100">ক্যাশবুক (আজ)</h3>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input 
                type="text" 
                placeholder="বিবরণ খুঁজুন..." 
                className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-1.5 pl-9 pr-4 text-xs outline-none focus:ring-1 focus:ring-teal-600/50"
              />
            </div>
            <button className="p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors">
              <Download size={16} />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
              <tr>
                <th className="px-6 py-4">তারিখ</th>
                <th className="px-6 py-4">বিবরণ</th>
                <th className="px-6 py-4">জমা</th>
                <th className="px-6 py-4">খরচ</th>
                <th className="px-6 py-4">ব্যালেন্স</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {cashTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 text-xs text-slate-500">{tx.date}</td>
                  <td className="px-6 py-4 text-xs font-medium text-slate-700 dark:text-slate-300">{tx.desc}</td>
                  <td className="px-6 py-4 text-xs font-bold text-emerald-600">{tx.credit}</td>
                  <td className="px-6 py-4 text-xs font-bold text-rose-600">{tx.debit}</td>
                  <td className="px-6 py-4 text-xs font-black text-slate-800 dark:text-slate-100">{tx.balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
