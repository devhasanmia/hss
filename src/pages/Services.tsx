import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wrench, 
  Search, 
  Plus, 
  Scissors, 
  Copy, 
  Printer, 
  Scan, 
  Smartphone,
  X,
  Edit2,
  Trash2,
  DollarSign,
  Loader2
} from 'lucide-react';
import { cn } from '../utils/cn';
import { 
  useGetServicesQuery,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation
} from '../store/apiSlice';

const getLocalCategory = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('ফটোকপি') || n.includes('প্রিন্ট') || n.includes('প্যারেন্ট') || n.includes('কালার') || n.includes('কপি') || n.includes('print') || n.includes('copy')) {
    return 'Printing';
  }
  if (n.includes('ছবি') || n.includes('ফটো') || n.includes('ক্যামেরা') || n.includes('photo') || n.includes('pic') || n.includes('পাসপোর্ট')) {
    return 'Photography';
  }
  if (n.includes('স্ক্যান') || n.includes('scan') || n.includes('মেল') || n.includes('কম্পিউটার') || n.includes('digital') || n.includes('স্ক্যানিং') || n.includes('অনলাইন')) {
    return 'Digital';
  }
  if (n.includes('মোবাইল') || n.includes('রিচার্জ') || n.includes('mobile') || n.includes('recharge') || n.includes('ফ্লেক্সি') || n.includes('বিকাশ') || n.includes('নগদ')) {
    return 'Mobile';
  }
  return 'Other';
};

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Printing': return Printer;
    case 'Photography': return Scissors;
    case 'Digital': return Scan;
    case 'Mobile': return Smartphone;
    default: return Wrench;
  }
};

const getCategoryNameBengali = (category: string) => {
  switch (category) {
    case 'Printing': return 'প্রিন্টিং';
    case 'Photography': return 'ফটোগ্রাফি';
    case 'Digital': return 'ডিজিটাল সার্ভিস';
    case 'Mobile': return 'মোবাইল ব্যাংকিং/রিচার্জ';
    default: return 'অন্যান্য';
  }
};

export default function Services() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('সবগুলো');
  
  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingService, setEditingService] = useState<any>(null);
  
  // Form states
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  // RTK Queries
  const { data: services = [], isLoading, isError } = useGetServicesQuery({
    searchTerm: searchQuery || undefined
  });
  
  const [createService, { isLoading: isCreating }] = useCreateServiceMutation();
  const [updateService, { isLoading: isUpdating }] = useUpdateServiceMutation();
  const [deleteService, { isLoading: isDeleting }] = useDeleteServiceMutation();

  const handleOpenAddModal = () => {
    setEditingService(null);
    setName('');
    setPrice('');
    setShowAddModal(true);
  };

  const handleOpenEditModal = (service: any) => {
    setEditingService(service);
    setName(service.name);
    setPrice(service.price.toString());
    setShowAddModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price) {
      alert('সবগুলো প্রয়োজনীয় তথ্য পূরণ করুন।');
      return;
    }

    try {
      if (editingService) {
        await updateService({
          id: editingService._id,
          name,
          price: Number(price)
        }).unwrap();
      } else {
        await createService({
          name,
          price: Number(price)
        }).unwrap();
      }
      setShowAddModal(false);
      setName('');
      setPrice('');
      setEditingService(null);
    } catch (err: any) {
      alert(err?.data?.message || 'সার্ভিস সংরক্ষণ করতে সমস্যা হয়েছে।');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('আপনি কি নিশ্চিত যে এই সার্ভিসটি মুছে ফেলতে চান?')) {
      try {
        await deleteService(id).unwrap();
      } catch (err: any) {
        alert(err?.data?.message || 'সার্ভিসটি মুছতে ব্যর্থ হয়েছে।');
      }
    }
  };

  // Filter services by category locally
  const filteredServices = services.filter((service: any) => {
    if (activeCategory === 'সবগুলো') return true;
    return getLocalCategory(service.name) === activeCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Wrench className="text-teal-600" size={24} /> সার্ভিস ও প্রাইজ লিস্ট
          </h1>
          <p className="text-slate-500 text-sm mt-1">আপনার দোকানের সকল সার্ভিসের রেট চার্ট।</p>
        </div>
        <button 
          onClick={handleOpenAddModal}
          className="px-4 py-2 bg-teal-600 text-white rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-teal-700 transition-all shadow-sm shadow-teal-600/20 w-fit"
        >
          <Plus size={16} /> নতুন সার্ভিস যোগ করুন
        </button>
      </div>

      {/* Search and Category Tabs */}
      <div className="flex flex-col gap-4">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text"
            placeholder="সার্ভিসের নাম দিয়ে খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:border-teal-500 text-slate-800 dark:text-slate-100"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['সবগুলো', 'Printing', 'Photography', 'Digital', 'Mobile', 'Other'].map((cat) => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all",
                activeCategory === cat 
                  ? "bg-teal-600 text-white" 
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:border-slate-300 dark:hover:border-slate-700"
              )}
            >
              {cat === 'সবগুলো' ? 'সবগুলো' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid or Loading/Error States */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <Loader2 className="animate-spin text-teal-600" size={40} />
          <p className="text-slate-500 text-sm">সার্ভিস লিস্ট লোড হচ্ছে...</p>
        </div>
      ) : isError ? (
        <div className="text-center py-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
          <p className="text-rose-500 font-medium">সার্ভিস ডাটা লোড করতে সমস্যা হয়েছে। দয়া করে আবার চেষ্টা করুন।</p>
        </div>
      ) : filteredServices.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
          <p className="text-slate-500">কোনো সার্ভিস পাওয়া যায়নি।</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredServices.map((service: any, i: number) => {
            const category = getLocalCategory(service.name);
            const Icon = getCategoryIcon(category);
            return (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                key={service._id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 hover:border-teal-500 transition-all group shadow-sm relative"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 bg-teal-50 dark:bg-teal-900/20 text-teal-600 rounded-xl flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => handleOpenEditModal(service)}
                      className="p-1.5 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="সম্পাদনা করুন"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button 
                      onClick={() => handleDelete(service._id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="মুছে ফেলুন"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <h3 className="font-bold text-slate-800 dark:text-slate-100 min-h-[48px] line-clamp-2">{service.name}</h3>
                <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-1">
                  {getCategoryNameBengali(category)}
                </p>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">মূল্য</p>
                    <p className="text-xl font-black text-teal-600">৳ {service.price}</p>
                  </div>
                  <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-500 font-bold">প্রতি কপি / কাজ</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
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
                  <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
                    {editingService ? 'সার্ভিস সংশোধন করুন' : 'নতুন সার্ভিস যোগ করুন'}
                  </h2>
                  <p className="text-slate-500 text-sm mt-1">সার্ভিসের নাম এবং মূল্য নির্ধারণ করুন।</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">সার্ভিসের নাম</label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input-style" 
                      placeholder="যেমন: রঙিন ফটোকপি" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">মূল্য (৳)</label>
                    <input 
                      type="number" 
                      required
                      min="0"
                      step="any"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="input-style" 
                      placeholder="0.00" 
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setShowAddModal(false)} 
                    className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-sm"
                  >
                    বাতিল
                  </button>
                  <button 
                    type="submit"
                    disabled={isCreating || isUpdating}
                    className="flex-1 py-3 bg-teal-600 text-white font-bold rounded-xl shadow-lg shadow-teal-600/30 hover:bg-teal-700 transition-all text-sm flex items-center justify-center gap-2"
                  >
                    {(isCreating || isUpdating) && <Loader2 className="animate-spin" size={16} />}
                    সংরক্ষণ করুন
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

