import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Package, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  MoreHorizontal, 
  AlertTriangle,
  ArrowUpDown,
  Edit,
  Trash2,
  Eye
} from 'lucide-react';
import { products } from '../data/dummyData';
import { cn } from '../utils/cn';

export default function Inventory() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">পণ্য ব্যবস্থাপনা</h1>
          <p className="text-slate-500 text-sm mt-1">আপনার পণ্যের স্টক এবং দাম পরিচালনা করুন।</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-slate-50 transition-colors">
            <Download size={16} /> এক্সপোর্ট
          </button>
          <button className="px-4 py-2 bg-teal-600 text-white rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-teal-700 transition-all shadow-sm shadow-teal-600/20">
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
            <h3 className="text-xl font-bold">১২</h3>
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
            <h3 className="text-xl font-bold">৫</h3>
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
            <h3 className="text-xl font-bold">৮</h3>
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
        <div className="flex items-center gap-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-600 flex items-center justify-center gap-2">
            <Filter size={16} /> ফিল্টার
          </button>
          <button className="flex-1 md:flex-none px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-600 flex items-center justify-center gap-2">
            <ArrowUpDown size={16} /> সর্ট
          </button>
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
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
              {filteredProducts.map((product, i) => (
                <motion.tr 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  key={product.id} 
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                        <Package size={20} className="text-slate-300" />
                      </div>
                      <div>
                        <p className="font-bold text-xs text-slate-800 dark:text-slate-100">{product.name}</p>
                        <p className="text-[10px] text-slate-400 font-mono">SKU: HSS-{1000 + product.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-600">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-xs text-slate-500">৳ {Math.round(product.price * 0.8)}</td>
                  <td className="px-6 py-4 font-black text-xs text-teal-600">৳ {product.price}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between text-[10px] font-bold">
                        <span className={cn(
                          product.stock <= 5 ? "text-rose-600" : "text-emerald-600"
                        )}>
                          {product.stock <= 5 ? 'কম স্টক' : 'পর্যাপ্ত'}
                        </span>
                        <span className="text-slate-400">{product.stock} রিম</span>
                      </div>
                      <div className="w-32 bg-slate-100 dark:bg-slate-800 h-1 rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            "h-full rounded-full transition-all duration-1000",
                            product.stock <= 5 ? "bg-rose-500" : "bg-teal-600"
                          )}
                          style={{ width: `${Math.min(100, (product.stock / 50) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors">
                        <Eye size={14} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit size={14} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
