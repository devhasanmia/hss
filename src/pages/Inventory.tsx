import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  AlertTriangle,
  ArrowUpDown,
  Edit,
  Trash2,
  Eye,
  X
} from 'lucide-react';
import { cn } from '../utils/cn';
import { 
  useGetProductsQuery, 
  useCreateProductMutation, 
  useUpdateProductMutation, 
  useDeleteProductMutation 
} from '../store/apiSlice';

const categoryMap: { [key: string]: string } = {
  'STATIONERY': 'স্টেশনারি',
  'PRINTING': 'প্রিন্টিং',
  'PHOTOGRAPHY': 'ফটোগ্রাফি',
  'LAMINATION': 'ল্যামিনেশন',
  'OTHERS': 'অন্যান্য'
};

const englishCategoryMap: { [key: string]: string } = {
  'স্টেশনারি': 'STATIONERY',
  'প্রিন্টিং': 'PRINTING',
  'ফটোগ্রাফি': 'PHOTOGRAPHY',
  'ল্যামিনেশন': 'LAMINATION',
  'অন্যান্য': 'OTHERS'
};

export default function Inventory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('সব');
  const [sortBy, setSortBy] = useState('name');
  
  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [showDeleteModal, setShowDeleteModal] = useState<any>(null);

  // Form states
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState('STATIONERY');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');
  const [stock, setStock] = useState('');
  const [minStock, setMinStock] = useState('');

  // RTK Queries
  const { data: products = [], isLoading, refetch } = useGetProductsQuery({
    searchTerm: searchTerm || undefined,
    category: activeCategory !== 'সব' ? englishCategoryMap[activeCategory] : undefined
  });

  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setName('');
    setSku('HSS-' + Math.floor(1000 + Math.random() * 9000));
    setCategory('STATIONERY');
    setPurchasePrice('');
    setSellingPrice('');
    setStock('');
    setMinStock('5');
    setShowAddModal(true);
  };

  const handleOpenEditModal = (product: any) => {
    setEditingProduct(product);
    setName(product.name);
    setSku(product.sku || '');
    setCategory(product.category || 'STATIONERY');
    setPurchasePrice(product.purchasePrice?.toString() || '');
    setSellingPrice(product.sellingPrice?.toString() || '');
    setStock(product.stock?.toString() || '0');
    setMinStock(product.minStock?.toString() || '5');
    setShowAddModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !purchasePrice || !sellingPrice || !stock) {
      alert('সবগুলো প্রয়োজনীয় তথ্য পূরণ করুন।');
      return;
    }

    const payload = {
      name,
      sku,
      category,
      purchasePrice: Number(purchasePrice),
      sellingPrice: Number(sellingPrice),
      stock: Number(stock),
      minStock: Number(minStock || 5)
    };

    try {
      if (editingProduct) {
        await updateProduct({ id: editingProduct._id, ...payload }).unwrap();
        alert('পণ্য সফলভাবে আপডেট করা হয়েছে!');
      } else {
        await createProduct(payload).unwrap();
        alert('পণ্য সফলভাবে যোগ করা হয়েছে!');
      }
      setShowAddModal(false);
    } catch (err: any) {
      console.error(err);
      alert(err.data?.message || 'পণ্য সংরক্ষণ করতে ব্যর্থ হয়েছে।');
    }
  };

  const handleDelete = async () => {
    if (!showDeleteModal) return;
    try {
      await deleteProduct(showDeleteModal._id).unwrap();
      alert('পণ্য সফলভাবে মুছে ফেলা হয়েছে!');
      setShowDeleteModal(null);
    } catch (err: any) {
      console.error(err);
      alert(err.data?.message || 'পণ্য মুছতে ব্যর্থ হয়েছে।');
    }
  };

  // Stats summaries
  const lowStockCount = products.filter(p => p.stock <= (p.minStock || 5)).length;
  const outOfStockCount = products.filter(p => p.stock === 0).length;
  const totalCategories = Object.keys(categoryMap).length;

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">পণ্য ব্যবস্থাপনা</h1>
          <p className="text-slate-500 text-sm mt-1">আপনার পণ্যের স্টক এবং দাম পরিচালনা করুন।</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer">
            <Download size={16} /> এক্সপোর্ট
          </button>
          <button 
            onClick={handleOpenAddModal}
            className="px-4 py-2 bg-teal-600 text-white rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-teal-700 transition-all shadow-sm shadow-teal-600/20 cursor-pointer"
          >
            <Plus size={16} /> নতুন পণ্য যোগ করুন
          </button>
        </div>
      </div>

      {/* Stock Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div 
          whileHover={{ y: -2 }}
          className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center gap-4 shadow-sm"
        >
          <div className="w-12 h-12 bg-rose-50 dark:bg-rose-900/10 rounded-xl flex items-center justify-center text-rose-600">
            <AlertTriangle size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">কম স্টক আইটেম</p>
            <h3 className="text-xl font-bold">{lowStockCount}</h3>
          </div>
        </motion.div>
        <motion.div 
          whileHover={{ y: -2 }}
          className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center gap-4 shadow-sm"
        >
          <div className="w-12 h-12 bg-amber-50 dark:bg-amber-900/10 rounded-xl flex items-center justify-center text-amber-600">
            <Package size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">স্টক আউট</p>
            <h3 className="text-xl font-bold">{outOfStockCount}</h3>
          </div>
        </motion.div>
        <motion.div 
          whileHover={{ y: -2 }}
          className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center gap-4 shadow-sm"
        >
          <div className="w-12 h-12 bg-teal-50 dark:bg-teal-900/10 rounded-xl flex items-center justify-center text-teal-600">
            <Package size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">মোট ক্যাটাগরি</p>
            <h3 className="text-xl font-bold">{totalCategories}</h3>
          </div>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors" size={16} />
          <input 
            type="text" 
            placeholder="পণ্য খুঁজুন..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-2 pl-10 pr-4 outline-none focus:ring-1 focus:ring-teal-600/30 transition-all text-xs"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-hide">
          {['সব', 'স্টেশনারি', 'প্রিন্টিং', 'ফটোগ্রাফি', 'ল্যামিনেশন', 'অন্যান্য'].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer",
                activeCategory === cat 
                  ? "bg-teal-600 text-white" 
                  : "bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="text-center py-12 text-slate-400 text-xs">ডাটা লোড হচ্ছে...</div>
          ) : products.length > 0 ? (
            <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="px-6 py-4">পণ্যের তথ্য</th>
                  <th className="px-6 py-4">ক্যাটাগরি</th>
                  <th className="px-6 py-4">ক্রয় মূল্য</th>
                  <th className="px-6 py-4">বিক্রয় মূল্য</th>
                  <th className="px-6 py-4">স্টক অবস্থা</th>
                  <th className="px-6 py-4 text-center">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {products.map((product, i) => (
                  <motion.tr 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.02 }}
                    key={product._id} 
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                          <Package size={20} className="text-slate-300" />
                        </div>
                        <div>
                          <p className="font-bold text-xs text-slate-800 dark:text-slate-100">{product.name}</p>
                          <p className="text-[10px] text-slate-400 font-mono">SKU: {product.sku || 'N/A'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                        {categoryMap[product.category] || product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-xs text-slate-500">৳ {product.purchasePrice}</td>
                    <td className="px-6 py-4 font-black text-xs text-teal-600">৳ {product.sellingPrice}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between text-[10px] font-bold">
                          <span className={cn(
                            product.stock <= (product.minStock || 5) ? "text-rose-600" : "text-emerald-600"
                          )}>
                            {product.stock === 0 ? 'স্টক আউট' : product.stock <= (product.minStock || 5) ? 'কম স্টক' : 'পর্যাপ্ত'}
                          </span>
                          <span className="text-slate-400">{product.stock} টি</span>
                        </div>
                        <div className="w-32 bg-slate-100 dark:bg-slate-800 h-1 rounded-full overflow-hidden">
                          <div 
                            className={cn(
                              "h-full rounded-full transition-all duration-500",
                              product.stock <= (product.minStock || 5) ? "bg-rose-500" : "bg-teal-600"
                            )}
                            style={{ width: `${Math.min(100, (product.stock / 50) * 100)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-1">
                        <button 
                          onClick={() => handleOpenEditModal(product)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/20 rounded-lg transition-colors cursor-pointer"
                        >
                          <Edit size={14} />
                        </button>
                        <button 
                          onClick={() => setShowDeleteModal(product)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs">কোনো পণ্য পাওয়া যায়নি।</div>
          )}
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl relative overflow-hidden"
            >
              <button 
                onClick={() => setShowAddModal(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
                    {editingProduct ? 'পণ্য সংশোধন করুন' : 'নতুন পণ্য যোগ করুন'}
                  </h2>
                  <p className="text-slate-500 text-sm mt-1">পণ্যের যাবতীয় তথ্য এখানে পূরণ করুন।</p>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500">পণ্যের নাম *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="যেমন: A4 Paper Bundle" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input-style"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500">SKU / বারকোড</label>
                      <input 
                        type="text" 
                        placeholder="HSS-1001" 
                        value={sku}
                        onChange={(e) => setSku(e.target.value)}
                        className="input-style"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500">ক্যাটাগরি *</label>
                      <select 
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="input-style cursor-pointer text-xs"
                      >
                        <option value="STATIONERY">স্টেশনারি (STATIONERY)</option>
                        <option value="PRINTING">প্রিন্টিং (PRINTING)</option>
                        <option value="PHOTOGRAPHY">ফটোগ্রাফি (PHOTOGRAPHY)</option>
                        <option value="LAMINATION">ল্যামিনেশন (LAMINATION)</option>
                        <option value="OTHERS">অন্যান্য (OTHERS)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500">ক্রয় মূল্য (৳) *</label>
                      <input 
                        type="number" 
                        required
                        placeholder="0.00" 
                        value={purchasePrice}
                        onChange={(e) => setPurchasePrice(e.target.value)}
                        className="input-style"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500">বিক্রয় মূল্য (৳) *</label>
                      <input 
                        type="number" 
                        required
                        placeholder="0.00" 
                        value={sellingPrice}
                        onChange={(e) => setSellingPrice(e.target.value)}
                        className="input-style"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500">স্টক পরিমাণ *</label>
                      <input 
                        type="number" 
                        required
                        placeholder="0" 
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        className="input-style"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500">কম স্টক অ্যালার্ট লেভেল</label>
                      <input 
                        type="number" 
                        placeholder="5" 
                        value={minStock}
                        onChange={(e) => setMinStock(e.target.value)}
                        className="input-style"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 transition-all text-xs"
                  >
                    বাতিল
                  </button>
                  <button 
                    type="submit" 
                    disabled={isCreating || isUpdating}
                    className="flex-1 py-3 bg-teal-600 text-white font-bold rounded-xl shadow-lg hover:bg-teal-700 transition-all text-xs flex items-center justify-center gap-1"
                  >
                    {(isCreating || isUpdating) ? 'সংরক্ষণ হচ্ছে...' : 'সংরক্ষণ করুন'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-sm w-full shadow-2xl relative"
            >
              <button 
                onClick={() => setShowDeleteModal(null)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <div className="space-y-4 text-center">
                <div className="w-12 h-12 bg-rose-50 dark:bg-rose-900/20 text-rose-600 rounded-full flex items-center justify-center mx-auto">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-800 dark:text-slate-100">পণ্যটি মুছতে চান?</h3>
                  <p className="text-slate-500 text-xs mt-1">
                    আপনি কি নিশ্চিত যে <span className="font-bold text-slate-800 dark:text-slate-100">{showDeleteModal.name}</span> পণ্যটি মুছতে চান? এটি আর ফিরিয়ে আনা যাবে না।
                  </p>
                </div>

                <div className="pt-2 flex gap-3">
                  <button 
                    onClick={() => setShowDeleteModal(null)}
                    className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl text-xs hover:bg-slate-200"
                  >
                    না, বাতিল
                  </button>
                  <button 
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="flex-1 py-2.5 bg-rose-600 text-white font-bold rounded-xl text-xs hover:bg-rose-700 transition-all"
                  >
                    {isDeleting ? 'মুছা হচ্ছে...' : 'হ্যাঁ, মুছুন'}
                  </button>
                </div>
              </div>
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
