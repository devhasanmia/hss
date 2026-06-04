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
  Filter,
  Loader2
} from 'lucide-react';
import { cn } from '../utils/cn';
import { 
  useGetCustomersQuery,
  useGetSMSHistoryQuery,
  useGetSMSTemplatesQuery,
  useSendSMSMutation
} from '../store/apiSlice';

const defaultTemplates = [
  { title: 'বকেয়া রিমাইন্ডার', message: 'প্রিয় গ্রাহক, আপনার বকেয়া বিলটি পরিশোধ করার জন্য বিনীত অনুরোধ করা হচ্ছে। হাফসা স্মার্ট সলিউশন।', icon: AlertCircle },
  { title: 'শুভেচ্ছা মেসেজ', message: 'হাফসা স্মার্ট সলিউশন এর পক্ষ থেকে আপনাকে জানাই শুভকামনা! আমাদের সেবা গ্রহণ করার জন্য ধন্যবাদ।', icon: CheckCircle },
  { title: 'অফার/ডিসকাউন্ট', message: 'বিশেষ অফার! আজই আমাদের শপে আসুন এবং আকর্ষণীয় ছাড়ের সুবিধা নিন। হাফসা স্মার্ট সলিউশন।', icon: Zap },
  { title: 'ধন্যবাদ মেসেজ', message: 'আপনার কেনাকাটার জন্য ধন্যবাদ। আমাদের সাথে থাকার জন্য আমরা কৃতজ্ঞ। হাফসা স্মার্ট সলিউশন।', icon: CheckCircle }
];

