import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Search,
  UserPlus,
  Phone,
  MapPin,
  CreditCard,
  X,
  Eye,
  Edit2,
  Mail,
  FileText,
  Upload,
  Trash2
} from 'lucide-react';
import { cn } from '../utils/cn';
import {
  useGetCustomersQuery,
  useCreateCustomerMutation,
  useUpdateCustomerMutation,
  useDeleteCustomerMutation
} from '../store/apiSlice';

export default function Customers() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<any>(null);

  // Picture upload references
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    photo: '',
    nid: '',
    birthCertificate: '',
    address: '',
    due: 0
  });

  // RTK Queries & Mutations
  const { data: customers = [], isLoading } = useGetCustomersQuery({
    searchTerm: searchQuery || undefined
  });

  const [createCustomer, { isLoading: isCreating }] = useCreateCustomerMutation();
  const [updateCustomer, { isLoading: isUpdating }] = useUpdateCustomerMutation();
  const [deleteCustomer] = useDeleteCustomerMutation();

  // Summary statistics
  const totalDueAmount = customers.reduce((sum, c) => sum + (c.due || 0), 0);
  const customersWithDue = customers.filter(c => c.due > 0).length;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'due' ? Number(value) : value
    }));
  };

  // Convert uploaded file to base64
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        setFormData(prev => ({
          ...prev,
          photo: base64String
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeSelectedImage = () => {
    setImagePreview(null);
    setFormData(prev => ({ ...prev, photo: '' }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleOpenAdd = () => {
    setEditingCustomer(null);
    setImagePreview(null);
    setFormData({
      name: '',
      email: '',
      mobile: '',
      photo: '',
      nid: '',
      birthCertificate: '',
      address: '',
      due: 0
    });
    setShowAddModal(true);
  };

  const handleOpenEdit = (customer: any) => {
    setEditingCustomer(customer);
    setImagePreview(customer.photo !== 'N/A' ? customer.photo : null);
    setFormData({
      name: customer.name,
      email: customer.email === 'N/A' ? '' : customer.email,
      mobile: customer.mobile,
      photo: customer.photo === 'N/A' ? '' : customer.photo,
      nid: customer.nid === 'N/A' ? '' : customer.nid,
      birthCertificate: customer.birthCertificate === 'N/A' ? '' : customer.birthCertificate,
      address: customer.address === 'N/A' ? '' : customer.address,
      due: customer.due || 0
    });
    setShowAddModal(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.mobile || !formData.address) {
      alert('আবশ্যিক ফিল্ডগুলো পূরণ করুন।');
      return;
    }

    try {
      if (editingCustomer) {
        await updateCustomer({ id: editingCustomer._id, ...formData }).unwrap();
        alert('কাস্টমার সফলভাবে আপডেট করা হয়েছে!');
      } else {
        await createCustomer(formData).unwrap();
        alert('কাস্টমার সফলভাবে যোগ করা হয়েছে!');
      }
      handleCloseModal();
    } catch (err: any) {
      console.error(err);
      alert(err.data?.message || 'কাস্টমার সংরক্ষণ করতে সমস্যা হয়েছে।');
    }
  };

  const handleDeleteCustomer = async (id: string) => {
    if (!window.confirm('আপনি কি নিশ্চিত যে কাস্টমারটি মুছতে চান?')) return;
    try {
      await deleteCustomer(id).unwrap();
      alert('কাস্টমার সফলভাবে মুছে ফেলা হয়েছে!');
    } catch (err: any) {
      console.error(err);
      alert(err.data?.message || 'কাস্টমার ডিলিট করতে ব্যর্থ হয়েছে।');
    }
  };

  const handleCloseModal = () => {
    setShowAddModal(false);
    setEditingCustomer(null);
    setImagePreview(null);
    setFormData({
      name: '',
      email: '',
      mobile: '',
      photo: '',
      nid: '',
      birthCertificate: '',
      address: '',
      due: 0
    });
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            কাস্টমার তালিকা
          </h1>
          <p className="text-slate-500 text-sm mt-1">আপনার দোকানের সকল কাস্টমারদের ডাটাবেজ এবং বর্তমান বাকির হিসাব।</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 bg-teal-600 text-white rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/25 w-fit cursor-pointer"
        >
          <UserPlus size={16} /> নতুন কাস্টমার যোগ করুন
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-xl flex items-center justify-center">
            <Users size={22} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">মোট কাস্টমার</p>
            <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">{customers.length} জন</h3>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 bg-rose-50 dark:bg-rose-900/20 text-rose-600 rounded-xl flex items-center justify-center">
            <CreditCard size={22} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">বাকি থাকা কাস্টমার</p>
            <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">{customersWithDue} জন</h3>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 rounded-xl flex items-center justify-center">
            <span className="text-xl font-bold">৳</span>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">সর্বমোট বাকি</p>
            <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">৳ {totalDueAmount.toLocaleString('bn-BD')}</h3>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative group max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors" size={18} />
          <input
            type="text"
            placeholder="নাম বা মোবাইল নম্বর দিয়ে খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 pl-10 pr-4 focus:ring-1 focus:ring-teal-600/30 outline-none transition-all text-sm"
          />
        </div>
      </div>

      {/* Customer Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="text-center py-10 text-slate-400 text-xs">ডাটা লোড হচ্ছে...</div>
          ) : customers.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/70 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">কাস্টমার ইনফো</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">ঠিকানা</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">এনআইডি / জন্ম নিবন্ধন</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">মোট বাকি</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {customers.map((customer, i) => (
                  <motion.tr
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.02 }}
                    key={customer._id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {customer.photo && customer.photo !== 'N/A' ? (
                          <img
                            src={customer.photo}
                            alt={customer.name}
                            className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-teal-100 dark:bg-teal-900/30 text-teal-600 flex items-center justify-center font-bold text-sm">
                            {customer.name.charAt(0)}
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{customer.name}</p>
                          <div className="space-y-0.5 mt-0.5">
                            <p className="text-[11px] text-slate-500 flex items-center gap-1">
                              <Phone size={10} /> {customer.mobile}
                            </p>
                            {customer.email && customer.email !== 'N/A' && (
                              <p className="text-[10px] text-slate-400 flex items-center gap-1">
                                <Mail size={10} /> {customer.email}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1 max-w-[200px] truncate">
                        <MapPin size={12} className="text-slate-300 shrink-0" /> {customer.address}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        {customer.nid && customer.nid !== 'N/A' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-medium rounded">
                            NID: {customer.nid}
                          </span>
                        )}
                        {customer.birthCertificate && customer.birthCertificate !== 'N/A' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-medium rounded ml-1">
                            BCN: {customer.birthCertificate}
                          </span>
                        )}
                        {(!customer.nid || customer.nid === 'N/A') && (!customer.birthCertificate || customer.birthCertificate === 'N/A') && (
                          <span className="text-xs text-slate-400">-</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <p className={cn(
                        "text-sm font-black",
                        customer.due > 0 ? "text-rose-600" : "text-emerald-600"
                      )}>
                        ৳ {customer.due || 0}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedCustomer(customer)}
                          className="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900/20 rounded-lg transition-all cursor-pointer"
                          title="বিস্তারিত দেখুন"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => handleOpenEdit(customer)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all cursor-pointer"
                          title="এডিট করুন"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteCustomer(customer._id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-all cursor-pointer"
                          title="মুছে ফেলুন"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs">কোনো কাস্টমার পাওয়া যায়নি।</div>
          )}
        </div>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedCustomer && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full shadow-2xl relative overflow-hidden border border-slate-100 dark:border-slate-800"
            >
              <div className="h-28 bg-gradient-to-r from-teal-500 to-emerald-600 relative">
                <button
                  onClick={() => setSelectedCustomer(null)}
                  className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/35 text-white backdrop-blur-md rounded-full transition-colors z-10"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="px-6 pb-6 relative">
                <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-14 mb-5">
                  <div className="relative shrink-0">
                    {selectedCustomer.photo && selectedCustomer.photo !== 'N/A' ? (
                      <img
                        src={selectedCustomer.photo}
                        alt={selectedCustomer.name}
                        className="w-28 h-28 rounded-3xl object-cover border-4 border-white dark:border-slate-900 shadow-xl"
                      />
                    ) : (
                      <div className="w-28 h-28 rounded-3xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center text-4xl font-black border-4 border-white dark:border-slate-900 shadow-xl">
                        {selectedCustomer.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="pt-2 sm:pt-0">
                    <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight leading-none">
                      {selectedCustomer.name}
                    </h2>
                    <p className="text-teal-600 dark:text-teal-400 font-bold text-sm mt-1.5 flex items-center gap-1">
                      <Phone size={14} /> {selectedCustomer.mobile}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">কাস্টমার স্ট্যাটাস</p>
                    <span className={cn(
                      "inline-flex px-2.5 py-1 text-xs font-bold rounded-lg",
                      selectedCustomer.due > 0
                        ? "bg-rose-50 dark:bg-rose-950/30 text-rose-600"
                        : "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600"
                    )}>
                      {selectedCustomer.due > 0 ? "বাকি আছে" : "পরিশোধিত"}
                    </span>
                  </div>
                  <div className={cn(
                    "p-4 rounded-2xl border transition-all",
                    selectedCustomer.due > 0
                      ? "bg-rose-50/50 dark:bg-rose-950/10 border-rose-100 dark:border-rose-950/20"
                      : "bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-100 dark:border-emerald-950/20"
                  )}>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">মোট বাকির পরিমাণ</p>
                    <p className={cn(
                      "text-xl font-black",
                      selectedCustomer.due > 0 ? "text-rose-600" : "text-emerald-600"
                    )}>
                      ৳ {selectedCustomer.due || 0}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">ব্যক্তিগত ও যোগাযোগ তথ্য</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 bg-slate-50/50 dark:bg-slate-800/20 rounded-xl border border-slate-100 dark:border-slate-800 flex gap-3 items-center min-w-0">
                      <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-400 shrink-0">
                        <Mail size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[9px] font-bold text-slate-400 uppercase">ইমেইল</p>
                        <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold truncate">
                          {selectedCustomer.email && selectedCustomer.email !== 'N/A' ? selectedCustomer.email : 'নেই'}
                        </p>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50/50 dark:bg-slate-800/20 rounded-xl border border-slate-100 dark:border-slate-800 flex gap-3 items-center min-w-0">
                      <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-400 shrink-0">
                        <FileText size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[9px] font-bold text-slate-400 uppercase">NID (এনআইডি)</p>
                        <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold truncate">
                          {selectedCustomer.nid && selectedCustomer.nid !== 'N/A' ? selectedCustomer.nid : 'নেই'}
                        </p>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50/50 dark:bg-slate-800/20 rounded-xl border border-slate-100 dark:border-slate-800 flex gap-3 items-center min-w-0">
                      <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-400 shrink-0">
                        <FileText size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[9px] font-bold text-slate-400 uppercase">জন্ম নিবন্ধন</p>
                        <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold truncate">
                          {selectedCustomer.birthCertificate && selectedCustomer.birthCertificate !== 'N/A' ? selectedCustomer.birthCertificate : 'নেই'}
                        </p>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50/50 dark:bg-slate-800/20 rounded-xl border border-slate-100 dark:border-slate-800 flex gap-3 items-center min-w-0">
                      <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-400 shrink-0">
                        <Phone size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[9px] font-bold text-slate-400 uppercase">মোবাইল</p>
                        <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold truncate">{selectedCustomer.mobile}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 bg-slate-50/50 dark:bg-slate-800/20 rounded-xl border border-slate-100 dark:border-slate-800 flex gap-3">
                    <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-400 shrink-0 h-fit">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-slate-400 uppercase">ঠিকানা</p>
                      <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold mt-0.5 leading-relaxed">
                        {selectedCustomer.address}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-5 border-t border-slate-100 dark:border-slate-800 flex gap-3">
                  <button
                    onClick={() => setSelectedCustomer(null)}
                    className="flex-1 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl shadow-lg transition-all text-xs cursor-pointer"
                  >
                    বন্ধ করুন
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add / Edit Customer Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl relative my-8"
            >
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div>
                  <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
                    {editingCustomer ? 'কাস্টমার তথ্য সংশোধন করুন' : 'নতুন কাস্টমার যোগ করুন'}
                  </h2>
                  <p className="text-slate-500 text-sm mt-1">কাস্টমারের তথ্যগুলো ডেটাবেজের রিকোয়ারমেন্ট অনুযায়ী পূরণ করুন।</p>
                </div>

                {/* ছবি সিলেক্ট করার সেকশন */}
                <div className="space-y-1.5 flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50/55 dark:bg-slate-800/30">
                  <span className="text-xs font-bold text-slate-500 self-start">কাস্টমারের ছবি</span>

                  {imagePreview ? (
                    <div className="relative w-24 h-24 mt-2">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-full rounded-2xl object-cover border border-slate-200 dark:border-slate-700"
                      />
                      <button
                        type="button"
                        onClick={removeSelectedImage}
                        className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 shadow-md transition-colors"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center gap-1.5 py-4 cursor-pointer w-full">
                      <div className="w-10 h-10 bg-teal-50 dark:bg-teal-900/20 text-teal-600 rounded-full flex items-center justify-center">
                        <Upload size={18} />
                      </div>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        ডিভাইস থেকে ছবি আপলোড করতে ক্লিক করুন
                      </span>
                      <span className="text-[10px] text-slate-400">PNG, JPG বা JPEG (অনূর্ধ্ব ২MB)</span>
                      <input
                        type="file"
                        ref={fileInputRef}
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-500">কাস্টমারের নাম *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="যেমন: রহিম মিয়া"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 text-sm outline-none focus:ring-1 focus:ring-teal-600/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">মোবাইল নম্বর *</label>
                    <input
                      type="text"
                      name="mobile"
                      required
                      placeholder="০১৭১১-২২৩৩৪৪"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 text-sm outline-none focus:ring-1 focus:ring-teal-600/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">ইমেইল (ঐচ্ছিক)</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="example@mail.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 text-sm outline-none focus:ring-1 focus:ring-teal-600/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">জাতীয় পরিচয়পত্র / NID (ঐচ্ছিক)</label>
                    <input
                      type="text"
                      name="nid"
                      placeholder="১২৩৪৫৬৭৮৯০"
                      value={formData.nid}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 text-sm outline-none focus:ring-1 focus:ring-teal-600/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">জন্ম নিবন্ধন নম্বর (ঐচ্ছিক)</label>
                    <input
                      type="text"
                      name="birthCertificate"
                      placeholder="১৭ ডিজিটের নম্বর"
                      value={formData.birthCertificate}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 text-sm outline-none focus:ring-1 focus:ring-teal-600/50"
                    />
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-500">প্রারম্ভিক বকেয়া (ঐচ্ছিক)</label>
                    <input
                      type="number"
                      name="due"
                      placeholder="0.00"
                      disabled={!!editingCustomer} // Can only set initial due when creating
                      value={formData.due || ''}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 text-sm outline-none focus:ring-1 focus:ring-teal-600/50 disabled:opacity-50"
                    />
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-slate-500">ঠিকানা *</label>
                    <textarea
                      name="address"
                      required
                      rows={2}
                      placeholder="গ্রাম, ইউনিয়ন, থানা, জেলা"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 text-sm outline-none focus:ring-1 focus:ring-teal-600/50 resize-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 transition-all text-sm cursor-pointer"
                  >
                    বাতিল
                  </button>
                  <button
                    type="submit"
                    disabled={isCreating || isUpdating}
                    className="flex-1 py-3 bg-teal-600 text-white font-bold rounded-xl shadow-lg hover:bg-teal-700 transition-all text-sm cursor-pointer flex items-center justify-center"
                  >
                    {(isCreating || isUpdating) ? 'সংরক্ষণ হচ্ছে...' : 'সংরক্ষণ করুন'}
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
          border-color: rgba(13, 148, 136, 0.5);
          box-shadow: 0 0 0 1px rgba(13, 148, 136, 0.2);
        }
      `}</style>
    </div>
  );
}