import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Store, 
  User, 
  Bell, 
  Shield, 
  Smartphone, 
  Globe, 
  Printer,
  ChevronRight,
  Save,
  Camera,
  Mail,
  Lock,
  MessageSquare
} from 'lucide-react';
import { cn } from '../utils/cn';

const settingsGroups = [
  { id: 'shop', icon: Store, label: 'দোকান প্রোফাইল', desc: 'দোকানের নাম, ঠিকানা এবং যোগাযোগের তথ্য' },
  { id: 'user', icon: User, label: 'ইউজার প্রোফাইল', desc: 'আপনার ব্যক্তিগত তথ্য ও ছবি' },
  { id: 'invoice', icon: Printer, label: 'ইনভয়েস সেটিংস', desc: 'ইনভয়েস ডিজাইন ও প্রিন্টিং প্রিফারেন্স' },
  { id: 'mobile', icon: Smartphone, label: 'মোবাইল ব্যাংকিং', desc: 'বিকাশ, নগদ ও রকেট ওয়ালেট সেটিংস' },
  { id: 'security', icon: Shield, label: 'নিরাপত্তা', desc: 'পাসওয়ার্ড ও টু-ফ্যাক্টর অথেন্টিকেশন' },
  { id: 'language', icon: Globe, label: 'ভাষা ও অঞ্চল', desc: 'কারেন্সি ও সময় সেটিংস' },
  { id: 'notif', icon: Bell, label: 'নোটিফিকেশন', desc: 'এসএমএস ও সিস্টেম অ্যালার্ট' },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState('shop');

  const renderContent = () => {
    switch (activeTab) {
      case 'shop':
        return (
          <div className="space-y-6">
            <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
              <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
                <Store size={18} className="text-teal-600" /> দোকান প্রোফাইল
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-6 mb-6">
                  <div className="relative group">
                    <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700">
                      <Store size={32} className="text-slate-400" />
                    </div>
                    <button className="absolute -bottom-2 -right-2 p-1.5 bg-teal-600 text-white rounded-lg shadow-lg">
                      <Camera size={14} />
                    </button>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">দোকানের লোগো</h4>
                    <p className="text-[11px] text-slate-400">PNG বা JPG, সর্বোচ্চ ২ মেগাবাইট</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">দোকানের নাম</label>
                    <input type="text" defaultValue="ডিজিটাল সেবা" className="input-style" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">মালিকের নাম</label>
                    <input type="text" defaultValue="মোঃ আমিন" className="input-style" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">ফোন নম্বর</label>
                    <input type="text" defaultValue="০১৭১১-২২৩৩৪৪" className="input-style" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">ইমেইল</label>
                    <input type="email" placeholder="example@mail.com" className="input-style" />
                  </div>
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">ঠিকানা</label>
                    <textarea rows={3} defaultValue="নতুন বাজার, ঢাকা-১২১২" className="input-style resize-none" />
                  </div>
                </div>
                <div className="pt-4 flex justify-end">
                  <button className="btn-primary flex items-center gap-2"><Save size={16} /> সেভ করুন</button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'user':
        return (
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm space-y-6">
            <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
              <User size={18} className="text-blue-600" /> ইউজার প্রোফাইল
            </h3>
            <div className="flex items-center gap-6 mb-6">
              <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 text-2xl font-black">আ</div>
              <div>
                <h4 className="text-sm font-bold">মোঃ আমিন</h4>
                <p className="text-[11px] text-slate-400">সিস্টেম অ্যাডমিনিস্ট্রেটর</p>
                <button className="text-xs text-blue-600 font-bold mt-1">ছবি পরিবর্তন করুন</button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">ইউজারনেম</label>
                <input type="text" defaultValue="admin_amin" className="input-style" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">ইমেইল অ্যাড্রেস</label>
                <input type="email" defaultValue="amin@example.com" className="input-style" />
              </div>
            </div>
            <div className="pt-4 flex justify-end">
              <button className="btn-primary flex items-center gap-2"><Save size={16} /> প্রোফাইল সেভ করুন</button>
            </div>
          </div>
        );
      case 'invoice':
        return (
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm space-y-6">
            <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
              <Printer size={18} className="text-indigo-600" /> ইনভয়েস সেটিংস
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <div>
                  <p className="text-sm font-bold">অটোমেটিক প্রিন্টিং</p>
                  <p className="text-xs text-slate-500">বিক্রয় সম্পন্ন হওয়ার পর অটো ইনভয়েস প্রিন্ট হবে।</p>
                </div>
                <div className="w-12 h-6 bg-teal-600 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <div>
                  <p className="text-sm font-bold">ইনভয়েসে লোগো</p>
                  <p className="text-xs text-slate-500">প্রিন্ট কপি তে দোকানের লোগো দেখাবে।</p>
                </div>
                <div className="w-12 h-6 bg-slate-200 dark:bg-slate-700 rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">ইনভয়েস ফুটার টেক্সট</label>
                <textarea rows={2} defaultValue="ধন্যবাদ, আবার আসবেন!" className="input-style resize-none" />
              </div>
            </div>
            <div className="pt-4 flex justify-end">
              <button className="btn-primary flex items-center gap-2"><Save size={16} /> সেটিংস সেভ করুন</button>
            </div>
          </div>
        );
      case 'mobile':
        return (
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm space-y-6">
            <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
              <Smartphone size={18} className="text-pink-600" /> মোবাইল ব্যাংকিং সেটিংস
            </h3>
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-pink-50/50 dark:bg-pink-900/10 rounded-2xl border border-pink-100 dark:border-pink-900/20">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-pink-700 dark:text-pink-400">বিকাশ নম্বর (Personal)</label>
                  <input type="text" defaultValue="০১৭০০-০০০০০০" className="input-style border-pink-200 focus:ring-pink-500" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-pink-700 dark:text-pink-400">বিকাশ ফি (%)</label>
                  <input type="text" defaultValue="১.৮৫" className="input-style border-pink-200 focus:ring-pink-500" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-orange-50/50 dark:bg-orange-900/10 rounded-2xl border border-orange-100 dark:border-orange-900/20">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-orange-700 dark:text-orange-400">নগদ নম্বর (Personal)</label>
                  <input type="text" defaultValue="০১৮০০-০০০০০০" className="input-style border-orange-200 focus:ring-orange-500" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-orange-700 dark:text-orange-400">নগদ ফি (%)</label>
                  <input type="text" defaultValue="১.৫০" className="input-style border-orange-200 focus:ring-orange-500" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-purple-50/50 dark:bg-purple-900/10 rounded-2xl border border-purple-100 dark:border-purple-900/20">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-purple-700 dark:text-purple-400">রকেট নম্বর (Personal)</label>
                  <input type="text" defaultValue="০১৯০০-০০০০০০" className="input-style border-purple-200 focus:ring-purple-500" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-purple-700 dark:text-purple-400">রকেট ফি (%)</label>
                  <input type="text" defaultValue="১.৮০" className="input-style border-purple-200 focus:ring-purple-500" />
                </div>
              </div>
            </div>
            <div className="pt-4 flex justify-end">
              <button className="btn-primary flex items-center gap-2"><Save size={16} /> ওয়ালেট আপডেট করুন</button>
            </div>
          </div>
        );
      case 'security':
        return (
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm space-y-6">
            <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
              <Shield size={18} className="text-rose-600" /> নিরাপত্তা সেটিংস
            </h3>
            <div className="space-y-4 max-w-md">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">বর্তমান পাসওয়ার্ড</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input type="password" placeholder="••••••••" className="input-style pl-10" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">নতুন পাসওয়ার্ড</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input type="password" placeholder="••••••••" className="input-style pl-10" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">নতুন পাসওয়ার্ড নিশ্চিত করুন</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input type="password" placeholder="••••••••" className="input-style pl-10" />
                </div>
              </div>
            </div>
            <div className="pt-4 flex justify-start">
              <button className="px-6 py-2 bg-rose-600 text-white rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-rose-700 transition-all">
                পাসওয়ার্ড পরিবর্তন করুন
              </button>
            </div>
          </div>
        );
      case 'language':
        return (
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm space-y-6">
            <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
              <Globe size={18} className="text-emerald-600" /> ভাষা ও অঞ্চল
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">সিস্টেম ভাষা</label>
                <select className="input-style">
                  <option value="bn">বাংলা (Bengali)</option>
                  <option value="en">English</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">কারেন্সি সিম্বল</label>
                <select className="input-style">
                  <option value="bdt">৳ (BDT)</option>
                  <option value="usd">$ (USD)</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">সময় ফরম্যাট</label>
                <select className="input-style">
                  <option value="12">12-Hour (12:00 PM)</option>
                  <option value="24">24-Hour (24:00)</option>
                </select>
              </div>
            </div>
            <div className="pt-4 flex justify-end">
              <button className="btn-primary flex items-center gap-2"><Save size={16} /> আপডেট করুন</button>
            </div>
          </div>
        );
      case 'notif':
        return (
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm space-y-6">
            <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
              <Bell size={18} className="text-amber-600" /> নোটিফিকেশন সেটিংস
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <div>
                  <p className="text-sm font-bold">এসএমএস অ্যালার্ট</p>
                  <p className="text-xs text-slate-500">প্রতিটি বিক্রয়ের পর কাস্টমারকে এসএমএস পাঠানো হবে।</p>
                </div>
                <div className="w-12 h-6 bg-slate-200 dark:bg-slate-700 rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <div>
                  <p className="text-sm font-bold">স্টক অ্যালার্ট</p>
                  <p className="text-xs text-slate-500">পণ্য শেষ হয়ে গেলে আপনাকে জানানো হবে।</p>
                </div>
                <div className="w-12 h-6 bg-teal-600 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <div>
                  <p className="text-sm font-bold">ডেইলি রিপোর্ট ইমেইল</p>
                  <p className="text-xs text-slate-500">প্রতিদিন রাত ১০টায় বিক্রয় রিপোর্ট ইমেইল করা হবে।</p>
                </div>
                <div className="w-12 h-6 bg-slate-200 dark:bg-slate-700 rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="pt-4 flex justify-end">
              <button className="btn-primary flex items-center gap-2"><Save size={16} /> সেটিংস সেভ করুন</button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="max-w-5xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">সেটিংস</h1>
        <p className="text-slate-500 text-sm mt-1">সিস্টেম এবং শপ কনফিগারেশন আপডেট করুন।</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Navigation Sidebar */}
        <div className="space-y-2">
          {settingsGroups.map((group) => (
            <button
              key={group.id}
              onClick={() => setActiveTab(group.id)}
              className={cn(
                "w-full flex items-center gap-4 p-4 rounded-2xl transition-all text-left group",
                activeTab === group.id 
                  ? "bg-teal-600 text-white shadow-lg shadow-teal-600/20" 
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                activeTab === group.id ? "bg-white/20" : "bg-slate-100 dark:bg-slate-800"
              )}>
                <group.icon size={20} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">{group.label}</p>
                <p className={cn(
                  "text-[10px] truncate",
                  activeTab === group.id ? "text-teal-10" : "text-slate-400"
                )}>{group.desc}</p>
              </div>
              <ChevronRight size={16} className={cn("transition-transform", activeTab === group.id ? "translate-x-1" : "opacity-30")} />
            </button>
          ))}
        </div>

        {/* Settings Form */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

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
        .btn-primary {
          background-color: #0d9488;
          color: white;
          padding: 0.625rem 1.5rem;
          border-radius: 0.75rem;
          font-size: 0.875rem;
          font-weight: 700;
          transition: all 0.2s;
          box-shadow: 0 4px 6px -1px rgba(13, 148, 136, 0.2);
        }
        .btn-primary:hover {
          background-color: #0f766e;
          transform: translateY(-1px);
        }
      `}</style>
    </div>
  );
}

