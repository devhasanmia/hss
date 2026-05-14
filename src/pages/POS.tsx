import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Barcode, 
  Trash2, 
  Plus, 
  Minus, 
  CreditCard, 
  Wallet, 
  Smartphone, 
  UserPlus, 
  Tag, 
  ShoppingCart,
  Printer,
  Package,
  CheckCircle,
  X
} from 'lucide-react';
import { products, services, customers } from '../data/dummyData';
import { cn } from '../utils/cn';
import { Invoice } from '../components/Invoice';

export default function POS() {
  const [cart, setCart] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('সব');
  const [selectedCustomer, setSelectedCustomer] = useState(customers[0]);
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('Cash');

  const [receivedAmount, setReceivedAmount] = useState<number>(0);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [lastSale, setLastSale] = useState<any>(null);
  const [showInvoice, setShowInvoice] = useState(false);

  const handlePrint = () => {
    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0) - discount;
    const saleData = {
      invoiceNo: Math.floor(100000 + Math.random() * 900000).toString(),
      date: new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }),
      customer: {
        name: selectedCustomer.name,
        phone: selectedCustomer.phone,
        address: selectedCustomer.address || 'চন্দ্রপুর বাজার, নাটোর'
      },
      items: cart.map(item => ({
        desc: item.name,
        qty: item.quantity,
        rate: item.price,
        total: item.price * item.quantity
      })),
      subtotal: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0),
      discount: discount,
      total: total,
      paid: receivedAmount || total,
      due: Math.max(0, total - (receivedAmount || total))
    };
    setLastSale(saleData);
    setShowInvoice(true);
    setTimeout(() => window.print(), 500);
  };

  const categories = ['সব', 'স্টেশনারি', 'প্রিন্টিং', 'ফটোগ্রাফি', 'ল্যামিনেশন', 'সেবা'];

  const allItems = [
    ...products.map(p => ({ ...p, type: 'product' })),
    ...services.map(s => ({ ...s, category: 'সেবা', type: 'service', stock: '∞' }))
  ];

  const filteredProducts = allItems.filter(p => 
    (activeCategory === 'সব' || p.category === activeCategory) &&
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (item: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: any) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id: any, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.id === id) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = Math.max(0, subtotal - discount);
  const changeAmount = Math.max(0, receivedAmount - total);
  const remainingDue = Math.max(0, total - receivedAmount);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    setLastSale({
      customer: selectedCustomer,
      total: total,
      received: receivedAmount,
      change: changeAmount,
      due: remainingDue,
      method: paymentMethod,
      items: [...cart]
    });
    
    setShowSuccessModal(true);
    setCart([]);
    setDiscount(0);
    setReceivedAmount(0);
  };

  return (
    <div className="flex h-[calc(100vh-120px)] gap-6">
      {/* Left Side: Product Selection */}
      <div className="flex-1 flex flex-col gap-4 min-w-0">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="পণ্যের নাম বা SKU খুঁজুন..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg py-2.5 pl-12 pr-4 focus:ring-1 focus:ring-teal-600/30 outline-none transition-all text-sm"
            />
          </div>
          <div className="relative flex-1 group max-w-[200px]">
            <Barcode className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="বারকোড স্ক্যান" 
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg py-2.5 pl-12 pr-4 focus:ring-1 focus:ring-teal-600/30 outline-none transition-all text-sm"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all",
                activeCategory === cat 
                  ? "bg-teal-600 text-white shadow-sm" 
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto pr-2 no-scrollbar">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
            {filteredProducts.map((product, i) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.02 }}
                key={product.id}
                onClick={() => addToCart(product)}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 cursor-pointer hover:border-teal-500/50 transition-all shadow-sm group"
              >
                <div className="aspect-square relative overflow-hidden bg-slate-50 dark:bg-slate-800 rounded-lg mb-3 flex items-center justify-center">
                  {product.icon ? <product.icon size={32} className="text-teal-600/50" /> : <Package size={32} className="text-slate-300" />}
                  <div className="absolute top-2 right-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold shadow-sm border border-slate-100 dark:border-slate-800">
                    {product.stock} {product.type === 'product' ? 'রিম' : ''}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100 line-clamp-1 mb-2">{product.name}</h4>
                  <div className="flex items-center justify-between">
                    <p className="text-teal-600 font-black text-sm">৳ {product.price}</p>
                    <div className="w-7 h-7 bg-teal-50 dark:bg-teal-900/30 rounded-lg flex items-center justify-center text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <Plus size={14} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side: Cart / Checkout */}
      <div className="w-[380px] flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white">
              <ShoppingCart size={16} />
            </div>
            <h3 className="font-bold text-sm">অর্ডার লিস্ট</h3>
          </div>
          <button 
            onClick={() => setCart([])}
            className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>

        {/* Customer Selection */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">কাস্টমার</label>
              <button className="text-[10px] font-bold text-teal-600 flex items-center gap-1 hover:underline">
                <UserPlus size={10} /> নতুন যোগ করুন
              </button>
            </div>
            <select 
              value={selectedCustomer.id}
              onChange={(e) => setSelectedCustomer(customers.find(c => c.id === parseInt(e.target.value)) || customers[0])}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-2 px-3 text-xs font-bold outline-none focus:ring-1 focus:ring-teal-600/50"
            >
              {customers.map(c => (
                <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>
              ))}
            </select>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
          <AnimatePresence>
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-30 mt-10">
                <ShoppingCart size={40} className="mb-2" />
                <p className="text-xs font-bold">কার্ট খালি</p>
              </div>
            ) : (
              cart.map((item) => (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  key={item.id}
                  className="flex items-center gap-3 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 group"
                >
                  <div className="w-10 h-10 rounded bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                    <Package size={16} className="text-slate-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-bold text-xs truncate">{item.name}</h5>
                    <p className="text-[10px] text-slate-500">৳ {item.price}</p>
                  </div>
                  <div className="flex items-center gap-2 bg-white dark:bg-slate-900 rounded-lg p-1 border border-slate-200 dark:border-slate-800">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-1 hover:bg-slate-100 rounded transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-xs font-black w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-1 hover:bg-slate-100 rounded transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <div className="text-right ml-1">
                    <p className="font-black text-xs text-teal-600">৳ {item.price * item.quantity}</p>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Summary & Checkout */}
        <div className="p-4 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">মোট আইটেম</span>
              <span className="font-bold">{cart.length}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">উপ-মোট</span>
              <span className="font-bold">৳ {subtotal}</span>
            </div>
            <div className="flex items-center justify-between gap-4 py-1">
              <span className="text-xs text-slate-500">ডিসকাউন্ট</span>
              <div className="relative flex-1 max-w-[120px]">
                <Tag className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400" size={12} />
                <input 
                  type="number"
                  value={discount || ''}
                  onChange={(e) => setDiscount(Number(e.target.value))}
                  placeholder="৳ ০.০০"
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded py-1 pl-6 pr-2 text-right text-xs font-black text-rose-600 outline-none focus:ring-1 focus:ring-teal-600/30"
                />
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 py-1">
              <span className="text-xs text-slate-500">পরিশোধ</span>
              <div className="relative flex-1 max-w-[120px]">
                <Wallet className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400" size={12} />
                <input 
                  type="number"
                  value={receivedAmount || ''}
                  onChange={(e) => setReceivedAmount(Number(e.target.value))}
                  placeholder="৳ ০.০০"
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded py-1 pl-6 pr-2 text-right text-xs font-black text-emerald-600 outline-none focus:ring-1 focus:ring-teal-600/30"
                />
              </div>
            </div>
            {receivedAmount > 0 && (
              <div className="flex justify-between text-[10px] font-bold py-1 border-t border-dashed border-slate-200 dark:border-slate-700 mt-1">
                {changeAmount > 0 ? (
                  <>
                    <span className="text-emerald-500 uppercase">ফেরতযোগ্য</span>
                    <span className="text-emerald-600 font-black">৳ {changeAmount}</span>
                  </>
                ) : remainingDue > 0 ? (
                  <>
                    <span className="text-rose-500 uppercase">বাকি থাকবে</span>
                    <span className="text-rose-600 font-black">৳ {remainingDue}</span>
                  </>
                ) : (
                  <span className="text-teal-600 uppercase w-full text-center">পুরো টাকা পরিশোধিত</span>
                )}
              </div>
            )}
            <div className="flex justify-between text-base font-black border-t border-slate-200 dark:border-slate-700 pt-2 mt-2">
              <span>সর্বমোট</span>
              <span className="text-teal-600 text-lg">৳ {total}</span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <button 
              onClick={() => setPaymentMethod('Cash')}
              className={cn(
                "flex flex-col items-center justify-center gap-1 p-2 rounded-lg border transition-all",
                paymentMethod === 'Cash' ? "bg-teal-600 text-white border-teal-600 shadow-sm" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
              )}
            >
              <Wallet size={14} className={paymentMethod === 'Cash' ? "text-white" : "text-emerald-500"} />
              <span className="text-[9px] font-bold">ক্যাশ</span>
            </button>
            <button 
              onClick={() => setPaymentMethod('bKash')}
              className={cn(
                "flex flex-col items-center justify-center gap-1 p-2 rounded-lg border transition-all",
                paymentMethod === 'bKash' ? "bg-pink-600 text-white border-pink-600 shadow-sm" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
              )}
            >
              <Smartphone size={14} className={paymentMethod === 'bKash' ? "text-white" : "text-pink-500"} />
              <span className="text-[9px] font-bold">বিকাশ</span>
            </button>
            <button 
              onClick={() => setPaymentMethod('Nagad')}
              className={cn(
                "flex flex-col items-center justify-center gap-1 p-2 rounded-lg border transition-all",
                paymentMethod === 'Nagad' ? "bg-orange-600 text-white border-orange-600 shadow-sm" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
              )}
            >
              <Smartphone size={14} className={paymentMethod === 'Nagad' ? "text-white" : "text-orange-500"} />
              <span className="text-[9px] font-bold">নগদ</span>
            </button>
            <button 
              onClick={() => setPaymentMethod('Due')}
              className={cn(
                "flex flex-col items-center justify-center gap-1 p-2 rounded-lg border transition-all",
                paymentMethod === 'Due' ? "bg-rose-600 text-white border-rose-600 shadow-sm" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
              )}
            >
              <CreditCard size={14} className={paymentMethod === 'Due' ? "text-white" : "text-rose-500"} />
              <span className="text-[9px] font-bold">বাকি</span>
            </button>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={handlePrint}
              className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 transition-all"
            >
              <Printer size={18} />
            </button>
            <button 
              onClick={handleCheckout}
              className="flex-1 py-3 bg-teal-600 text-white font-bold rounded-lg shadow-sm shadow-teal-600/20 hover:bg-teal-700 transition-all flex items-center justify-center gap-2 text-sm"
            >
              <CreditCard size={18} />
              পেমেন্ট সম্পন্ন করুন
            </button>
          </div>
        </div>
      </div>
      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-sm w-full shadow-2xl relative overflow-hidden"
            >
              {/* Decorative Background Elements */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl"></div>

              <button 
                onClick={() => setShowSuccessModal(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <div className="text-center space-y-6 relative z-10">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-teal-100 dark:bg-teal-900/30 text-teal-600 rounded-full mb-2">
                  <CheckCircle size={48} />
                </div>
                
                <div>
                  <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100">বিক্রয় সফল!</h2>
                  <p className="text-slate-500 text-sm mt-1">লেনদেনটি সঠিকভাবে সম্পন্ন হয়েছে।</p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 space-y-4 text-left border border-slate-100 dark:border-slate-700">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">কাস্টমার</span>
                    <span className="text-sm font-black text-slate-700 dark:text-slate-200">{lastSale?.customer.name}</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">মোট বিল</span>
                      <span className="font-black text-slate-800 dark:text-slate-100">৳ {lastSale?.total}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">পরিশোধ</span>
                      <span className="font-black text-emerald-600">৳ {lastSale?.received}</span>
                    </div>
                    {lastSale?.change > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">ফেরত</span>
                        <span className="font-black text-teal-600">৳ {lastSale?.change}</span>
                      </div>
                    )}
                    {lastSale?.due > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-rose-500 font-bold italic">বাকি (Due)</span>
                        <span className="font-black text-rose-600">৳ {lastSale?.due}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">পেমেন্ট পদ্ধতি</span>
                    <span className="px-2 py-1 bg-teal-100 dark:bg-teal-900 text-teal-600 dark:text-teal-400 text-[10px] font-black rounded uppercase">
                      {lastSale?.method}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={() => {
                      handlePrint();
                      setShowSuccessModal(false);
                    }}
                    className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2 text-sm"
                  >
                    <Printer size={18} /> প্রিন্ট
                  </button>
                  <button 
                    onClick={() => setShowSuccessModal(false)}
                    className="flex-[1.5] py-3 bg-teal-600 text-white font-bold rounded-xl shadow-lg shadow-teal-600/30 hover:bg-teal-700 transition-all text-sm"
                  >
                    নতুন বিক্রয়
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Hidden Printable Invoice Area */}
      {showInvoice && lastSale && (
        <div className="hidden print:block fixed inset-0 z-[200] bg-white">
          <Invoice data={lastSale} />
        </div>
      )}
    </div>
  );
}