export default function SMSMarketing() {
  const [msgType, setMsgType] = useState<'single' | 'bulk'>('single');
  const [singlePhone, setSinglePhone] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<'all' | 'due' | 'new'>('all');
  const [message, setMessage] = useState('');

  // RTK Queries & Mutations
  const { data: customers = [] } = useGetCustomersQuery();
  const { data: serverTemplates = [], isLoading: templatesLoading } = useGetSMSTemplatesQuery();
  const { data: smsHistory = [], isLoading: historyLoading } = useGetSMSHistoryQuery();
  const [sendSMS, { isLoading: isSending }] = useSendSMSMutation();

  // Filter recipient numbers based on selected group
  const dueCustomers = (customers || []).filter(c => (c.due || 0) > 0);
  const newCustomers = (customers || []).slice(-5); // last 5 registered customers as proxy for new

  const getRecipients = () => {
    if (msgType === 'single') {
      return singlePhone ? [singlePhone] : [];
    }
    switch (selectedGroup) {
      case 'all':
        return (customers || []).map(c => c.mobile).filter(Boolean);
      case 'due':
        return dueCustomers.map(c => c.mobile).filter(Boolean);
      case 'new':
        return newCustomers.map(c => c.mobile).filter(Boolean);
      default:
        return [];
    }
  };

  const recipients = getRecipients();

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (recipients.length === 0) {
      alert('দয়া করে অন্তত একটি সচল মোবাইল নম্বর বা গ্রুপ নির্বাচন করুন।');
      return;
    }
    if (!message) {
      alert('মেসেজের বিবরণ ফাঁকা রাখা যাবে না।');
      return;
    }

    try {
      await sendSMS({
        to: msgType === 'single' ? singlePhone : recipients,
        message
      }).unwrap();

      alert('এসএমএস সফলভাবে পাঠানো হয়েছে!');
      if (msgType === 'single') {
        setSinglePhone('');
      }
      setMessage('');
    } catch (err: any) {
      alert(err?.data?.message || 'এসএমএস পাঠাতে সমস্যা হয়েছে।');
    }
  };

  const handleApplyTemplate = (tplMsg: string) => {
    setMessage(tplMsg || '');
  };

  const displayTemplates = Array.isArray(serverTemplates) && serverTemplates.length > 0 
    ? serverTemplates.map((t: any) => ({
        title: t.title || '',
        message: t.content || t.message || '',
        icon: (t.title?.includes('বকেয়া') || t.title?.toLowerCase().includes('due'))
          ? AlertCircle 
          : (t.title?.includes('অফার') || t.title?.toLowerCase().includes('promo')) 
            ? Zap 
            : CheckCircle
      }))
    : defaultTemplates;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <MessageSquare className="text-indigo-600" size={24} /> এসএমএস MARKETING
          </h1>
          <p className="text-slate-500 text-sm mt-1">কাস্টমারদের কাছে বাল্ক এসএমএস বা প্রমোশনাল মেসেজ পাঠান।</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/20 rounded-lg flex items-center gap-2">
            <Zap className="text-indigo-600" size={18} />
            <span className="text-sm font-bold text-indigo-700 dark:text-indigo-400">
              সচল কাস্টমার: {customers?.length || 0} জন
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Composer */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSend} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Send size={18} className="text-indigo-600" /> মেসেজ কম্পোজ করুন
            </h3>
            
            <div className="space-y-6">
              {/* Type Switcher */}
              <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl w-fit">
                <button 
                  type="button"
                  onClick={() => setMsgType('single')}
                  className={cn(
                    "px-6 py-2 rounded-xl text-xs font-bold transition-all",
                    msgType === 'single' ? "bg-white dark:bg-slate-700 text-indigo-600 shadow-sm" : "text-slate-500"
                  )}
                >
                  একক মেসেজ
                </button>
                <button 
                  type="button"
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
                    <input 
                      type="text" 
                      required
                      value={singlePhone}
                      onChange={(e) => setSinglePhone(e.target.value)}
                      className="input-style" 
                      placeholder="০১৭১১০০০০০০" 
                    />
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">গ্রুপ নির্বাচন করুন</label>
                    <div className="flex flex-wrap gap-2">
                      <button 
                        type="button"
                        onClick={() => setSelectedGroup('all')}
                        className={cn(
                          "px-3 py-1.5 border rounded-lg text-[10px] font-bold transition-all",
                          selectedGroup === 'all' 
                            ? "bg-indigo-50 border-indigo-300 text-indigo-600 dark:bg-indigo-900/20" 
                            : "bg-slate-50 border-slate-200 dark:bg-slate-850 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100"
                        )}
                      >
                        সব কাস্টমার ({customers?.length || 0})
                      </button>
                      <button 
                        type="button"
                        onClick={() => setSelectedGroup('due')}
                        className={cn(
                          "px-3 py-1.5 border rounded-lg text-[10px] font-bold transition-all",
                          selectedGroup === 'due' 
                            ? "bg-indigo-50 border-indigo-300 text-indigo-600 dark:bg-indigo-900/20" 
                            : "bg-slate-50 border-slate-200 dark:bg-slate-850 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100"
                        )}
                      >
                        বকেয়া কাস্টমার ({dueCustomers?.length || 0})
                      </button>
                      <button 
                        type="button"
                        onClick={() => setSelectedGroup('new')}
                        className={cn(
                          "px-3 py-1.5 border rounded-lg text-[10px] font-bold transition-all",
                          selectedGroup === 'new' 
                            ? "bg-indigo-50 border-indigo-300 text-indigo-600 dark:bg-indigo-900/20" 
                            : "bg-slate-50 border-slate-200 dark:bg-slate-850 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100"
                        )}
                      >
                        নতুন কাস্টমার ({newCustomers?.length || 0})
                      </button>
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-500">আপনার মেসেজ</label>
                    <span className="text-[10px] text-slate-400 font-bold">{message?.length || 0} / ১৬০</span>
                  </div>
                  <textarea 
                    value={message || ''}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    className="input-style resize-none" 
                    placeholder="মেসেজটি এখানে লিখুন বা ডান পাশের টেমপ্লেট থেকে সিলেক্ট করুন..."
                    required
                  />
                </div>

                <div className="pt-2">
                  <button 
                    type="submit"
                    disabled={isSending}
                    className="w-full py-4 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-sm"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="animate-spin" size={18} /> পাঠানো হচ্ছে...
                      </>
                    ) : (
                      <>
                        <Send size={18} /> মেসেজ পাঠান ({recipients?.length || 0} জন)
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>

          {/* History */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm overflow-hidden">
            <h3 className="font-bold text-sm mb-4">এসএমএস ইতিহাস</h3>
            {historyLoading ? (
              <div className="flex justify-center py-6">
                <Loader2 className="animate-spin text-indigo-600" size={24} />
              </div>
            ) : (smsHistory || []).length === 0 ? (
              <p className="text-slate-400 text-xs text-center py-6">কোনো মেসেজ পাঠানোর ইতিহাস পাওয়া যায়নি।</p>
            ) : (
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                {(smsHistory || []).map((h: any, i: number) => {
                  const targetLabel = Array.isArray(h.to) 
                    ? `${h.to.length} জন কাস্টমার` 
                    : h.to;
                  const dateStr = h.createdAt 
                    ? new Date(h.createdAt).toLocaleDateString('bn-BD', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' })
                    : 'N/A';

                  return (
                    <div key={h._id || i} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-55 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-850">
                      <div className="w-10 h-10 bg-white dark:bg-slate-700 rounded-xl flex items-center justify-center shrink-0 shadow-sm text-indigo-600">
                        <MessageSquare size={18} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{targetLabel}</h4>
                          <span className="text-[10px] text-slate-400 shrink-0">{dateStr}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{h.message}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Templates */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="font-bold text-sm mb-4">রেডি টেমপ্লেট</h3>
            {templatesLoading ? (
              <div className="flex justify-center py-4">
                <Loader2 className="animate-spin text-indigo-600" size={20} />
              </div>
            ) : (
              <div className="space-y-2">
                {displayTemplates.map((t, i) => (
                  <button 
                    key={i} 
                    type="button"
                    onClick={() => handleApplyTemplate(t.message)}
                    className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group text-left border border-transparent hover:border-slate-200 dark:hover:border-slate-750"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 flex items-center justify-center shrink-0">
                        {t.icon ? <t.icon size={16} /> : <MessageSquare size={16} />}
                      </div>
                      <div className="truncate">
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{t.title}</p>
                        <p className="text-[10px] text-slate-400 truncate max-w-[150px]">{t.message}</p>
                      </div>
                    </div>
                    <ChevronRight size={14} className="text-slate-300 group-hover:text-indigo-600 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            )}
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
