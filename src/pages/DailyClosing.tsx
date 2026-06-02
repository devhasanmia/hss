import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ClipboardList,
  Calendar,
  Printer,
  ChevronRight,
  CheckCircle2,
  DollarSign,
  Edit2,
  History as HistoryIcon,
  Loader2
} from 'lucide-react';
import { cn } from '../utils/cn';
import {
  useGetCashBalancesQuery,
  useGetClosingHistoryQuery,
  useSubmitDailyClosingMutation,
  useGetDashboardStatsQuery
} from '../store/apiSlice';

export default function DailyClosing() {
  const [isClosed, setIsClosed] = useState(false);
  const [actualCash, setActualCash] = useState<number>(0);
  const [remarks, setRemarks] = useState('');
  const [denominations, setDenominations] = useState<any>({
    '1000': 0, '500': 0, '200': 0, '100': 0, '50': 0, '20': 0, '10': 0, '5': 0, '2': 0, '1': 0
  });

  // RTK Queries & Mutations
  const { data: balances, isLoading: balancesLoading } = useGetCashBalancesQuery();
  const { data: stats } = useGetDashboardStatsQuery();
  const { data: closingHistory = [], isLoading: historyLoading } = useGetClosingHistoryQuery();
  const [submitClosing, { isLoading: isSubmitting }] = useSubmitDailyClosingMutation();

  const expectedCash = balances?.cash || 0;
  const discrepancy = actualCash - expectedCash;

  const handleDenomChange = (val: string, count: number) => {
    const cleanCount = Math.max(0, count);
    const newDenoms = { ...denominations, [val]: cleanCount };
    setDenominations(newDenoms);

    // Calculate total from denoms
    const total = Object.entries(newDenoms).reduce((acc, [v, c]) => acc + (Number(v) * Number(c)), 0);
    setActualCash(total);
  };

  const handleSubmitClosing = async () => {
    if (actualCash === 0) return;

    const payloadDenoms = {
      note1000: denominations['1000'] || 0,
      note500: denominations['500'] || 0,
      note200: denominations['200'] || 0,
      note100: denominations['100'] || 0,
      note50: denominations['50'] || 0,
      note20: denominations['20'] || 0,
      note10: denominations['10'] || 0,
      note5: denominations['5'] || 0,
      note2: denominations['2'] || 0,
      note1: denominations['1'] || 0
    };

    try {
      await submitClosing({
        denominations: payloadDenoms,
        remarks: remarks || 'Reconciliation matches expected cash ledger.'
      }).unwrap();

      setIsClosed(true);
    } catch (err: any) {
      alert(err?.data?.message || 'Daily closing submit failed.');
    }
  };

  const todayDateBengali = new Date().toLocaleDateString('bn-BD', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <ClipboardList className="text-emerald-600" size={24} /> ডেইলি ক্লোজিং (হিসাব মেলানো)
          </h1>
          <p className="text-slate-500 text-sm mt-1">আজকের সারাদিনের বিক্রয়, খরচ এবং ক্যাশ ইন-আউট চেক করুন।</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold flex items-center gap-2">
            <Calendar size={16} className="text-teal-600" /> {todayDateBengali}
          </div>
          {isClosed && (
            <button
              onClick={() => setIsClosed(false)}
              className="px-4 py-2 bg-rose-50 text-rose-600 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-900/30 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-rose-100 transition-all"
            >
              <Edit2 size={14} /> পুনরায় এডিট করুন
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {!isClosed ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-emerald-500 p-6 rounded-3xl text-white shadow-xl shadow-emerald-500/20 relative overflow-hidden group">
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2">আজকের বিক্রয় (আজ)</p>
                  <h3 className="text-3xl font-black">৳ {stats?.todaySales || 0}</h3>
                </div>
                <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-xl shadow-indigo-600/20 relative overflow-hidden group">
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2">আজকের খরচ (আজ)</p>
                  <h3 className="text-3xl font-black">৳ {stats?.todayExpenses || 0}</h3>
                </div>
                <div className="bg-slate-900 p-6 rounded-3xl text-white shadow-xl shadow-slate-900/20 relative overflow-hidden group">
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2">ক্যাশে থাকার কথা (Expected)</p>
                  <h3 className="text-3xl font-black text-emerald-400">
                    ৳ {balancesLoading ? '...' : expectedCash.toLocaleString('bn-BD')}
                  </h3>
                </div>
              </div>

              {/* Denominations & Closing Form */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="font-black text-xl flex items-center gap-3">
                    <DollarSign size={24} className="text-emerald-600" /> ক্যাশ ডিটেইলস (নোটের হিসাব)
                  </h3>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase">মোট ক্যাশ (Actual)</p>
                    <p className="text-2xl font-black text-emerald-600">৳ {actualCash.toLocaleString('bn-BD')}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                  {Object.keys(denominations).reverse().map(val => (
                    <div key={val} className="space-y-1.5 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700">
                      <label className="text-[10px] font-black text-slate-500 uppercase">{val} টাকার নোট</label>
                      <input
                        type="number"
                        min="0"
                        value={denominations[val] || ''}
                        onChange={(e) => handleDenomChange(val, Number(e.target.value))}
                        className="w-full bg-transparent font-black text-slate-800 dark:text-slate-100 outline-none text-center"
                        placeholder="0"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">বিশেষ কোনো মন্তব্য (Remarks)</label>
                      <textarea
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-sm outline-none focus:ring-2 focus:ring-emerald-500/20 resize-none h-32 text-slate-800 dark:text-slate-100"
                        placeholder="যেমন: ১০০০ টাকা ব্যাংকে জমা দেওয়া হয়েছে..."
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className={cn(
                      "p-6 rounded-3xl flex flex-col justify-center items-center text-center space-y-2",
                      discrepancy === 0 ? "bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600" :
                        discrepancy > 0 ? "bg-blue-50 dark:bg-blue-900/10 text-blue-600" :
                          "bg-rose-50 dark:bg-rose-900/10 text-rose-600"
                    )}>
                      <p className="text-[10px] font-black uppercase tracking-widest opacity-70">হিসাবের গরমিল (Difference)</p>
                      <h4 className="text-4xl font-black">
                        {discrepancy === 0 ? "৳ ০" : (discrepancy > 0 ? `+ ৳ ${discrepancy.toLocaleString('bn-BD')}` : `- ৳ ${Math.abs(discrepancy).toLocaleString('bn-BD')}`)}
                      </h4>
                      <p className="text-xs font-bold">
                        {discrepancy === 0 ? "হিসাব একদম সঠিক আছে!" : (discrepancy > 0 ? "ক্যাশে টাকা বেশি পাওয়া গেছে।" : "ক্যাশে টাকা কম পাওয়া গেছে।")}
                      </p>
                    </div>
                    <button
                      onClick={handleSubmitClosing}
                      disabled={actualCash === 0 || isSubmitting}
                      className={cn(
                        "w-full py-5 rounded-3xl font-black text-white shadow-xl transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-2",
                        actualCash > 0 && !isSubmitting ? "bg-emerald-600 shadow-emerald-600/20 hover:bg-emerald-700" : "bg-slate-300 dark:bg-slate-800 cursor-not-allowed text-slate-400"
                      )}
                    >
                      {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <CheckCircle2 size={20} />}
                      আজকের ক্লোজিং কনফার্ম করুন
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-slate-900 border border-emerald-100 dark:border-emerald-900/20 rounded-3xl p-12 text-center shadow-xl shadow-emerald-500/5"
            >
              <div className="w-24 h-24 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={56} />
              </div>
              <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 mb-2">আজকের দিন সফলভাবে সমাপ্ত!</h2>
              <p className="text-slate-500 max-w-md mx-auto">
                হিসাব ক্লোজ করা হয়েছে। বর্তমান ক্যাশ ব্যালেন্স: <span className="font-bold text-emerald-600">৳ {actualCash.toLocaleString('bn-BD')}</span>
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <button 
                  onClick={() => window.print()}
                  className="px-8 py-3 bg-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 transition-all text-sm flex items-center gap-2 shadow-lg shadow-slate-900/20"
                >
                  <Printer size={18} /> রিপোর্ট প্রিন্ট করুন
                </button>
                <button
                  onClick={() => setIsClosed(false)}
                  className="px-8 py-3 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-black rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all text-sm flex items-center gap-2"
                >
                  <Edit2 size={18} /> হিসাব সংশোধন করুন
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Sidebar Reports */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="font-bold text-sm mb-4">ক্যাশ ব্যালেন্স সামারি</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">ক্যাশ ইন হ্যান্ড</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  ৳ {balancesLoading ? '...' : (balances?.cash || 0).toLocaleString('bn-BD')}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">বিকাশ (bKash)</span>
                <span className="font-bold text-indigo-600">
                  ৳ {balancesLoading ? '...' : (balances?.bKash || 0).toLocaleString('bn-BD')}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">নগদ (Nagad)</span>
                <span className="font-bold text-orange-600">
                  ৳ {balancesLoading ? '...' : (balances?.Nagad || 0).toLocaleString('bn-BD')}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">রকেট (Rocket)</span>
                <span className="font-bold text-purple-600">
                  ৳ {balancesLoading ? '...' : (balances?.Rocket || 0).toLocaleString('bn-BD')}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">ব্যাংক (Bank)</span>
                <span className="font-bold text-blue-600">
                  ৳ {balancesLoading ? '...' : (balances?.bank || 0).toLocaleString('bn-BD')}
                </span>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <span className="text-sm font-black">সর্বমোট ব্যালেন্স</span>
                <span className="text-lg font-black text-emerald-600">
                  ৳ {balancesLoading ? '...' : (balances?.totalBalance || 0).toLocaleString('bn-BD')}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="font-bold text-sm mb-4 flex items-center gap-2">
              <HistoryIcon size={16} className="text-blue-600" /> আগের ক্লোজিং সমূহ
            </h3>
            {historyLoading ? (
              <div className="flex justify-center py-4">
                <Loader2 className="animate-spin text-teal-600" size={20} />
              </div>
            ) : closingHistory.length === 0 ? (
              <p className="text-slate-400 text-xs text-center py-4">আগের কোনো হিস্ট্রি পাওয়া যায়নি।</p>
            ) : (
              <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
                {closingHistory.slice().reverse().map((h: any, i: number) => {
                  const dateStr = h.createdAt 
                    ? new Date(h.createdAt).toLocaleDateString('bn-BD', { day: 'numeric', month: 'short', year: 'numeric' })
                    : 'N/A';
                  
                  return (
                    <div key={h._id || i} className="flex items-center justify-between p-2 hover:bg-slate-50 dark:hover:bg-slate-850 rounded-xl transition-all cursor-pointer group">
                      <div>
                        <p className="text-[10px] font-bold text-slate-800 dark:text-slate-200">{dateStr}</p>
                        <p className="text-[9px] text-slate-400">ক্যাশ: ৳ {h.actualCash?.toLocaleString('bn-BD') || 0}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {h.discrepancy !== 0 && (
                          <span className={cn(
                            "text-[8px] font-bold px-1.5 py-0.5 rounded",
                            h.discrepancy > 0 ? "bg-blue-50 text-blue-600 dark:bg-blue-900/10" : "bg-rose-50 text-rose-600 dark:bg-rose-900/10"
                          )}>
                            গরমিল
                          </span>
                        )}
                        <ChevronRight size={14} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


