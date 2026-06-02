import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Receipt,
  Plus,
  Download,
  TrendingDown,
  X,
  Calendar,
  ChevronRight,
  Search,
  Wallet
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip
} from 'recharts';
import { cn } from '../utils/cn';
import { 
  useGetExpensesQuery, 
  useGetBudgetStatusQuery, 
  useCreateExpenseMutation 
} from '../store/apiSlice';

const categoryMap: { [key: string]: string } = {
  'PRODUCT_PURCHASE': 'পণ্য ক্রয়',
  'SALARY': 'বেতন',
  'RENT': 'দোকান ভাড়া',
  'ELECTRICITY': 'বিদ্যুৎ বিল',
  'INTERNET': 'ইন্টারনেট',
  'OTHERS': 'অন্যান্য'
};

const englishCategories: { [key: string]: string } = {
  'পণ্য ক্রয়': 'PRODUCT_PURCHASE',
  'বেতন': 'SALARY',
  'দোকান ভাড়া': 'RENT',
  'বিদ্যুৎ বিল': 'ELECTRICITY',
  'ইন্টারনেট': 'INTERNET',
  'অন্যান্য': 'OTHERS'
};

const englishMethods: { [key: string]: string } = {
  'ক্যাশ': 'CASH',
  'বিকাশ': 'BKASH',
  'নগদ': 'NAGAD',
  'ব্যাংক': 'BANK'
};

const categoryColorMap: { [key: string]: string } = {
  'PRODUCT_PURCHASE': '#ef4444',
  'SALARY': '#8b5cf6',
  'RENT': '#0d9488',
  'ELECTRICITY': '#f59e0b',
  'INTERNET': '#3b82f6',
  'OTHERS': '#64748b'
};

