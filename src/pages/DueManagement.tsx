import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Search,
  AlertCircle,
  Clock,
  MessageSquare,
  Phone,
  ChevronRight,
  UserCheck,
  Ban,
  X,
  CreditCard,
  Wallet,
  CheckCircle2,
  DollarSign
} from 'lucide-react';
import { cn } from '../utils/cn';

const initialCustomers = [
  { id: 1, name: "রাহাত আহমেদ", phone: "০১৭১২-৩৪৫৬৭৮", totalDue: 1200, lastPaid: "২ দিন আগে", deadline: "৩ দিন পর", status: "Warning" },
  { id: 2, name: "সুমন খান", phone: "০১৮২৩-৪৫৬৭৮৯", totalDue: 350, lastPaid: "১ সপ্তাহ আগে", deadline: "আজ", status: "Critical" },
  { id: 3, name: "ফারহানা আক্তার", phone: "০১৯৩৪-৫৬৭৮৯০", totalDue: 850, lastPaid: "৫ দিন আগে", deadline: "১২ দিন পর", status: "Normal" },
  { id: 4, name: "জসিম উদ্দিন", phone: "০১৫৪৫-৬৭৮৯০১", totalDue: 2400, lastPaid: "গতকাল", deadline: "অতীত", status: "Critical" },
  { id: 5, name: "তানিয়া সুলতানা", phone: "০১৩৫৬-৭৮৯০১২", totalDue: 150, lastPaid: "৩ দিন আগে", deadline: "২০ দিন পর", status: "Normal" },
];

