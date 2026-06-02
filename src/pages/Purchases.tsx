import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  X,
  ShoppingCart
} from 'lucide-react';
import { cn } from '../utils/cn';
import { 
  useGetSuppliersQuery, 
  useGetExpensesQuery, 
  useCreateExpenseMutation 
} from '../store/apiSlice';

export default function Purchases() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [selectedSupplierName, setSelectedSupplierName] = useState('');
  const [purchaseDate, setPurchaseDate] = useState(new Date().toISOString().split('T')[0]);
  const [productDesc, setProductDesc] = useState('');
  const [quantity, setQuantity] = useState('');
  const [rate, setRate] = useState('');

  // RTK Queries
  const { data: suppliers = [] } = useGetSuppliersQuery();
  const { data: expenses = [], isLoading: expensesLoading } = useGetExpensesQuery();
  const [createExpense, { isLoading: isLoggingPurchase }] = useCreateExpenseMutation();

  // Filter expenses by PRODUCT_PURCHASE to represent purchases
  const purchasesList = expenses.filter((e: any) => e.category === 'PRODUCT_PURCHASE');

  const filteredPurchases = purchasesList.filter((p: any) => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.note && p.note.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Sum calculations
  const today = new Date().toDateString();
  const todayPurchases = purchasesList.filter((item: any) => new Date(item.createdAt).toDateString() === today);
  const todayPurchasesSum = todayPurchases.reduce((sum, item) => sum + item.amount, 0);

  const thisMonth = new Date().getMonth();
  const thisMonthPurchases = purchasesList.filter((item: any) => new Date(item.createdAt).getMonth() === thisMonth);
  const thisMonthPurchasesSum = thisMonthPurchases.reduce((sum, item) => sum + item.amount, 0);

  const totalPurchasesSum = purchasesList.reduce((sum, item) => sum + item.amount, 0);

  const qtyNum = Number(quantity) || 0;
  const rateNum = Number(rate) || 0;
  const totalAmount = qtyNum * rateNum;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSupplierName || !productDesc || !quantity || !rate) {
      alert('সবগুলো ফিল্ড সঠিকভাবে পূরণ করুন।');
      return;
    }

    try {
      const payload = {
        title: `ক্রয়: ${productDesc} (${selectedSupplierName})`,
        category: 'PRODUCT_PURCHASE',
        amount: totalAmount,
        paymentMethod: 'CASH', // Default cash ledger debit
        note: `পরিমাণ: ${quantity} টি, ইউনিট মূল্য: ৳${rate}, সাপ্লায়ার: ${selectedSupplierName}`,
        createdAt: new Date(purchaseDate).toISOString()
      };

      await createExpense(payload).unwrap();
      alert('ক্রয় রেকর্ড সফলভাবে যোগ করা হয়েছে!');
      setShowAddModal(false);
      setSelectedSupplierName('');
      setProductDesc('');
      setQuantity('');
      setRate('');
    } catch (err: any) {
      console.error(err);
      alert(err.data?.message || 'ক্রয় সম্পন্ন করতে ব্যর্থ হয়েছে।');
    }
  };

  return (
    <div className="space-y-6 font-sans">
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
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-sm shadow-indigo-600/20 w-fit cursor-pointer"
        >
          <Plus size={16} /> নতুন ক্রয় যোগ করুন
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">আজকের ক্রয়</p>
          <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">৳ {todayPurchasesSum.toLocaleString('bn-BD')}</h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">এই সপ্তাহের ক্রয়</p>
          <h3 className="text-xl font-black text-indigo-600">৳ {totalPurchasesSum.toLocaleString('bn-BD')}</h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">এই মাসের ক্রয়</p>
          <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">৳ {thisMonthPurchasesSum.toLocaleString('bn-BD')}</h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">মোট এন্ট্রি সংখ্যা</p>
          <h3 className="text-xl font-black text-emerald-600">{purchasesList.length} টি</h3>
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
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-1.5 pl-9 pr-4 text-xs outline-none focus:ring-1 focus:ring-indigo-600/30"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          {expensesLoading ? (
            <div className="text-center py-10 text-slate-400 text-xs">ডাটা লোড হচ্ছে...</div>
          ) : filteredPurchases.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">তারিখ ও বিবরণ</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">নোট / রেফারেন্স</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">মোট টাকা</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">অবস্থা</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {filteredPurchases.map((p: any) => (
                  <tr key={p._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-100">
                      {p.createdAt ? new Date(p.createdAt).toLocaleDateString('bn-BD') : 'N/A'} <br/> 
                      <span className="text-[10px] text-slate-400 font-normal">{p.title}</span>
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{p.note || '-'}</td>
                    <td className="px-6 py-4 text-right font-black">৳ {p.amount}</td>
                    <td className="px-6 py-4 text-right">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600">
                        পরিশোধিত
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs">কোনো ক্রয়ের রেকর্ড পাওয়া যায়নি।</div>
          )}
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

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">নতুন ক্রয় এন্ট্রি</h2>
                  <p className="text-slate-500 text-sm mt-1">মালামাল ক্রয়ের তথ্যগুলো ইনপুট দিন।</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5 col-span-2 sm:col-span-1">
                    <label className="text-xs font-bold text-slate-500">সাপ্লায়ার *</label>
                    <select 
                      value={selectedSupplierName}
                      onChange={(e) => setSelectedSupplierName(e.target.value)}
                      className="input-style cursor-pointer text-xs"
                    >
                      <option value="">সাপ্লায়ার বাছাই করুন</option>
                      {suppliers.map(s => <option key={s._id} value={s.name}>{s.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1.5 col-span-2 sm:col-span-1">
                    <label className="text-xs font-bold text-slate-500">তারিখ *</label>
                    <input 
                      type="date" 
                      value={purchaseDate}
                      onChange={(e) => setPurchaseDate(e.target.value)}
                      className="input-style text-slate-500 cursor-pointer text-xs" 
                    />
                  </div>
                  <div className="space-y-1.5 col-span-2">
                    <label className="text-xs font-bold text-slate-500">পণ্যের নাম / বিবরণ *</label>
                    <input 
                      type="text" 
                      required
                      value={productDesc}
                      onChange={(e) => setProductDesc(e.target.value)}
                      className="input-style text-xs" 
                      placeholder="যেমন: A4 পেপার বা HP কার্টিজ" 
                    />
                  </div>
                  <div className="space-y-1.5 col-span-2 sm:col-span-1">
                    <label className="text-xs font-bold text-slate-500">পরিমাণ (Quantity) *</label>
                    <input 
                      type="number" 
                      required
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="input-style text-xs" 
                      placeholder="0" 
                    />
                  </div>
                  <div className="space-y-1.5 col-span-2 sm:col-span-1">
                    <label className="text-xs font-bold text-slate-500">ইউনিট মূল্য *</label>
                    <input 
                      type="number" 
                      required
                      value={rate}
                      onChange={(e) => setRate(e.target.value)}
                      className="input-style text-xs" 
                      placeholder="0.00" 
                    />
                  </div>
                  <div className="space-y-1.5 col-span-2">
                    <label className="text-xs font-bold text-slate-500">মোট মূল্য</label>
                    <input 
                      type="number" 
                      value={totalAmount}
                      className="input-style bg-slate-100 dark:bg-slate-800 font-bold text-xs" 
                      readOnly 
                      placeholder="0.00" 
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
                    disabled={isLoggingPurchase}
                    className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all text-sm cursor-pointer flex items-center justify-center"
                  >
                    {isLoggingPurchase ? 'সংরক্ষণ হচ্ছে...' : 'ক্রয় সম্পন্ন করুন'}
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
          border-color: rgba(79, 70, 229, 0.5);
          box-shadow: 0 0 0 1px rgba(79, 70, 229, 0.2);
        }
      `}</style>
    </div>
  );
}