export default function Expenses() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('পণ্য ক্রয়');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('ক্যাশ');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');

  // RTK Queries
  const { data: expenses = [], isLoading: listLoading } = useGetExpensesQuery();
  const { data: budgetStatus, isLoading: budgetLoading } = useGetBudgetStatusQuery();
  const [createExpense, { isLoading: isCreating }] = useCreateExpenseMutation();

  // Aggregate Category Totals for Donut Chart dynamically
  const rawTotals = expenses.reduce((acc: any, curr: any) => {
    const cat = curr.category || 'OTHERS';
    acc[cat] = (acc[cat] || 0) + curr.amount;
    return acc;
  }, {});

  const aggregatedCategories = [
    { name: 'পণ্য ক্রয়', value: rawTotals['PRODUCT_PURCHASE'] || 0, color: '#ef4444' },
    { name: 'বেতন', value: rawTotals['SALARY'] || 0, color: '#8b5cf6' },
    { name: 'দোকান ভাড়া', value: rawTotals['RENT'] || 0, color: '#0d9488' },
    { name: 'বিদ্যুৎ বিল', value: rawTotals['ELECTRICITY'] || 0, color: '#f59e0b' },
    { name: 'ইন্টারনেট', value: rawTotals['INTERNET'] || 0, color: '#3b82f6' },
    { name: 'অন্যান্য', value: rawTotals['OTHERS'] || 0, color: '#64748b' }
  ].filter(c => c.value > 0);

  const totalSpent = budgetStatus?.totalSpent || expenses.reduce((sum: number, e: any) => sum + e.amount, 0);
  const monthlyBudget = budgetStatus?.monthlyBudget || 80000;
  const remainingBudget = budgetStatus?.remainingBudget || (monthlyBudget - totalSpent);
  const budgetUsagePercent = budgetStatus?.usagePercentage || Math.round((totalSpent / monthlyBudget) * 100);

  // Format and Filter Recent Expenses
  const formattedExpenses = expenses.map((item: any) => {
    const timeStr = item.createdAt 
      ? new Date(item.createdAt).toLocaleDateString('bn-BD', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) 
      : 'N/A';
      
    const isCredit = item.paymentMethod === 'CASH' ? 'ক্যাশ' : item.paymentMethod === 'BKASH' ? 'বিকাশ' : item.paymentMethod === 'NAGAD' ? 'নগদ' : 'ব্যাংক';

    return {
      id: item._id,
      title: item.title,
      category: categoryMap[item.category] || item.category || 'অন্যান্য',
      amount: item.amount,
      date: timeStr,
      method: isCredit,
      color: item.category === 'PRODUCT_PURCHASE' ? 'bg-red-500/10 text-red-600' :
             item.category === 'SALARY' ? 'bg-purple-500/10 text-purple-600' :
             item.category === 'RENT' ? 'bg-teal-500/10 text-teal-600' :
             item.category === 'ELECTRICITY' ? 'bg-amber-500/10 text-amber-600' :
             item.category === 'INTERNET' ? 'bg-blue-500/10 text-blue-600' : 'bg-slate-500/10 text-slate-600'
    };
  });

  const filteredExpenses = formattedExpenses.filter(expense =>
    expense.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    expense.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddExpenseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount || !date) {
      alert('সবগুলো প্রয়োজনীয় তথ্য পূরণ করুন।');
      return;
    }

    try {
      const payload = {
        title,
        category: englishCategories[category] || 'OTHERS',
        amount: Number(amount),
        paymentMethod: englishMethods[method] || 'CASH',
        note,
        createdAt: new Date(date).toISOString()
      };

      await createExpense(payload).unwrap();
      alert('নতুন খরচ সফলভাবে সংরক্ষণ করা হয়েছে!');
      setShowAddModal(false);
      setTitle('');
      setCategory('পণ্য ক্রয়');
      setAmount('');
      setMethod('ক্যাশ');
      setNote('');
    } catch (err: any) {
      console.error(err);
      alert(err.data?.message || 'খরচ যুক্ত করতে ব্যর্থ হয়েছে।');
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            খরচ ব্যবস্থাপনা
          </h1>
          <p className="text-slate-500 text-sm mt-1">দোকানের যাবতীয় দৈনিক ও মাসিক খরচের হিসাব এবং ক্যাশ আউটফ্লো ট্র্যাকিং।</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors shadow-sm cursor-pointer">
            <Download size={15} /> রিপোর্ট ডাউনলোড
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 bg-rose-600 text-white rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-rose-700 transition-all shadow-lg shadow-rose-600/20 cursor-pointer"
          >
            <Plus size={15} /> নতুন খরচ যোগ করুন
          </button>
        </div>
      </div>

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Total Expense Card */}
        <div className="bg-gradient-to-br from-rose-50 to-white dark:from-rose-950/10 dark:to-slate-900 border border-rose-100 dark:border-rose-950/20 p-5 rounded-2xl flex items-center justify-between shadow-sm relative overflow-hidden">
          <div className="space-y-1 z-10">
            <p className="text-[10px] font-bold text-rose-600 dark:text-rose-400 uppercase tracking-widest">এই মাসের মোট খরচ</p>
            <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100">৳ {totalSpent.toLocaleString('bn-BD')}</h3>
            <span className="text-[10px] text-slate-400 font-medium">ব্যক্তিগত এবং কমার্শিয়াল খাতের হিসাব</span>
          </div>
          <div className="w-12 h-12 bg-rose-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-rose-500/25 z-10">
            <TrendingDown size={22} />
          </div>
          <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-rose-500/5 dark:bg-rose-500/2 rounded-full pointer-events-none" />
        </div>

        {/* Budget Status Card with Progress */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm relative overflow-hidden">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">বাজেট ব্যবহার</p>
                <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">{budgetUsagePercent}% ব্যবহূত</h3>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg">বাজেট: ৳{monthlyBudget.toLocaleString()}</span>
            </div>
            {/* Progress Bar */}
            <div className="space-y-1">
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    budgetUsagePercent > 85 ? "bg-red-500" : "bg-teal-500"
                  )}
                  style={{ width: `${budgetUsagePercent}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-medium text-slate-400">
                <span>০%</span>
                <span>৳ {monthlyBudget.toLocaleString()} (সর্বোচ্চ)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Remaining Budget Card */}
        <div className="bg-gradient-to-br from-teal-50 to-white dark:from-teal-950/10 dark:to-slate-900 border border-teal-100 dark:border-teal-950/20 p-5 rounded-2xl flex items-center justify-between shadow-sm relative overflow-hidden">
          <div className="space-y-1 z-10">
            <p className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest">অবशिष्ट বাজেট</p>
            <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100">৳ {remainingBudget.toLocaleString('bn-BD')}</h3>
            <span className={cn(
              "text-[10px] font-semibold px-1.5 py-0.5 rounded",
              remainingBudget > 0 ? "text-teal-600 bg-teal-500/10" : "text-rose-600 bg-rose-500/10"
            )}>
              {remainingBudget > 0 ? 'নিরাপদ জোনে আছেন' : 'বাজেট পার হয়ে গেছে'}
            </span>
          </div>
          <div className="w-12 h-12 bg-teal-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/25 z-10">
            <Wallet size={20} />
          </div>
          <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-teal-500/5 dark:bg-teal-500/2 rounded-full pointer-events-none" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Recent Expenses History (2/3) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">সাম্প্রতিক খরচসমূহ</h3>
                <p className="text-slate-400 text-xs mt-0.5">দোকানের সাম্প্রতিক সময়ের ক্যাশআউটের তালিকা।</p>
              </div>

              {/* Search Bar */}
              <div className="relative group max-w-xs w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-rose-500 transition-colors" size={14} />
                <input
                  type="text"
                  placeholder="খরচ বা ক্যাটাগরি খুঁজুন..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 pl-9 pr-3 focus:ring-1 focus:ring-rose-500/25 outline-none transition-all text-xs"
                />
              </div>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {listLoading ? (
                <div className="p-8 text-center text-slate-400 text-xs">ডাটা লোড হচ্ছে...</div>
              ) : filteredExpenses.length > 0 ? (
                filteredExpenses.map((expense, i) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.02 }}
                    key={expense.id}
                    className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800/85 border border-slate-100 dark:border-slate-700/60 rounded-xl flex items-center justify-center text-slate-400 shrink-0">
                        <Receipt size={18} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100 truncate">{expense.title}</h4>
                        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                          <span className="text-[9px] uppercase font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                            {expense.category}
                          </span>
                          <span className="w-1 h-1 bg-slate-200 dark:bg-slate-700 rounded-full shrink-0"></span>
                          <span className="text-[10px] text-slate-400 flex items-center gap-0.5">
                            <Calendar size={10} /> {expense.date}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right flex items-center gap-4 ml-2">
                      <div>
                        <p className="font-black text-sm text-rose-600">৳ {expense.amount.toLocaleString()}</p>
                        <span className="inline-flex px-2 py-0.5 mt-0.5 text-[9px] font-bold rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-700">
                          {expense.method}
                        </span>
                      </div>
                      <ChevronRight size={16} className="text-slate-300 dark:text-slate-700" />
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="p-8 text-center text-slate-400 text-xs">
                  কোনো খরচের রেকর্ড খুঁজে পাওয়া যায়নি।
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Breakdown Chart & Progress Lists (1/3) */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">খরচ বিভাজন (ডোনাট)</h3>
            <p className="text-slate-400 text-xs mt-0.5 mb-6">ক্যাটাগরি ভিত্তিক খরচের ভিজ্যুয়াল অনুপাত।</p>

            <div className="h-[200px] w-full relative mb-6">
              {aggregatedCategories.length > 0 ? (
                <React.Fragment>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={aggregatedCategories}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={75}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {aggregatedCategories.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                        ))}
                      </Pie>
                      <RechartsTooltip formatter={(value) => `৳ ${value}`} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-sans">সর্বমোট খরচ</span>
                    <span className="text-lg font-black text-slate-800 dark:text-slate-100">৳ {totalSpent.toLocaleString()}</span>
                  </div>
                </React.Fragment>
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-slate-400">চার্ট প্রদর্শনের জন্য কোনো খরচ রেকর্ড নেই।</div>
              )}
            </div>

            {/* খরচ ইন্ডিকেটর ও পার্সেন্টেজ লিস্ট */}
            <div className="space-y-4">
              {aggregatedCategories.map((cat) => {
                const percentage = Math.round((cat.value / totalSpent) * 100);
                return (
                  <div key={cat.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                        <span className="font-bold text-slate-600 dark:text-slate-300">{cat.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-slate-800 dark:text-slate-100">৳ {cat.value.toLocaleString()}</span>
                        <span className="text-[10px] text-slate-400 ml-1.5">({percentage}%)</span>
                      </div>
                    </div>
                    {/* সাবলীল প্রোগ্রেস বার */}
                    <div className="w-full h-1 bg-slate-50 dark:bg-slate-800/80 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ backgroundColor: cat.color, width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Add Expense Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl relative my-8"
            >
              <button
                onClick={() => setShowAddModal(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <form onSubmit={handleAddExpenseSubmit} className="space-y-5">
                <div>
                  <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">নতুন খরচ যোগ করুন</h2>
                  <p className="text-slate-500 text-sm mt-1">দোকানের দৈনিক বা বিশেষ খরচের বিবরণ এখানে ইনপুট দিন।</p>
                </div>

                <div className="space-y-4">
                  {/* শিরোনাম */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">খরচের বিবরণ / শিরোনাম *</label>
                    <input
                      type="text"
                      required
                      placeholder="যেমন: ইন্টারনেট বিল (মে)"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="input-style"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* ক্যাটাগরি */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">ক্যাটাগরি *</label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="input-style cursor-pointer text-xs"
                      >
                        <option value="পণ্য ক্রয়">পণ্য ক্রয়</option>
                        <option value="বেতন">বেতন</option>
                        <option value="দোকান ভাড়া">দোকান ভাড়া</option>
                        <option value="বিদ্যুৎ বিল">বিদ্যুৎ বিল</option>
                        <option value="ইন্টারনেট">ইন্টারনেট</option>
                        <option value="অন্যান্য">অন্যান্য</option>
                      </select>
                    </div>

                    {/* খরচের পরিমাণ */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">টাকার পরিমাণ *</label>
                      <input
                        type="number"
                        required
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="input-style"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* পেমেন্ট মেথড */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">পেমেন্ট মেথড</label>
                      <select
                        value={method}
                        onChange={(e) => setMethod(e.target.value)}
                        className="input-style cursor-pointer text-xs"
                      >
                        <option value="ক্যাশ">ক্যাশ (Cash)</option>
                        <option value="বিকাশ">বিকাশ (bKash)</option>
                        <option value="নগদ">নগদ (Nagad)</option>
                        <option value="ব্যাংক">ব্যাংক ট্রান্সফার</option>
                      </select>
                    </div>

                    {/* তারিখ */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">তারিখ *</label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="input-style cursor-pointer text-xs text-slate-500"
                      />
                    </div>
                  </div>

                  {/* অতিরিক্ত নোট */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">অতিরিক্ত নোট / রেফারেন্স (ঐচ্ছিক)</label>
                    <textarea
                      rows={2}
                      placeholder="খরচ সম্পর্কে কোনো বিশেষ তথ্য থাকলে..."
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="input-style resize-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex gap-3">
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
                    className="flex-1 py-3 bg-rose-600 text-white font-bold rounded-xl shadow-lg hover:bg-rose-700 transition-all text-sm cursor-pointer flex items-center justify-center"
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
          border-color: rgba(244, 63, 94, 0.5);
          box-shadow: 0 0 0 1px rgba(244, 63, 94, 0.2);
        }
      `}</style>
    </div>
  );
}