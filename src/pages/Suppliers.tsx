import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, 
  Search, 
  Plus, 
  Phone, 
  MapPin, 
  X,
} from 'lucide-react';
import { cn } from '../utils/cn';
import { 
  useGetSuppliersQuery, 
  useCreateSupplierMutation 
} from '../store/apiSlice';

export default function Suppliers() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [address, setAddress] = useState('');

  // RTK Queries & Mutations
  const { data: suppliers = [], isLoading } = useGetSuppliersQuery();
  const [createSupplier, { isLoading: isCreating }] = useCreateSupplierMutation();

  const filteredSuppliers = suppliers.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPurchasesSum = suppliers.reduce((sum, s) => sum + (s.totalPurchases || 0), 0);
  const totalBalanceSum = suppliers.reduce((sum, s) => sum + (s.balance || 0), 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !contact || !address) {
      alert('সবগুলো ফিল্ড সঠিকভাবে পূরণ করুন।');
      return;
    }

    try {
      const payload = {
        name,
        contact,
        address,
        totalPurchases: 0,
        balance: 0
      };
      await createSupplier(payload).unwrap();
      alert('সাপ্লায়ার সফলভাবে যোগ করা হয়েছে!');
      setShowAddModal(false);
      setName('');
      setContact('');
      setAddress('');
    } catch (err: any) {
      console.error(err);
      alert(err.data?.message || 'সাপ্লায়ার সংরক্ষণ করতে ব্যর্থ হয়েছে।');
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Briefcase className="text-blue-600" size={24} /> সাপ্লায়ার ব্যবস্থাপনা
          </h1>
          <p className="text-slate-500 text-sm mt-1">যাদের কাছ থেকে আপনি পণ্য বা মালামাল ক্রয় করেন।</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-sm shadow-blue-600/20 w-fit cursor-pointer"
        >
          <Plus size={16} /> নতুন সাপ্লায়ার যোগ করুন
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">মোট সাপ্লায়ার</p>
          <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100">{suppliers.length} টি</h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">মোট ক্রয়</p>
          <h3 className="text-2xl font-black text-blue-600">৳ {totalPurchasesSum.toLocaleString('bn-BD')}</h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">সাপ্লায়ার বাকি</p>
          <h3 className="text-2xl font-black text-rose-600">৳ {totalBalanceSum.toLocaleString('bn-BD')}</h3>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
        <div className="relative group flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="সাপ্লায়ার নাম দিয়ে খুঁজুন..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-2 pl-10 pr-4 focus:ring-1 focus:ring-blue-600/30 outline-none transition-all text-sm"
          />
        </div>
      </div>

      {/* Suppliers Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="text-center py-10 text-slate-400 text-xs">ডাটা লোড হচ্ছে...</div>
          ) : filteredSuppliers.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">নাম ও ঠিকানা</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">যোগাযোগ</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">মোট ক্রয়</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">বাকি (Balance)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {filteredSuppliers.map((s, i) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    key={s._id} 
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{s.name}</p>
                      <p className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                        <MapPin size={10} /> {s.address}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                        <Phone size={12} className="text-blue-500" /> {s.contact}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-sm text-slate-700 dark:text-slate-200">
                      ৳ {s.totalPurchases}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={cn(
                        "px-2 py-1 rounded text-[11px] font-black",
                        s.balance > 0 ? "bg-rose-50 dark:bg-rose-950/20 text-rose-600" : "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600"
                      )}>
                        ৳ {s.balance}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs">কোনো সাপ্লায়ার পাওয়া যায়নি।</div>
          )}
        </div>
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

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">নতুন সাপ্লায়ার যোগ করুন</h2>
                  <p className="text-slate-500 text-sm mt-1">সাপ্লায়ারের তথ্যগুলো সঠিকভাবে প্রদান করুন।</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">কোম্পানি/সাপ্লায়ার নাম *</label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input-style" 
                      placeholder="যেমন: ABC ট্রেডার্স" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">মোবাইল নম্বর *</label>
                    <input 
                      type="text" 
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="input-style" 
                      placeholder="০১৭১১-০০০০০০" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">ঠিকানা *</label>
                    <textarea 
                      required
                      rows={2} 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="input-style resize-none" 
                      placeholder="বিস্তারিত ঠিকানা..." 
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setShowAddModal(false)} 
                    className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 transition-all text-sm cursor-pointer"
                  >
                    বাতিল
                  </button>
                  <button 
                    type="submit"
                    disabled={isCreating}
                    className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transition-all text-sm cursor-pointer flex items-center justify-center"
                  >
                    {isCreating ? 'সংরক্ষণ হচ্ছে...' : 'সংরক্ষণ করুন'}
                  </button>
                </div>
              </form>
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
          border-color: rgba(37, 99, 235, 0.5);
          box-shadow: 0 0 0 1px rgba(37, 99, 235, 0.2);
        }
      `}</style>
    </div>
  );
}
