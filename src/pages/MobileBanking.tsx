import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Smartphone, 
  ArrowUpRight, 
  Plus, 
  Search,
  Download,
  X
} from 'lucide-react';
import { cn } from '../utils/cn';
import { 
  useGetMobileTransactionsQuery, 
  useAddMobileTransactionMutation,
  useGetCashBalancesQuery
} from '../store/apiSlice';

const typeMap: { [key: string]: string } = {
  'CASH_IN': 'ক্যাশ ইন',
  'CASH_OUT': 'ক্যাশ আউট',
  'SEND_MONEY': 'সেন্ড মানি',
  'PAYMENT': 'পেমেন্ট'
};

const methodMap: { [key: string]: string } = {
  'BKASH': 'বিকাশ',
  'NAGAD': 'নগদ',
  'ROCKET': 'রকেট'
};

export default function MobileBanking() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('সব');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [txnId, setTxnId] = useState('');
  const [type, setType] = useState('CASH_OUT');
  const [method, setMethod] = useState('BKASH');
  const [amount, setAmount] = useState('');
  const [customerNumber, setCustomerNumber] = useState('');

  // RTK Queries
  const { data: transactions = [], isLoading } = useGetMobileTransactionsQuery();
  const { data: balances } = useGetCashBalancesQuery();
  const [addTransaction, { isLoading: isAdding }] = useAddMobileTransactionMutation();

  const handleOpenAddModal = () => {
    setTxnId('TRX' + Math.floor(100000 + Math.random() * 900000));
    setAmount('');
    setCustomerNumber('');
    setShowAddModal(true);
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !customerNumber) {
      alert('সবগুলো ফিল্ড পূরণ করুন।');
      return;
    }

    try {
      const payload = {
        txnId,
        type,
        method,
        amount: Number(amount),
        customerNumber
      };

      await addTransaction(payload).unwrap();
      alert('লেনদেন সফলভাবে সংরক্ষণ করা হয়েছে!');
      setShowAddModal(false);
    } catch (err: any) {
      console.error(err);
      alert(err.data?.message || 'লেনদেন সংরক্ষণ করতে ব্যর্থ হয়েছে।');
    }
  };

  // Filtered transactions
  const filteredTransactions = transactions.filter(tx => {
    const matchesMethod = activeFilter === 'সব' || methodMap[tx.method] === activeFilter;
    const matchesSearch = tx.customerNumber.includes(searchTerm) || tx.txnId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesMethod && matchesSearch;
  });

  // Calculate total commission for today
  const totalCommission = transactions.reduce((sum, tx) => sum + (tx.commission || 0), 0);

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">মোবাইল ব্যাংকিং</h1>
          <p className="text-slate-500 text-sm mt-1">বিকাশ, নগদ, রকেট লেনদেন ট্র্যাকিং</p>
        </div>
        <button 
          onClick={handleOpenAddModal}
          className="px-4 py-2 bg-teal-600 text-white rounded-lg font-bold text-xs flex items-center gap-2 hover:bg-teal-700 transition-all shadow-sm shadow-teal-600/20 cursor-pointer"
        >
          <Plus size={16} /> নতুন লেনদেন
        </button>
      </div>

      {/* Wallet Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex justify-between items-center shadow-sm"
        >
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">বিকাশ ব্যালেন্স</p>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">৳ {balances?.bKash.toLocaleString('bn-BD') || '০'}</h3>
          </div>
          <div className="p-2 rounded-lg bg-pink-50 dark:bg-pink-900/10">
            <Smartphone className="w-5 h-5 text-pink-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex justify-between items-center shadow-sm"
        >
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">নগদ ব্যালেন্স</p>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">৳ {balances?.Nagad.toLocaleString('bn-BD') || '০'}</h3>
          </div>
          <div className="p-2 rounded-lg bg-orange-50 dark:bg-orange-900/10">
            <Smartphone className="w-5 h-5 text-orange-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex justify-between items-center shadow-sm"
        >
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">রকেট ব্যালেন্স</p>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">৳ {balances?.Rocket.toLocaleString('bn-BD') || '০'}</h3>
          </div>
          <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-900/10">
            <Smartphone className="w-5 h-5 text-purple-600" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="p-5 rounded-xl border border-teal-100 bg-teal-50 dark:bg-teal-900/10 flex justify-between items-center shadow-sm"
        >
          <div>
            <p className="text-[10px] font-bold text-teal-600 uppercase tracking-wider mb-1">মোট কমিশন</p>
            <h3 className="text-xl font-bold text-teal-700 dark:text-teal-400">৳ {totalCommission.toLocaleString('bn-BD')}</h3>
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
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                  activeFilter === filter 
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
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-1.5 pl-9 pr-4 text-xs outline-none focus:ring-1 focus:ring-teal-600/50 w-64"
              />
            </div>
            <button className="p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer">
              <Download size={16} />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="text-center py-10 text-slate-400 text-xs">ডাটা লোড হচ্ছে...</div>
          ) : filteredTransactions.length > 0 ? (
            <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="px-6 py-4">ধরন</th>
                  <th className="px-6 py-4">পদ্ধতি</th>
                  <th className="px-6 py-4">পরিমাণ</th>
                  <th className="px-6 py-4">চার্জ</th>
                  <th className="px-6 py-4">কমিশন</th>
                  <th className="px-6 py-4">কাস্টমার নম্বর</th>
                  <th className="px-6 py-4">রেফারেন্স ID</th>
                  <th className="px-6 py-4">তারিখ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {filteredTransactions.map((tx) => (
                  <tr key={tx._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          tx.type === 'CASH_IN' ? "bg-emerald-500" : "bg-rose-500"
                        )} />
                        <span className="font-bold text-slate-700 dark:text-slate-300">{typeMap[tx.type] || tx.type}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-0.5 rounded text-[10px] font-bold",
                        tx.method === 'BKASH' ? "bg-pink-50 dark:bg-pink-950/20 text-pink-600" : 
                        tx.method === 'NAGAD' ? "bg-orange-50 dark:bg-orange-950/20 text-orange-600" : "bg-purple-50 dark:bg-purple-950/20 text-purple-600"
                      )}>{methodMap[tx.method] || tx.method}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-slate-800 dark:text-slate-100">৳ {tx.amount}</span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      ৳ {tx.charge}
                    </td>
                    <td className="px-6 py-4 text-emerald-600 font-bold">
                      ৳ {tx.commission}
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                      {tx.customerNumber}
                    </td>
                    <td className="px-6 py-4 font-mono text-[10px] text-slate-400">
                      {tx.txnId}
                    </td>
                    <td className="px-6 py-4 text-slate-500 text-[10px]">
                      {tx.createdAt ? new Date(tx.createdAt).toLocaleDateString('bn-BD', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs">কোনো লেনদেনের রেকর্ড পাওয়া যায়নি।</div>
          )}
        </div>
      </div>

      {/* Add Transaction Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-sm w-full shadow-2xl relative"
            >
              <button 
                onClick={() => setShowAddModal(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <form onSubmit={handleAddSubmit} className="space-y-4">
                <div>
                  <h3 className="text-lg font-black text-slate-800 dark:text-slate-100">মোবাইল ব্যাংকিং ট্রানজেকশন</h3>
                  <p className="text-slate-500 text-xs mt-1">লেনদেনের বিস্তারিত ইনপুট দিন।</p>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500">লেনদেন টাইপ *</label>
                    <select 
                      value={type} 
                      onChange={(e) => setType(e.target.value)}
                      className="input-style cursor-pointer text-xs"
                    >
                      <option value="CASH_OUT">ক্যাশ আউট (Cash Out)</option>
                      <option value="CASH_IN">ক্যাশ ইন (Cash In)</option>
                      <option value="SEND_MONEY">সেন্ড মানি (Send Money)</option>
                      <option value="PAYMENT">পেমেন্ট (Payment)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500">পদ্ধতি *</label>
                    <select 
                      value={method} 
                      onChange={(e) => setMethod(e.target.value)}
                      className="input-style cursor-pointer text-xs"
                    >
                      <option value="BKASH">বিকাশ (bKash)</option>
                      <option value="NAGAD">নগদ (Nagad)</option>
                      <option value="ROCKET">রকেট (Rocket)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500">পরিমাণ (৳) *</label>
                      <input 
                        type="number" 
                        required
                        placeholder="যেমন: ৫০০০" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="input-style text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500">লেনদেন আইডি / Txn ID</label>
                      <input 
                        type="text" 
                        placeholder="যেমন: TRX9988" 
                        value={txnId}
                        onChange={(e) => setTxnId(e.target.value)}
                        className="input-style text-xs"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500">কাস্টমার মোবাইল নম্বর *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="০১৭১১-০০০০০০" 
                      value={customerNumber}
                      onChange={(e) => setCustomerNumber(e.target.value)}
                      className="input-style text-xs"
                    />
                  </div>
                </div>

                <div className="pt-2 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl text-xs hover:bg-slate-200 cursor-pointer"
                  >
                    বাতিল
                  </button>
                  <button 
                    type="submit" 
                    disabled={isAdding}
                    className="flex-1 py-2.5 bg-teal-600 text-white font-bold rounded-xl text-xs hover:bg-teal-700 transition-all flex items-center justify-center cursor-pointer"
                  >
                    {isAdding ? 'যুক্ত হচ্ছে...' : 'যুক্ত করুন'}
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
          border-color: rgba(13, 148, 136, 0.5);
          box-shadow: 0 0 0 1px rgba(13, 148, 136, 0.2);
        }
      `}</style>
    </div>
  );
}
