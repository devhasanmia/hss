import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Search, 
  Plus, 
  Phone, 
  Calendar, 
  ShieldCheck, 
  DollarSign,
  X,
  Edit2,
  Trash2,
  CheckCircle,
  MoreVertical
} from 'lucide-react';
import { staff } from '../data/dummyData';
import { cn } from '../utils/cn';

export default function Staff() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredStaff = staff.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Users className="text-orange-600" size={24} /> স্টাফ ব্যবস্থাপনা
          </h1>
          <p className="text-slate-500 text-sm mt-1">দোকানের কর্মচারীদের তথ্য ও হাজিরা ট্র্যাক করুন।</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-orange-600 text-white rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-orange-700 transition-all shadow-sm shadow-orange-600/20 w-fit"
        >
          <Plus size={16} /> নতুন স্টাফ যোগ করুন
        </button>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStaff.map((s, i) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={s.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
          >
            {/* Background Decoration */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-orange-500/5 rounded-full blur-2xl group-hover:bg-orange-500/10 transition-colors"></div>

            <div className="flex items-start justify-between relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-2xl flex items-center justify-center text-xl font-black shadow-inner">
                  {s.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-black text-slate-800 dark:text-slate-100">{s.name}</h3>
                  <p className="text-xs text-orange-600 font-bold">{s.role}</p>
                </div>
              </div>
              <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
                <MoreVertical size={18} />
              </button>
            </div>

            <div className="mt-6 space-y-4 relative z-10">
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                  <Phone size={14} className="text-slate-400" />
                </div>
                <span className="font-bold">{s.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                  <DollarSign size={14} className="text-slate-400" />
                </div>
                <span className="font-bold">মাসিক বেতন: <span className="text-slate-800 dark:text-slate-200">৳ {s.salary}</span></span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                  <Calendar size={14} className="text-slate-400" />
                </div>
                <span>যোগদান: {s.joinDate}</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex gap-2 relative z-10">
              <button className="flex-1 py-2 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-wider hover:bg-slate-100 transition-colors">
                হাজিরা
              </button>
              <button className="flex-1 py-2 bg-orange-50 dark:bg-orange-900/10 text-orange-600 rounded-xl text-[10px] font-black uppercase tracking-wider hover:bg-orange-600 hover:text-white transition-colors">
                বেতন প্রদান
              </button>
            </div>
          </motion.div>
        ))}

        {/* Add Staff Card */}
        <button 
          onClick={() => setShowAddModal(true)}
          className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex flex-col items-center justify-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all text-slate-400 hover:text-orange-600 hover:border-orange-600/50"
        >
          <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
            <Plus size={24} />
          </div>
          <span className="font-bold text-sm">নতুন স্টাফ যুক্ত করুন</span>
        </button>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden"
            >
              <button 
                onClick={() => setShowAddModal(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">নতুন স্টাফ তথ্য</h2>
                  <p className="text-slate-500 text-sm mt-1">কর্মচারীর ব্যক্তিগত তথ্যগুলো সঠিকভাবে প্রদান করুন।</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">নাম</label>
                    <input type="text" className="input-style" placeholder="স্টাফের নাম" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">পদবী (Role)</label>
                    <input type="text" className="input-style" placeholder="যেমন: কম্পিউটার অপারেটর" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">মোবাইল</label>
                      <input type="text" className="input-style" placeholder="০১৭১১-০০০০০০" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">বেতন (Salary)</label>
                      <input type="number" className="input-style" placeholder="0" />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button onClick={() => setShowAddModal(false)} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-sm">বাতিল</button>
                  <button className="flex-1 py-3 bg-orange-600 text-white font-bold rounded-xl shadow-lg shadow-orange-600/30 hover:bg-orange-700 transition-all text-sm">সংরক্ষণ করুন</button>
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
          border-color: rgba(234, 88, 12, 0.5);
          box-shadow: 0 0 0 1px rgba(234, 88, 12, 0.2);
        }
      `}</style>
    </div>
  );
}
