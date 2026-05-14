import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wrench, 
  Search, 
  Plus, 
  Scissors, 
  Copy, 
  Printer, 
  Scan, 
  Smartphone,
  X,
  Edit2,
  Trash2,
  DollarSign
} from 'lucide-react';
import { cn } from '../utils/cn';

const initialServices = [
  { id: 1, name: "ফটোকপি (A4)", category: "Printing", price: 2, icon: Copy },
  { id: 2, name: "কালার প্রিন্ট (A4)", category: "Printing", price: 10, icon: Printer },
  { id: 3, name: "স্ক্যানিং", category: "Digital", price: 5, icon: Scan },
  { id: 4, name: "পাসপোর্ট ছবি (৪ কপি)", category: "Photography", price: 50, icon: Scissors },
  { id: 5, name: "মোবাইল রিচার্জ", category: "Mobile", price: 0, icon: Smartphone },
];

export default function Services() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Wrench className="text-teal-600" size={24} /> সার্ভিস ও প্রাইজ লিস্ট
          </h1>
          <p className="text-slate-500 text-sm mt-1">আপনার দোকানের সকল সার্ভিসের রেট চার্ট।</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-teal-600 text-white rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-teal-700 transition-all shadow-sm shadow-teal-600/20 w-fit"
        >
          <Plus size={16} /> নতুন সার্ভিস যোগ করুন
        </button>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['সবগুলো', 'Printing', 'Photography', 'Digital', 'Mobile'].map((cat, i) => (
          <button 
            key={cat}
            className={cn(
              "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all",
              i === 0 ? "bg-teal-600 text-white" : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {initialServices.map((service, i) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            key={service.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 hover:border-teal-500 transition-all group shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-teal-50 dark:bg-teal-900/20 text-teal-600 rounded-xl flex items-center justify-center">
                <service.icon size={20} />
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 text-slate-400 hover:text-blue-600"><Edit2 size={14} /></button>
                <button className="p-1.5 text-slate-400 hover:text-rose-600"><Trash2 size={14} /></button>
              </div>
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100">{service.name}</h3>
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-1">{service.category}</p>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">মূল্য</p>
                <p className="text-xl font-black text-teal-600">৳ {service.price}</p>
              </div>
              <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-500 font-bold">প্রতি কপি</span>
            </div>
          </motion.div>
        ))}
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
                  <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">নতুন সার্ভিস যোগ করুন</h2>
                  <p className="text-slate-500 text-sm mt-1">সার্ভিসের নাম এবং মূল্য নির্ধারণ করুন।</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">সার্ভিসের নাম</label>
                    <input type="text" className="input-style" placeholder="যেমন: লেমিনেটিং" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">ক্যাটাগরি</label>
                    <select className="input-style">
                      <option>Printing</option>
                      <option>Photography</option>
                      <option>Digital</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">মূল্য (৳)</label>
                    <input type="number" className="input-style" placeholder="0.00" />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button onClick={() => setShowAddModal(false)} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-sm">বাতিল</button>
                  <button className="flex-1 py-3 bg-teal-600 text-white font-bold rounded-xl shadow-lg shadow-teal-600/30 hover:bg-teal-700 transition-all text-sm">সংরক্ষণ করুন</button>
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
          border-color: rgba(13, 148, 136, 0.5);
          box-shadow: 0 0 0 1px rgba(13, 148, 136, 0.2);
        }
      `}</style>
    </div>
  );
}
