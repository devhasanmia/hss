import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PackageSearch, 
  Search, 
  Plus, 
  Calendar, 
  User, 
  Tag, 
  AlertCircle,
  X,
  Printer,
  ChevronRight,
  ShoppingCart
} from 'lucide-react';
import { suppliers } from '../data/dummyData';
import { cn } from '../utils/cn';

export default function Purchases() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <ShoppingCart className="text-indigo-600" size={24} /> ক্রয় ব্যবস্থাপনা
          </h1>
          <p className="text-slate-500 text-sm mt-1">দোকানের জন্য নতুন মালামাল বা স্টক ক্রয় করার রেকর্ড।</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-sm shadow-indigo-600/20 w-fit"
        >
          <Plus size={16} /> নতুন ক্রয় যোগ করুন
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">আজকের ক্রয়</p>
          <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">৳ ৪,৫০০</h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">এই সপ্তাহের ক্রয়</p>
          <h3 className="text-xl font-black text-indigo-600">৳ ২৪,৮০০</h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">এই মাসের ক্রয়</p>
          <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">৳ ৮২,২০০</h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">মোট আইটেম ক্রয়</p>
          <h3 className="text-xl font-black text-emerald-600">১৫৬ টি</h3>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="font-bold text-sm">ক্রয় ইতিহাস</h3>
          <div className="relative group max-w-xs w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={16} />
            <input 
              type="text" 
              placeholder="ইনভয়েস বা সাপ্লায়ার খুঁজুন..." 
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-1.5 pl-9 pr-4 text-xs outline-none focus:ring-1 focus:ring-indigo-600/30"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">তারিখ ও ইনভয়েস</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">সাপ্লায়ার</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">আইটেম</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">মোট টাকা</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">অবস্থা</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {[
                { id: 'P-1001', date: '১৪ মে, ২০২৪', supplier: 'ABC পেপার হাউস', items: 5, total: 4500, status: 'Paid' },
                { id: 'P-1002', date: '১২ মে, ২০২৪', supplier: 'সাতরঙ ইঙ্ক সেন্টার', items: 2, total: 1200, status: 'Due' },
                { id: 'P-1003', date: '১০ মে, ২০২৪', supplier: 'স্মার্ট স্টেশনারি', items: 12, total: 8500, status: 'Paid' },
              ].map((p, i) => (
                <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-100">
                    {p.date} <br/> <span className="text-[10px] text-slate-400 font-normal">{p.id}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{p.supplier}</td>
                  <td className="px-6 py-4 text-center">{p.items} টি</td>
                  <td className="px-6 py-4 text-right font-black">৳ {p.total}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[10px] font-bold",
                      p.status === 'Paid' ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20" : "bg-rose-100 text-rose-600 dark:bg-rose-900/20"
                    )}>
                      {p.status === 'Paid' ? 'পরিশোধিত' : 'বাকি'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Purchase Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-lg w-full shadow-2xl relative overflow-hidden"
            >
              <button 
                onClick={() => setShowAddModal(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">নতুন ক্রয় এন্ট্রি</h2>
                  <p className="text-slate-500 text-sm mt-1">মালামাল ক্রয়ের তথ্যগুলো ইনপুট দিন।</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">সাপ্লায়ার নির্বাচন করুন</label>
                    <select className="input-style">
                      <option>সাপ্লায়ার বাছাই করুন</option>
                      {suppliers.map(s => <option key={s.id}>{s.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">তারিখ</label>
                    <input type="date" className="input-style" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">পণ্যের নাম / বিবরণ</label>
                    <input type="text" className="input-style" placeholder="যেমন: A4 পেপার" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">পরিমাণ (Quantity)</label>
                    <input type="number" className="input-style" placeholder="0" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">ইউনিট মূল্য</label>
                    <input type="number" className="input-style" placeholder="0.00" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">মোট মূল্য</label>
                    <input type="number" className="input-style bg-slate-100 dark:bg-slate-800 font-bold" readOnly placeholder="0.00" />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button onClick={() => setShowAddModal(false)} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-sm">বাতিল</button>
                  <button className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 hover:bg-indigo-700 transition-all text-sm">ক্রয় সম্পন্ন করুন</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .input-style {
          width: 100%;
          background-color: rgba(248, 250, 252, 1);
          border: 1px solid rgba(226, 232, 240, 1);
          border-radius: 0.75rem;
          padding: 0.625rem 0.875rem;
          font-size: 0.875rem;
          outline: none;
          transition: all 0.2s;
        }
        .dark .input-style {
          background-color: rgba(30, 41, 59, 0.5);
          border-color: rgba(51, 65, 85, 1);
          color: white;
        }
        .input-style:focus {
          border-color: rgba(79, 70, 229, 0.5);
          box-shadow: 0 0 0 1px rgba(79, 70, 229, 0.2);
        }
      `}</style>
    </div>
  );
}
