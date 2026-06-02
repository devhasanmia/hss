import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useRegisterShopMutation } from '../store/apiSlice';
import { useAppDispatch } from '../store/hooks';
import { setCredentials } from '../store/authSlice';
import { Store, User, Phone, Lock, UserPlus, AlertCircle, MapPin } from 'lucide-react';
import { cn } from '../utils/cn';

export default function Register() {
  const [shopName, setShopName] = useState('');
  const [shopAddress, setShopAddress] = useState('');
  const [shopMobile, setShopMobile] = useState('');
  const [adminName, setAdminName] = useState('');
  const [adminPhone, setAdminPhone] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [registerShop, { isLoading }] = useRegisterShopMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!shopName || !shopAddress || !shopMobile || !adminName || !adminPhone || !adminPassword) {
      setErrorMsg('সবগুলো ফিল্ড সঠিকভাবে পূরণ করুন।');
      return;
    }

    try {
      const payload = {
        shopName,
        shopAddress,
        shopMobile,
        adminName,
        adminPhone,
        adminPassword
      };
      
      // Call register
      await registerShop(payload).unwrap();
      
      alert('রেজিস্ট্রেশন সফল হয়েছে! অনুগ্রহ করে তৈরি করা ফোন এবং পাসওয়ার্ড দিয়ে লগইন করুন।');
      navigate('/login');
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.data?.message || 'রেজিস্ট্রেশন করতে ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-[2rem] p-8 shadow-2xl relative my-8"
      >
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mx-auto shadow-lg shadow-indigo-600/30 mb-4">
            <Store size={32} />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">নতুন শপ রেজিস্টার করুন</h2>
          <p className="text-slate-400 text-xs mt-1.5">হাফসা স্মার্ট সলিউশনে আপনার দোকানের জন্য একটি অ্যাকাউন্ট খুলুন</p>
        </div>

        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center gap-3 text-rose-400 text-xs font-semibold"
          >
            <AlertCircle size={16} className="shrink-0" />
            <span>{errorMsg}</span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-3 p-4 bg-slate-950/40 rounded-2xl border border-slate-800/60">
            <h3 className="text-xs font-black text-teal-400 uppercase tracking-widest">দোকানের তথ্য</h3>
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400">দোকানের নাম</label>
              <div className="relative">
                <Store className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input
                  type="text"
                  required
                  placeholder="যেমন: হাফসা স্মার্ট শপ"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 focus:border-teal-500 text-white rounded-xl py-2.5 pl-12 pr-4 text-xs outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400">দোকানের মোবাইল নম্বর</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input
                  type="text"
                  required
                  placeholder="যেমন: 01700000000"
                  value={shopMobile}
                  onChange={(e) => setShopMobile(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 focus:border-teal-500 text-white rounded-xl py-2.5 pl-12 pr-4 text-xs outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400">দোকানের ঠিকানা</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-4 text-slate-500" size={16} />
                <textarea
                  required
                  rows={2}
                  placeholder="যেমন: চন্দ্রপুর, গুরুদাসপুর, নাটোর"
                  value={shopAddress}
                  onChange={(e) => setShopAddress(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 focus:border-teal-500 text-white rounded-xl py-2.5 pl-12 pr-4 text-xs outline-none transition-all resize-none"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3 p-4 bg-slate-950/40 rounded-2xl border border-slate-800/60">
            <h3 className="text-xs font-black text-indigo-400 uppercase tracking-widest">এডমিন তথ্য</h3>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400">এডমিন নাম</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input
                  type="text"
                  required
                  placeholder="যেমন: হাসান মিয়া"
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 focus:border-indigo-500 text-white rounded-xl py-2.5 pl-12 pr-4 text-xs outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400">এডমিন মোবাইল নম্বর (লগইন ফোন নম্বর)</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input
                  type="text"
                  required
                  placeholder="যেমন: 01711111111"
                  value={adminPhone}
                  onChange={(e) => setAdminPhone(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 focus:border-indigo-500 text-white rounded-xl py-2.5 pl-12 pr-4 text-xs outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400">এডমিন পাসওয়ার্ড</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input
                  type="password"
                  required
                  placeholder="পাসওয়ার্ড লিখুন"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 focus:border-indigo-500 text-white rounded-xl py-2.5 pl-12 pr-4 text-xs outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={cn(
              "w-full py-3.5 bg-teal-600 text-white font-bold rounded-xl shadow-lg shadow-teal-600/25 hover:bg-teal-700 transition-all flex items-center justify-center gap-2 text-sm mt-6",
              isLoading && "opacity-75 cursor-wait"
            )}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <UserPlus size={18} /> শপ ও একাউন্ট তৈরি করুন
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center border-t border-slate-800/60 pt-4">
          <p className="text-xs text-slate-400">
            ইতিমধ্যে একাউন্ট তৈরি করা আছে?{' '}
            <Link to="/login" className="text-teal-400 font-bold hover:underline">
              লগইন করুন
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
