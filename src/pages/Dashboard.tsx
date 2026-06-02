import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  ShoppingCart,
  Plus,
  Receipt,
  Smartphone,
  ChevronRight,
  Bell,
  Wallet,
  Activity,
  ArrowRight,
  CreditCard,
  ArrowUp,
  ArrowDown,
  Target,
  Package
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { cn } from '../utils/cn';
import {
  useGetDashboardStatsQuery,
  useGetChartDataQuery,
  useGetCashBalancesQuery,
  useGetCashLedgerQuery
} from '../store/apiSlice';
import { useAppSelector } from '../store/hooks';

const quickActions = [
  { icon: ShoppingCart, label: "নতুন বিক্রয়", path: "/pos", color: "bg-indigo-600", shadow: "shadow-indigo-200" },
  { icon: Plus, label: "পণ্য যোগ", path: "/products", color: "bg-emerald-600", shadow: "shadow-emerald-200" },
  { icon: Smartphone, label: "রিচার্জ", path: "/mobile-banking", color: "bg-violet-600", shadow: "shadow-violet-200" },
  { icon: Receipt, label: "খরচ", path: "/expenses", color: "bg-rose-600", shadow: "shadow-rose-200" },
];

export default function Dashboard() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch API data
  const { data: stats, isLoading: statsLoading } = useGetDashboardStatsQuery(undefined, { pollingInterval: 30000 });
  const { data: chartDataRaw, isLoading: chartLoading } = useGetChartDataQuery({ groupBy: 'day' });
  const { data: balances, isLoading: balancesLoading } = useGetCashBalancesQuery();
  const { data: ledger, isLoading: ledgerLoading } = useGetCashLedgerQuery();

  const user = useAppSelector((state) => state.auth.user);

  // KPIs
  const kpis = [
    { 
      label: "আজকের বিক্রয়", 
      value: stats ? `৳ ${stats.todaySales.toLocaleString('bn-BD')}` : "৳ ০", 
      change: stats ? `${stats.salesTrendPercentage >= 0 ? '+' : ''}${stats.salesTrendPercentage}%` : "0%", 
      trend: stats && stats.salesTrendPercentage > 0 ? "up" : stats && stats.salesTrendPercentage < 0 ? "down" : "neutral", 
      icon: ShoppingCart, 
      color: "text-indigo-600", 
      bg: "bg-indigo-50" 
    },
    { 
      label: "আজকের খরচ", 
      value: stats ? `৳ ${stats.todayExpenses.toLocaleString('bn-BD')}` : "৳ ০", 
      change: "Steady", 
      trend: "neutral", 
      icon: Receipt, 
      color: "text-rose-600", 
      bg: "bg-rose-50" 
    },
    { 
      label: "আজকের লাভ", 
      value: stats ? `৳ ${stats.todayProfit.toLocaleString('bn-BD')}` : "৳ ০", 
      change: "Steady", 
      trend: "neutral", 
      icon: TrendingUp, 
      color: "text-emerald-600", 
      bg: "bg-emerald-50" 
    },
    { 
      label: "ক্যাশ ইন হ্যান্ড", 
      value: balances ? `৳ ${balances.cash.toLocaleString('bn-BD')}` : "৳ ০", 
      change: "Steady", 
      trend: "neutral", 
      icon: Wallet, 
      color: "text-amber-600", 
      bg: "bg-amber-50" 
    },
  ];

  // Format Chart Data
  const chartData = chartDataRaw?.map(item => ({
    name: item.date,
    sales: item.sales,
    expense: item.expenses
  })) || [];

  // Recent Activity from CashBook Ledger
  const recentActivities = ledger ? ledger.slice(0, 4).map((item: any) => {
    const isCredit = (item.credit || 0) > 0;
    const amountVal = isCredit ? (item.credit || 0) : (item.debit || 0);
    const amount = `${isCredit ? '+' : '-'} ৳ ${amountVal.toLocaleString('bn-BD')}`;
    const title = item.description || 'লেনদেন';
    
    let type = 'sale';
    let bg = 'bg-indigo-50 text-indigo-600';
    let icon = Wallet;

    const descLower = title.toLowerCase();
    if (descLower.includes('purchase') || descLower.includes('ক্রয়') || descLower.includes('পণ্য') || descLower.includes('সাপ্লায়ার')) {
      type = 'purchase';
      bg = 'bg-teal-50 text-teal-600';
      icon = Package;
    } else if (descLower.includes('sale') || descLower.includes('বিক্রয়') || descLower.includes('pos') || descLower.includes('চেকআউট')) {
      type = 'sale';
      bg = 'bg-indigo-50 text-indigo-600';
      icon = ShoppingCart;
    } else if (descLower.includes('ভাড়া') || descLower.includes('rent') || descLower.includes('বিল') || descLower.includes('electricity') || descLower.includes('internet') || descLower.includes('বেতন') || descLower.includes('salary') || descLower.includes('খরচ')) {
      type = 'expense';
      bg = 'bg-rose-50 text-rose-600';
      icon = Receipt;
    } else if (descLower.includes('মোবাইল') || descLower.includes('banking') || descLower.includes('বিকাশ') || descLower.includes('নগদ') || descLower.includes('রকেট')) {
      type = 'banking';
      bg = 'bg-violet-50 text-violet-600';
      icon = Smartphone;
    }

    // Time formatting
    const itemDate = new Date(item.createdAt);
    const timeStr = isNaN(itemDate.getTime()) 
      ? 'কিছুক্ষণ আগে' 
      : itemDate.toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' });

    return {
      type,
      title,
      amount,
      time: timeStr,
      icon,
      bg
    };
  }) : [];

  // Sales Goal Calculation
  const dailySalesGoal = 50000;
  const currentSales = stats?.todaySales || 0;
  const goalPercentage = Math.min(100, Math.round((currentSales / dailySalesGoal) * 100));
  const remainingSales = Math.max(0, dailySalesGoal - currentSales);

  return (
    <div className="min-h-screen bg-slate-50/50 -mt-8 -mx-4 md:-mx-8 p-4 md:p-8 space-y-8 font-sans transition-colors duration-500 dark:bg-slate-950">

      {/* Elegant Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight"
          >
            ড্যাশবোর্ড <span className="text-slate-400 font-normal">/ হাফসা স্মার্ট সলিউশন</span>
          </motion.h1>
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
            সিস্টেম বর্তমানে সচল আছে • {time.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col items-end mr-2">
            <p className="text-xl font-bold text-slate-800 dark:text-white font-mono leading-none">
              {time.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </p>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Live Server Time</p>
          </div>
          <button className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 transition-all shadow-sm">
            <Bell size={20} />
          </button>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200 dark:shadow-none">
            {user?.name ? user.name.charAt(0) : 'H'}
          </div>
        </div>
      </div>

      {/* Loading States */}
      {(statsLoading || balancesLoading) && (
        <div className="text-center py-4 text-xs font-bold text-teal-600 animate-pulse">
          সার্ভার থেকে লেটেস্ট ডাটা লোড হচ্ছে...
        </div>
      )}

      {/* KPI Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex justify-between items-start">
              <div className={cn("p-3 rounded-2xl", kpi.bg, kpi.color)}>
                <kpi.icon size={22} />
              </div>
              <div className={cn(
                "flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-lg",
                kpi.trend === 'up' ? "bg-emerald-50 text-emerald-600" :
                  kpi.trend === 'down' ? "bg-rose-50 text-rose-600" :
                    "bg-slate-50 text-slate-500"
              )}>
                {kpi.trend === 'up' ? <ArrowUp size={12} /> : kpi.trend === 'down' ? <ArrowDown size={12} /> : null}
                {kpi.change}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{kpi.label}</p>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1 tracking-tight">{kpi.value}</h3>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-50 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">রিপোর্ট দেখুন</span>
              <ChevronRight size={14} className="text-slate-300" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Sales Chart Container */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200/60 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">বিক্রয় ও খরচের বিশ্লেষণ</h3>
                <p className="text-sm text-slate-400 mt-1">দৈনিক কর্মদক্ষতা পর্যবেক্ষণ</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold rounded-xl border border-slate-100 dark:border-slate-700 hover:bg-slate-100 transition-all">
                  সাত দিন
                </button>
              </div>
            </div>

            <div className="h-[350px] w-full">
              {chartLoading ? (
                <div className="h-full flex items-center justify-center text-xs text-slate-400">চার্ট লোড হচ্ছে...</div>
              ) : chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-slate-800" />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }}
                      dy={10}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '16px',
                        border: 'none',
                        boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                        fontSize: '12px',
                        fontWeight: '700'
                      }}
                      cursor={{ stroke: '#e2e8f0', strokeWidth: 2 }}
                    />
                    <Area
                      type="monotone"
                      dataKey="sales"
                      stroke="#4f46e5"
                      strokeWidth={4}
                      fillOpacity={1}
                      fill="url(#chartGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-slate-400">কোনো বিক্রয় রেকর্ড পাওয়া যায়নি।</div>
              )}
            </div>
          </div>

          {/* Quick Actions Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {quickActions.map((action, i) => (
              <Link
                key={action.label}
                to={action.path}
                className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex flex-col items-center gap-3 transition-all hover:-translate-y-1 hover:shadow-md group text-center"
              >
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white transition-all group-hover:scale-110 shadow-lg", action.color, action.shadow)}>
                  <action.icon size={24} />
                </div>
                <span className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-tight">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Sidebar Activity & Notifications */}
        <div className="space-y-8">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200/60 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black text-slate-900 dark:text-white">সাম্প্রতিক কার্যক্রম</h3>
              <Activity size={20} className="text-indigo-500" />
            </div>

            <div className="space-y-6">
              {ledgerLoading ? (
                <div className="text-xs text-slate-400">কার্যক্রম লোড হচ্ছে...</div>
              ) : recentActivities.length > 0 ? (
                recentActivities.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group cursor-pointer">
                    <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all group-hover:bg-slate-100 dark:group-hover:bg-slate-800", item.bg)}>
                      <item.icon size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="text-sm font-bold text-slate-800 dark:text-white truncate">{item.title}</h4>
                        <span className={cn(
                          "text-xs font-black shrink-0",
                          item.amount.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'
                        )}>{item.amount}</span>
                      </div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase mt-1 tracking-tighter">{item.time}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-400 text-center">কোনো আর্থিক লেনদেন রেকর্ড করা হয়নি।</div>
              )}
            </div>

            <Link to="/cash" className="w-full mt-8 py-4 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-2xl text-xs font-black hover:bg-slate-100 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2">
              সব অ্যাক্টিভিটি দেখুন <ArrowRight size={14} />
            </Link>
          </div>

          {/* Mini Goal Card */}
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 rounded-[2.5rem] text-white shadow-xl shadow-indigo-200 dark:shadow-none relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700"></div>
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-black uppercase tracking-widest opacity-70">আজকের বিক্রয় টার্গেট</p>
                <Target size={18} />
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-black tracking-tighter">৳ {currentSales.toLocaleString('bn-BD')} / <span className="opacity-50">৳ ৫০,০০০</span></p>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-all duration-1000" 
                    style={{ width: `${goalPercentage}%` }}
                  ></div>
                </div>
              </div>
              <p className="text-xs font-medium opacity-80">
                লক্ষ্যমাত্রার {goalPercentage}% অর্জিত হয়েছে। 
                {remainingSales > 0 
                  ? ` আজ আরও ৳ ${remainingSales.toLocaleString('bn-BD')} বিক্রয় প্রয়োজন।` 
                  : " অভিনন্দন! আজকের টার্গেট অর্জিত হয়েছে।"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=Hind+Siliguri:wght@400;500;600;700&display=swap');
        
        .dashboard-container {
          font-family: 'Inter', 'Hind Siliguri', sans-serif;
        }

        ::-webkit-scrollbar {
          width: 5px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .dark ::-webkit-scrollbar-thumb {
          background: #1e293b;
        }
      `}</style>
    </div>
  );
}