export default function DueManagement() {
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [payingAmount, setPayingAmount] = useState<number>(0);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const remainingDue = selectedCustomer ? Math.max(0, selectedCustomer.totalDue - payingAmount) : 0;
  const changeAmount = selectedCustomer ? Math.max(0, payingAmount - selectedCustomer.totalDue) : 0;

  const handlePayment = () => {
    setPaymentSuccess(true);
    setTimeout(() => {
      setPaymentSuccess(false);
      setSelectedCustomer(null);
      setPayingAmount(0);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">বাকি / ডিউ ব্যবস্থাপনা</h1>
          <p className="text-slate-500 text-sm mt-1">কাস্টমারদের বকেয়া ট্র্যাক করুন এবং রিমাইন্ডার পাঠান।</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-rose-50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-900/20 rounded-lg flex items-center gap-2">
            <AlertCircle className="text-rose-600" size={18} />
            <span className="text-sm font-bold text-rose-700 dark:text-rose-400">মোট বাকি: ৳ ৪৫,৬০০</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Customer List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 flex items-center gap-4 shadow-sm">
            <div className="relative flex-1 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors" size={16} />
              <input
                type="text"
                placeholder="নাম বা ফোন নম্বর দিয়ে খুঁজুন..."
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-2 pl-10 pr-4 outline-none focus:ring-1 focus:ring-teal-600/30 transition-all text-xs"
              />
            </div>
          </div>

          <div className="space-y-3">
            {initialCustomers.map((customer, i) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={customer.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-teal-500/50 transition-all shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-teal-600 font-black text-lg">
                      {customer.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-slate-800 dark:text-slate-100">{customer.name}</h4>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                        <Phone size={12} /> {customer.phone}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">মোট বাকি</p>
                    <p className="text-xl font-black text-rose-600">৳ {customer.totalDue}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-slate-400" />
                      <div>
                        <p className="text-[9px] uppercase text-slate-400 font-bold">শেষ পেমেন্ট</p>
                        <p className="text-[11px] font-bold text-slate-600 dark:text-slate-400">{customer.lastPaid}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertCircle size={14} className={cn(
                        customer.status === 'Critical' ? "text-rose-500" : "text-amber-500"
                      )} />
                      <div>
                        <p className="text-[9px] uppercase text-slate-400 font-bold">ডেডলাইন</p>
                        <p className={cn(
                          "text-[11px] font-black",
                          customer.status === 'Critical' ? "text-rose-600" : "text-amber-600"
                        )}>{customer.deadline}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setSelectedCustomer(customer)}
                      className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600 border border-emerald-100 dark:border-emerald-900/20 rounded-lg text-[11px] font-bold flex items-center gap-1.5 hover:bg-emerald-600 hover:text-white transition-all"
                    >
                      <UserCheck size={14} /> পেমেন্ট নিন
                    </button>
                    <button className="px-3 py-1.5 bg-teal-50 dark:bg-teal-900/10 text-teal-600 border border-teal-100 dark:border-teal-900/20 rounded-lg text-[11px] font-bold flex items-center gap-1.5 hover:bg-teal-600 hover:text-white transition-all">
                      <MessageSquare size={14} /> SMS পাঠান
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-rose-100 dark:border-rose-900/20 rounded-xl p-6 shadow-sm">
            <h3 className="font-bold flex items-center gap-2 text-rose-600 text-sm">
              <AlertCircle size={18} /> অতি জরুরি (Overdue)
            </h3>
            <p className="text-[11px] text-slate-500 mt-1">যাদের পেমেন্টের সময় পার হয়ে গেছে।</p>
            <div className="mt-4 space-y-3">
              {[1, 2].map(i => (
                <div key={i} className="bg-rose-50 dark:bg-rose-900/10 p-3 rounded-lg flex items-center justify-between border border-rose-100/50 dark:border-rose-900/20">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-rose-600 rounded-full animate-pulse"></div>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">জসিম উদ্দিন</span>
                  </div>
                  <span className="text-xs font-black text-rose-600">৳ ২,৪০০</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 bg-rose-600 text-white rounded-lg text-xs font-bold hover:bg-rose-700 transition-all shadow-sm shadow-rose-600/20">
              সবাইকে রিমাইন্ডার পাঠান
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-sm">SMS টেমপ্লেট</h3>
            <div className="mt-4 space-y-1">
              {[
                "বকেয়া রিমাইন্ডার - নম্র",
                "বকেয়া রিমাইন্ডার - জরুরি",
                "মাসিক স্টেটমেন্ট",
                "ঈদ অফার"
              ].map(t => (
                <button key={t} className="w-full text-left p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium transition-all flex items-center justify-between group">
                  <span className="text-slate-600 dark:text-slate-400">{t}</span>
                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-teal-600" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <AnimatePresence>
        {selectedCustomer && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden"
            >
              <button 
                onClick={() => setSelectedCustomer(null)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              {paymentSuccess ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-20 h-20 bg-teal-100 dark:bg-teal-900/30 text-teal-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={48} />
                  </div>
                  <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100">পেমেন্ট সফল!</h2>
                  <p className="text-slate-500">বকেয়া আপডেট করা হয়েছে।</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">বকেয়া পরিশোধ</h2>
                    <p className="text-slate-500 text-sm mt-1">{selectedCustomer.name} - এর হিসাব</p>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 flex justify-between items-center">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">মোট বকেয়া</p>
                      <p className="text-2xl font-black text-rose-600">৳ {selectedCustomer.totalDue}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">বাকি থাকবে</p>
                      <p className="text-xl font-black text-slate-700 dark:text-slate-200">৳ {remainingDue}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">জমা দেওয়ার পরিমাণ</label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          type="number"
                          value={payingAmount || ''}
                          onChange={(e) => setPayingAmount(Number(e.target.value))}
                          placeholder="টাকার পরিমাণ লিখুন"
                          className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-3 pl-10 pr-4 text-lg font-black text-emerald-600 outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
                        />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => setPayingAmount(selectedCustomer.totalDue)}
                        className="flex-1 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-[11px] font-bold hover:bg-teal-600 hover:text-white transition-all"
                      >
                        ফুল পেমেন্ট (৳{selectedCustomer.totalDue})
                      </button>
                      <button 
                        onClick={() => setPayingAmount(selectedCustomer.totalDue / 2)}
                        className="flex-1 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-[11px] font-bold hover:bg-teal-600 hover:text-white transition-all"
                      >
                        অর্ধেক (৳{selectedCustomer.totalDue / 2})
                      </button>
                    </div>
                  </div>

                  {changeAmount > 0 && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="p-3 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/20 rounded-xl flex justify-between items-center"
                    >
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase">ফেরতযোগ্য টাকা</span>
                      <span className="text-lg font-black text-emerald-600">৳ {changeAmount}</span>
                    </motion.div>
                  )}

                  <div className="pt-2 flex gap-3">
                    <button 
                      onClick={() => {
                        setSelectedCustomer(null);
                        setPayingAmount(0);
                      }}
                      className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-sm"
                    >
                      বাতিল
                    </button>
                    <button 
                      onClick={handlePayment}
                      className="flex-[1.5] py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/30 hover:bg-emerald-700 transition-all text-sm flex items-center justify-center gap-2"
                    >
                      <Wallet size={18} /> পেমেন্ট কনফার্ম
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

