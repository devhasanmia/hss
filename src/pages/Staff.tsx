import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Plus, 
  Phone, 
  Calendar, 
  DollarSign,
  X,
  MoreVertical,
  Search
} from 'lucide-react';
import { cn } from '../utils/cn';
import { 
  useGetStaffQuery, 
  useCreateStaffMutation 
} from '../store/apiSlice';

const roleMap: { [key: string]: string } = {
  'ADMIN': 'অ্যাডমিন',
  'SALES_ASSISTANT': 'সেলস অ্যাসিস্ট্যান্ট',
  'OPERATOR': 'কম্পিউটার অপারেটর'
};

const englishRoles: { [key: string]: string } = {
  'অ্যাডমিন': 'ADMIN',
  'সেলস অ্যাসিস্ট্যান্ট': 'SALES_ASSISTANT',
  'কম্পিউটার অপারেটর': 'OPERATOR'
};

export default function Staff() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [role, setRole] = useState('SALES_ASSISTANT');
  const [phone, setPhone] = useState('');
  const [salary, setSalary] = useState('');
  const [password, setPassword] = useState('');

  // RTK Queries & Mutations
  const { data: staffList = [], isLoading } = useGetStaffQuery();
  const [createStaff, { isLoading: isCreating }] = useCreateStaffMutation();

  const filteredStaff = staffList.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !salary || !password) {
      alert('সবগুলো ফিল্ড সঠিকভাবে পূরণ করুন।');
      return;
    }

    try {
      const payload = {
        name,
        phone,
        password,
        role,
        salary: Number(salary),
        joinDate: new Date().toISOString()
      };

      await createStaff(payload).unwrap();
      alert('নতুন স্টাফ সদস্য সফলভাবে যোগ করা হয়েছে!');
      setShowAddModal(false);
      setName('');
      setPhone('');
      setSalary('');
      setPassword('');
      setRole('SALES_ASSISTANT');
    } catch (err: any) {
      console.error(err);
      alert(err.data?.message || 'স্টাফ সদস্য যোগ করতে ব্যর্থ হয়েছে।');
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Users className="text-orange-600" size={24} /> স্টাফ ব্যবস্থাপনা
          </h1>
          <p className="text-slate-500 text-sm mt-1">দোকানের কর্মচারীদের তথ্য ও বেতন পরিচালনা করুন।</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-orange-600 text-white rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-orange-700 transition-all shadow-sm shadow-orange-600/20 w-fit cursor-pointer"
        >
          <Plus size={16} /> নতুন স্টাফ যোগ করুন
        </button>
      </div>

      {/* Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 flex items-center shadow-sm">
        <div className="relative group flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-600 transition-colors" size={16} />
          <input 
            type="text" 
            placeholder="স্টাফের নাম দিয়ে খুঁজুন..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-2 pl-10 pr-4 outline-none focus:ring-1 focus:ring-orange-600/30 transition-all text-xs"
          />
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="text-center py-10 text-slate-400 text-xs col-span-full">স্টাফ তালিকা লোড হচ্ছে...</div>
        ) : filteredStaff.length > 0 ? (
          filteredStaff.map((s, i) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              key={s._id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-orange-500/5 rounded-full blur-2xl group-hover:bg-orange-500/10 transition-colors"></div>

              <div className="flex items-start justify-between relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-2xl flex items-center justify-center text-xl font-black shadow-inner">
                    {s.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-black text-slate-800 dark:text-slate-100">{s.name}</h3>
                    <p className="text-xs text-orange-600 font-bold">{roleMap[s.role] || s.role}</p>
                  </div>
                </div>
                <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
                  <MoreVertical size={18} />
                </button>
              </div>

              <div className="mt-6 space-y-4 relative z-10">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                    <Phone size={14} className="text-slate-400" />
                  </div>
                  <span className="font-bold">{s.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                    <DollarSign size={14} className="text-slate-400" />
                  </div>
                  <span className="font-bold">মাসিক বেতন: <span className="text-slate-800 dark:text-slate-200">৳ {s.salary}</span></span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                    <Calendar size={14} className="text-slate-400" />
                  </div>
                  <span>যোগদান: {s.joinDate ? new Date(s.joinDate).toLocaleDateString('bn-BD') : 'N/A'}</span>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-10 text-slate-400 text-xs col-span-full">কোনো স্টাফ পাওয়া যায়নি।</div>
        )}

        {/* Add Staff Card */}
        <button 
          onClick={() => setShowAddModal(true)}
          className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex flex-col items-center justify-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all text-slate-400 hover:text-orange-600 hover:border-orange-600/50 cursor-pointer min-h-[220px]"
        >
          <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
            <Plus size={24} />
          </div>
          <span className="font-bold text-sm">নতুন স্টাফ যুক্ত করুন</span>
        </button>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden"
            >
              <button 
                onClick={() => setShowAddModal(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">নতুন স্টাফ তথ্য</h2>
                  <p className="text-slate-500 text-sm mt-1">কর্মচারীর ব্যক্তিগত তথ্যগুলো সঠিকভাবে প্রদান করুন।</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">নাম *</label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input-style" 
                      placeholder="স্টাফের নাম" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">পদবী (Role) *</label>
                    <select 
                      value={role} 
                      onChange={(e) => setRole(e.target.value)}
                      className="input-style cursor-pointer text-xs"
                    >
                      <option value="SALES_ASSISTANT">সেলস অ্যাসিস্ট্যান্ট (SALES_ASSISTANT)</option>
                      <option value="OPERATOR">কম্পিউটার অপারেটর (OPERATOR)</option>
                      <option value="ADMIN">অ্যাডমিন (ADMIN)</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">মোবাইল *</label>
                      <input 
                        type="text" 
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="input-style text-xs" 
                        placeholder="০১৭১১-০০০০০০" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">বেতন (Salary) *</label>
                      <input 
                        type="number" 
                        required
                        value={salary}
                        onChange={(e) => setSalary(e.target.value)}
                        className="input-style text-xs" 
                        placeholder="0" 
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">পাসওয়ার্ড (লগইন পাসওয়ার্ড) *</label>
                    <input 
                      type="password" 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="input-style" 
                      placeholder="••••••••" 
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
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
                    className="flex-1 py-3 bg-orange-600 text-white font-bold rounded-xl shadow-lg hover:bg-orange-700 transition-all text-sm cursor-pointer flex items-center justify-center"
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
          border-color: rgba(234, 88, 12, 0.5);
          box-shadow: 0 0 0 1px rgba(234, 88, 12, 0.2);
        }
      `}</style>
    </div>
  );
}
