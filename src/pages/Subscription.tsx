import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Shield, Crown, Star, ArrowRight, CreditCard, Sparkles } from 'lucide-react';
import { cn } from '../utils/cn';

const plans = [
  {
    name: 'বেসিক (Basic)',
    price: '৳ ৫০০',
    duration: '/ মাস',
    description: 'ছোট দোকানের জন্য আদর্শ সমাধান।',
    features: [
      '৫০০টি পণ্য স্টক লিমিট',
      'প্রতিদিন ১০০টি ইনভয়েস',
      'বেসিক রিপোর্ট',
      'এসএমএস নোটিফিকেশন (সীমিত)',
      '১ জন ইউজার এক্সেস'
    ],
    color: 'text-slate-600',
    bg: 'bg-slate-50',
    border: 'border-slate-200',
    button: 'bg-slate-900 hover:bg-slate-800 text-white',
    icon: Shield,
    isCurrent: false
  },
  {
    name: 'প্রো (Pro)',
    price: '৳ ১,৫০০',
    duration: '/ মাস',
    description: 'বড় দোকানের জন্য প্রফেশনাল ফিচারসমূহ।',
    features: [
      'আনলিমিটেড পণ্য স্টক',
      'আনলিমিটেড ইনভয়েস',
      'অ্যাডভান্সড সেলস রিপোর্ট',
      'ফুল এসএমএস মার্কেটিং সাপোর্ট',
      '৫ জন ইউজার এক্সেস',
      'মোবাইল ব্যাংকিং ইন্টিগ্রেশন'
    ],
    color: 'text-indigo-600',
    bg: 'bg-indigo-50/50',
    border: 'border-indigo-200',
    button: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200',
    icon: Zap,
    popular: true,
    isCurrent: true
  },
  {
    name: 'এন্টারপ্রাইজ (Enterprise)',
    price: '৳ ৪,০০০',
    duration: '/ মাস',
    description: 'একাধিক ব্রাঞ্চ এবং কাস্টম সলিউশনের জন্য।',
    features: [
      'একাধিক ব্রাঞ্চ সাপোর্ট',
      'কাস্টম ডোমেইন কানেকশন',
      'প্রিমিয়াম ডেডিকেটেড সাপোর্ট',
      'আনলিমিটেড ইউজার',
      'ডাটা ব্যাকআপ ও রিস্টোর',
      'পার্সোনালাইজড মোবাইল অ্যাপ'
    ],
    color: 'text-amber-600',
    bg: 'bg-amber-50/50',
    border: 'border-amber-200',
    button: 'bg-amber-600 hover:bg-amber-700 text-white shadow-lg shadow-amber-200',
    icon: Crown,
    isCurrent: false
  }
];

export default function Subscription() {
  return (
    <div className="min-h-screen bg-slate-50/50 -mt-8 -mx-4 md:-mx-8 p-4 md:p-8 space-y-12 font-sans transition-colors duration-500 dark:bg-slate-950">
      
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-widest"
        >
          <Sparkles size={14} /> সাবস্ক্রিপশন ম্যানেজমেন্ট
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight"
        >
          আপনার ব্যবসার জন্য সঠিক <br /> <span className="text-indigo-600">প্যাকেজ</span> বেছে নিন
        </motion.h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg">
          হাফসা স্মার্ট সলিউশন আপনার ব্যবসাকে পরবর্তী ধাপে নিয়ে যেতে সাহায্য করবে। আপনার প্রয়োজন অনুযায়ী প্যাকেজ আপগ্রেড করুন যেকোনো সময়।
        </p>
      </div>

      {/* Current Plan Indicator */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200/60 dark:border-slate-800 p-8 shadow-sm flex flex-col md:flex-row items-center gap-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
        
        <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-indigo-200 shrink-0 relative z-10">
          <Star size={32} fill="currentColor" />
        </div>
        
        <div className="flex-1 space-y-2 text-center md:text-left relative z-10">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">বর্তমানে ব্যবহৃত প্যাকেজ</p>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">প্রো (Pro Plan)</h2>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-1.5"><Check size={16} className="text-emerald-500" /> রিনিউয়াল ডেট: ১৫ জুন, ২০২৬</span>
            <span className="flex items-center gap-1.5"><Check size={16} className="text-emerald-500" /> বিলিং মোড: মাসিক</span>
          </div>
        </div>

        <div className="shrink-0 relative z-10">
          <button className="px-8 py-4 bg-slate-900 dark:bg-slate-800 text-white rounded-2xl text-sm font-bold hover:bg-slate-800 transition-all flex items-center gap-2">
            বিলিং ডিটেইলস <CreditCard size={18} />
          </button>
        </div>
      </motion.div>

      {/* Plans Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "relative bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border transition-all hover:shadow-xl hover:-translate-y-2 group",
              plan.border,
              plan.popular ? "ring-4 ring-indigo-600/10" : ""
            )}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-lg">
                সেরা পছন্দ (Popular)
              </div>
            )}

            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div className={cn("p-4 rounded-3xl", plan.bg, plan.color)}>
                  <plan.icon size={28} />
                </div>
                {plan.isCurrent && (
                  <span className="bg-emerald-500/10 text-emerald-600 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl border border-emerald-500/20">
                    Active
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">{plan.name}</h3>
                <p className="text-sm text-slate-500 mt-1">{plan.description}</p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-slate-900 dark:text-white leading-none tracking-tight">{plan.price}</span>
                <span className="text-slate-400 font-bold">{plan.duration}</span>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-50 dark:border-slate-800">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <div className="mt-1 bg-emerald-50 dark:bg-emerald-900/20 rounded-full p-0.5 shrink-0">
                      <Check size={12} className="text-emerald-500" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={cn(
                "w-full py-5 rounded-[1.5rem] text-sm font-black transition-all flex items-center justify-center gap-2 mt-4",
                plan.isCurrent ? "bg-emerald-50 text-emerald-600 cursor-default" : plan.button
              )}>
                {plan.isCurrent ? 'বর্তমানে ব্যবহার করছেন' : 'প্যাকেজটি বেছে নিন'} 
                {!plan.isCurrent && <ArrowRight size={18} />}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* FAQ / Info Section */}
      <div className="max-w-4xl mx-auto bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden">
        <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h3 className="text-2xl font-black">যেকোনো জিজ্ঞাসা?</h3>
            <p className="text-slate-400 text-sm">
              প্যাকেজ নিয়ে কোনো কনফিউশন থাকলে আমাদের সাথে সরাসরি কথা বলুন। আমাদের সাপোর্ট টিম আপনাকে সাহায্য করতে প্রস্তুত।
            </p>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-white text-slate-900 rounded-xl text-xs font-black hover:bg-slate-100 transition-all">কল করুন</button>
              <button className="px-6 py-3 bg-white/10 text-white rounded-xl text-xs font-black hover:bg-white/20 transition-all">হোয়াটসঅ্যাপ</button>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
                <Star size={20} fill="currentColor" />
              </div>
              <div>
                <p className="text-xs font-bold text-indigo-400">Trusted By</p>
                <p className="text-lg font-black">৫০০+ ব্যবসা প্রতিষ্ঠান</p>
              </div>
            </div>
            <p className="text-xs text-slate-400">সারা বাংলাদেশের ক্ষুদ্র ও মাঝারি ব্যবসায়ীদের প্রথম পছন্দ হাফসা স্মার্ট সলিউশন।</p>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=Hind+Siliguri:wght@400;500;600;700&display=swap');
      `}</style>
    </div>
  );
}
