import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
import { cn } from '../utils/cn';
import { 
  useGetCashLedgerQuery, 
  useGetCashBalancesQuery 
} from '../store/apiSlice';

export default function CashManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  // RTK Queries
  const { data: ledger = [], isLoading: ledgerLoading } = useGetCashLedgerQuery();
  const { data: balances, isLoading: balancesLoading } = useGetCashBalancesQuery();

  // Compute running balance locally
  // We reverse the ledger so we calculate from the oldest to the newest, then reverse it back for reverse-chronological display.
  const formattedTransactions = [...ledger]
    .map((item: any) => {
      const isCredit = (item.credit || 0) > 0;
      const amt = isCredit ? (item.credit || 0) : (item.debit || 0);
      const currentBalance = item.balance || 0;
      
      return {
        id: item._id,
        date: item.createdAt ? new Date(item.createdAt).toLocaleDateString('bn-BD') : 'N/A',
        desc: item.description || 'লেনদেন',
        credit: isCredit ? `৳ ${amt.toLocaleString('bn-BD')}` : '-',
        debit: !isCredit ? `৳ ${amt.toLocaleString('bn-BD')}` : '-',
        balance: `৳ ${currentBalance.toLocaleString('bn-BD')}`,
        balanceVal: currentBalance,
        amountVal: amt,
        isCredit
      };
    })
    .reverse();

  // Filter based on search
  const filteredTransactions = formattedTransactions.filter(tx => 
    tx.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sum of credits and debits for today
  const today = new Date().toDateString();
  const todayTransactions = ledger.filter((item: any) => new Date(item.createdAt).toDateString() === today);
  const todayCreditsSum = todayTransactions.filter((item: any) => item.type === 'CREDIT').reduce((sum, item) => sum + (item.amount || 0), 0);
  const todayDebitsSum = todayTransactions.filter((item: any) => item.type === 'DEBIT').reduce((sum, item) => sum + (item.amount || 0), 0);
  const todayClosingBalance = (balances?.cash || 0);

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">হিসাব / ক্যাশবুক</h1>
          <p className="text-slate-500 text-sm mt-1">দৈনিক আয়ের খতিয়ান এবং ক্যাশ লেজার</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-bold flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <Calendar size={14} /> {new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' })}
          </button>
          <button 
            onClick={() => navigate('/daily-closing')}
            className="px-4 py-2 bg-teal-600 text-white rounded-lg text-xs font-bold hover:bg-teal-700 transition-all cursor-pointer"
          >
            আজকের হিসাব ক্লোজ করুন
          </button>
        </div>
      </div>

      {/* Loading */}
      {balancesLoading && (
        <div className="text-center text-teal-600 font-bold text-xs animate-pulse">ব্যালেন্স লোড হচ্ছে...</div>
      )}

      {/* Balance Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">হাতে নগদ</p>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">৳ {(balances?.cash || 0).toLocaleString('bn-BD')}</h3>
            <Wallet size={16} className="text-emerald-500" />
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">ব্যাংক ব্যালেন্স</p>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">৳ {(balances?.bank || 0).toLocaleString('bn-BD')}</h3>
            <Building2 size={16} className="text-blue-500" />
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">বিকাশ</p>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">৳ {(balances?.bKash || 0).toLocaleString('bn-BD')}</h3>
            <Smartphone size={16} className="text-pink-500" />
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">নগদ</p>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">৳ {(balances?.Nagad || 0).toLocaleString('bn-BD')}</h3>
            <Smartphone size={16} className="text-orange-500" />
          </div>
        </div>
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">রকেট</p>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">৳ {(balances?.Rocket || 0).toLocaleString('bn-BD')}</h3>
            <Smartphone size={16} className="text-purple-500" />
          </div>
        </div>
        <div className="p-4 bg-teal-50 dark:bg-teal-900/10 border border-teal-100 dark:border-teal-900/20 rounded-xl shadow-sm">
          <p className="text-[10px] font-bold text-teal-600 uppercase tracking-wider mb-1">সর্বমোট</p>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-teal-700 dark:text-teal-400">৳ {(balances?.totalBalance || 0).toLocaleString('bn-BD')}</h3>
            <Scale size={16} className="text-teal-600" />
          </div>
        </div>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/20 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-emerald-600 uppercase mb-1">আজকের জমা (মোট)</p>
            <h2 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">৳ {todayCreditsSum.toLocaleString('bn-BD')}</h2>
          </div>
          <ArrowUpCircle size={32} className="text-emerald-500 opacity-50" />
        </div>
        <div className="p-6 bg-rose-50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-900/20 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-rose-600 uppercase mb-1">আজকের খরচ</p>
            <h2 className="text-2xl font-bold text-rose-700 dark:text-rose-400">৳ {todayDebitsSum.toLocaleString('bn-BD')}</h2>
          </div>
          <ArrowDownCircle size={32} className="text-rose-500 opacity-50" />
        </div>
        <div className="p-6 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/20 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-blue-600 uppercase mb-1">হাতে ক্যাশ ক্লোজিং</p>
            <h2 className="text-2xl font-bold text-blue-700 dark:text-blue-400">৳ {todayClosingBalance.toLocaleString('bn-BD')}</h2>
          </div>
          <Scale size={32} className="text-blue-500 opacity-50" />
        </div>
      </div>

      {/* Cashbook Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-slate-800 dark:text-slate-100">ক্যাশবুক ট্রানজেকশন</h3>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input 
                type="text" 
                placeholder="বিবরণ খুঁজুন..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-1.5 pl-9 pr-4 text-xs outline-none focus:ring-1 focus:ring-teal-600/50 w-64"
              />
            </div>
            <button className="p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors cursor-pointer">
              <Download size={16} />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          {ledgerLoading ? (
            <div className="text-center py-10 text-slate-400 text-xs">ডাটা লোড হচ্ছে...</div>
          ) : filteredTransactions.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="px-6 py-4">তারিখ</th>
                  <th className="px-6 py-4">বিবরণ / খাত</th>
                  <th className="px-6 py-4">জমা (Credit)</th>
                  <th className="px-6 py-4">খরচ (Debit)</th>
                  <th className="px-6 py-4">ব্যালেন্স (রোলিং)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4 text-slate-500">{tx.date}</td>
                    <td className="px-6 py-4 font-medium text-slate-700 dark:text-slate-300">{tx.desc}</td>
                    <td className="px-6 py-4 font-bold text-emerald-600">{tx.credit}</td>
                    <td className="px-6 py-4 font-bold text-rose-600">{tx.debit}</td>
                    <td className="px-6 py-4 font-black text-slate-800 dark:text-slate-100">{tx.balance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs">কোনো লেজার এন্ট্রি পাওয়া যায়নি।</div>
          )}
        </div>
      </div>
    </div>
  );
}
