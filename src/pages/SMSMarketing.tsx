import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Send, 
  Users, 
  Search, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  X,
  Smartphone,
  ChevronRight,
  Zap,
  Filter
} from 'lucide-react';
import { cn } from '../utils/cn';

export default function SMSMarketing() {
  const [msgType, setMsgType] = useState('single');
  const [message, setMessage] = useState('');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <MessageSquare className="text-indigo-600" size={24} /> এসএমএস মার্কেটিং
          </h1>
          <p className="text-slate-500 text-sm mt-1">কাস্টমারদের কাছে বাল্ক এসএমএস বা প্রমোশনাল মেসেজ পাঠান।</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/20 rounded-lg flex items-center gap-2">
            <Zap className="text-indigo-600" size={18} />
            <span className="text-sm font-bold text-indigo-700 dark:text-indigo-400">ব্যালেন্স: ৪৫০ এসএমএস</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Composer */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Send size={18} className="text-indigo-600" /> মেসেজ কম্পোজ করুন
            </h3>
            
            <div className="space-y-6">
              {/* Type Switcher */}
              <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit">
                <button 
                  onClick={() => setMsgType('single')}
                  className={cn(
                    "px-6 py-2 rounded-xl text-xs font-bold transition-all",
                    msgType === 'single' ? "bg-white dark:bg-slate-700 text-indigo-600 shadow-sm" : "text-slate-500"
                  )}
                >
                  একক মেসেজ
                </button>
                <button 
                  onClick={() => setMsgType('bulk')}
                  className={cn(
                    "px-6 py-2 rounded-xl text-xs font-bold transition-all",
                    msgType === 'bulk' ? "bg-white dark:bg-slate-700 text-indigo-600 shadow-sm" : "text-slate-500"
                  )}
                >
                  বাল্ক মেসেজ
                </button>
              </div>

              <div className="space-y-4">
                {msgType === 'single' ? (
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">মোবাইল নম্বর</label>
                    <input type="text" className="input-style" placeholder="০১৭১১-০০০০০০" />
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">গ্রুপ নির্বাচন করুন</label>
                    <div className="flex flex-wrap gap-2">
                      {['সব কাস্টমার (৪৫০)', 'বকেয়া কাস্টমার (১২)', 'নতুন কাস্টমার (৫)'].map(g => (
                        <button key={g} className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[10px] font-bold hover:bg-indigo-50 hover:border-indigo-200 transition-all">
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-500">আপনার মেসেজ</label>
                    <span className="text-[10px] text-slate-400 font-bold">{message.length} / ১৬০</span>
                  </div>
                  <textarea 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    className="input-style resize-none" 
                    placeholder="মেসেজটি এখানে লিখুন..."
                  />
                </div>

                <div className="pt-2">
                  <button className="w-full py-4 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-sm">
                    <Send size={18} /> মেসেজ পাঠান
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* History */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm overflow-hidden">
            <h3 className="font-bold text-sm mb-4">এসএমএস ইতিহাস</h3>
            <div className="space-y-3">
              {[
                { to: 'রহিম মিয়া', date: '১০:৩০ AM', msg: 'আপনার বকেয়া পরিশোধ করার জন্য ধন্যবাদ।', status: 'Sent' },
                { to: '১২ জন কাস্টমার', date: 'গতকাল', msg: 'নতুন ঈদ অফার! আজই আসুন হাফসা স্মার্ট সলিউশনে।', status: 'Sent' },
              ].map((h, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="w-10 h-10 bg-white dark:bg-slate-700 rounded-xl flex items-center justify-center shrink-0 shadow-sm text-indigo-600">
                    <MessageSquare size={18} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{h.to}</h4>
                      <span className="text-[10px] text-slate-400">{h.date}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">{h.msg}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Templates */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="font-bold text-sm mb-4">রেডি টেমপ্লেট</h3>
            <div className="space-y-2">
              {[
                { title: 'বকেয়া রিমাইন্ডার', icon: AlertCircle },
                { title: 'শুভেচ্ছা মেসেজ', icon: CheckCircle },
                { title: 'অফার/ডিসকাউন্ট', icon: Zap },
                { title: 'ধন্যবাদ মেসেজ', icon: UserCheck }
              ].map((t, i) => (
                <button key={i} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 flex items-center justify-center">
                      {t.icon ? <t.icon size={16} /> : <MessageSquare size={16} />}
                    </div>
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{t.title}</span>
                  </div>
                  <ChevronRight size={14} className="text-slate-300 group-hover:text-indigo-600 transition-all" />
                </button>
              ))}
            </div>
          </div>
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
          border-color: rgba(79, 70, 229, 0.5);
          box-shadow: 0 0 0 1px rgba(79, 70, 229, 0.2);
        }
      `}</style>
    </div>
  );
}

const UserCheck = ({ size, className }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <polyline points="16 11 18 13 22 9" />
  </svg>
);
