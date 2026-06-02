import React, { useState, useEffect } from 'react';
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
import { cn } from '../utils/cn';
import { Invoice } from '../components/Invoice';
import { 
  useGetProductsQuery, 
  useGetServicesQuery, 
  useGetCustomersQuery, 
  useCreateCustomerMutation,
  useCheckoutMutation 
} from '../store/apiSlice';

const categoryMap: { [key: string]: string } = {
  'STATIONERY': 'স্টেশনারি',
  'PRINTING': 'প্রিন্টিং',
  'PHOTOGRAPHY': 'ফটোগ্রাফি',
  'LAMINATION': 'ল্যামিনেশন',
  'OTHERS': 'অন্যান্য'
};

const paymentMethodMap: { [key: string]: string } = {
  'Cash': 'CASH',
  'bKash': 'BKASH',
  'Nagad': 'NAGAD',
  'Rocket': 'ROCKET',
  'Due': 'DUE',
  'Bank': 'BANK'
};

export default function POS() {
  const [cart, setCart] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('সব');
  
  // API Queries & Mutations
  const { data: productsData, isLoading: productsLoading } = useGetProductsQuery();
  const { data: servicesData, isLoading: servicesLoading } = useGetServicesQuery();
  const { data: customersData, isLoading: customersLoading } = useGetCustomersQuery();
  
  const [createCustomer, { isLoading: isCreatingCustomer }] = useCreateCustomerMutation();
  const [checkout, { isLoading: isCheckingOut }] = useCheckoutMutation();

  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [receivedAmount, setReceivedAmount] = useState<number>(0);
  
  // Modal states
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [lastSale, setLastSale] = useState<any>(null);
  const [showInvoice, setShowInvoice] = useState(false);

  // New Customer Form States
  const [newCustName, setNewCustName] = useState('');
  const [newCustMobile, setNewCustMobile] = useState('');
  const [newCustAddress, setNewCustAddress] = useState('');

  // Default General Customer logic
  useEffect(() => {
    if (customersData && customersData.length > 0) {
      // Look for a customer named "সাধারণ কাস্টমার" or default to first
      const general = customersData.find(c => c.name.includes('সাধারণ') || c.name.toLowerCase().includes('general')) || customersData[0];
      setSelectedCustomer(general);
    }
  }, [customersData]);

  const handlePrint = () => {
    if (!lastSale) return;
    setShowInvoice(true);
    setTimeout(() => {
      window.print();
      setShowInvoice(false);
    }, 500);
  };

  const categories = ['সব', 'স্টেশনারি', 'প্রিন্টিং', 'ফটোগ্রাফি', 'ল্যামিনেশন', 'সেবা', 'অন্যান্য'];

  // Format products and services for uniform items grid
  const formattedProducts = productsData?.map(p => ({
    id: p._id,
    name: p.name,
    category: categoryMap[p.category] || p.category,
    price: p.sellingPrice,
    stock: p.stock,
    type: 'product'
  })) || [];

  const formattedServices = servicesData?.map(s => ({
    id: s._id,
    name: s.name,
    category: 'সেবা',
    price: s.price,
    stock: '∞',
    type: 'service'
  })) || [];

  const allItems = [...formattedProducts, ...formattedServices];

  const filteredProducts = allItems.filter(p => 
    (activeCategory === 'সব' || p.category === activeCategory) &&
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (item: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        // Enforce stock check for products
        if (item.type === 'product' && existing.quantity >= item.stock) {
          alert('স্টকের অতিরিক্ত পণ্য সিলেক্ট করা সম্ভব নয়।');
          return prev;
        }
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
        const newQty = i.quantity + delta;
        if (newQty < 1) return i;
        if (i.type === 'product' && newQty > i.stock) {
          alert('স্টকের অতিরিক্ত পণ্য সিলেক্ট করা সম্ভব নয়।');
          return i;
        }
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = Math.max(0, subtotal - discount);
  const changeAmount = Math.max(0, receivedAmount - total);
  const remainingDue = Math.max(0, total - receivedAmount);

  // Trigger Checkout Mutation
  const handleCheckout = async () => {
    if (cart.length === 0) return;
    if (!selectedCustomer) {
      alert('অনুগ্রহ করে কাস্টমার সিলেক্ট করুন।');
      return;
    }
    
    try {
      const payload = {
        customerId: selectedCustomer._id,
        items: cart.map(item => ({
          productId: item.type === 'product' ? item.id : null,
          serviceId: item.type === 'service' ? item.id : null,
          quantity: item.quantity,
          rate: item.price,
          total: item.price * item.quantity
        })),
        discount: discount,
        receivedAmount: receivedAmount || total,
        paymentMethod: paymentMethodMap[paymentMethod] || 'CASH'
      };

      const response = await checkout(payload).unwrap();

      setLastSale({
        invoiceNo: response.invoiceNo || Math.floor(100000 + Math.random() * 900000).toString(),
        date: new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }),
        customer: {
          name: selectedCustomer.name,
          phone: selectedCustomer.mobile || 'N/A',
          address: selectedCustomer.address || 'N/A'
        },
        items: cart.map(item => ({
          desc: item.name,
          qty: item.quantity,
          rate: item.price,
          total: item.price * item.quantity
        })),
        subtotal: subtotal,
        discount: discount,
        total: total,
        paid: receivedAmount || total,
        due: remainingDue,
        method: paymentMethod,
        change: changeAmount
      });
      
      setShowSuccessModal(true);
      setCart([]);
      setDiscount(0);
      setReceivedAmount(0);
    } catch (err: any) {
      console.error(err);
      alert(err.data?.message || 'চেকআউট সম্পন্ন করতে সমস্যা হয়েছে।');
    }
  };

  // Add Customer Submit
  const handleAddCustomerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustName || !newCustMobile) {
      alert('নাম এবং মোবাইল নম্বর আবশ্যিক।');
      return;
    }
    try {
      const payload = {
        name: newCustName,
        mobile: newCustMobile,
        address: newCustAddress,
        due: 0
      };
      const response = await createCustomer(payload).unwrap();
      setSelectedCustomer(response);
      setShowCustomerModal(false);
      setNewCustName('');
      setNewCustMobile('');
      setNewCustAddress('');
      alert('নতুন কাস্টমার তৈরি করা হয়েছে!');
    } catch (err: any) {
      console.error(err);
      alert(err.data?.message || 'নতুন কাস্টমার তৈরি করতে ব্যর্থ হয়েছে।');
    }
  };

  return (
    <div className="flex h-[calc(100vh-120px)] gap-6 font-sans">
      {/* Left Side: Product Selection */}
      <div className="flex-1 flex flex-col gap-4 min-w-0">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="পণ্যের নাম খুঁজুন..." 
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
          {productsLoading || servicesLoading ? (
            <div className="text-center py-10 text-slate-400">লোডিং হচ্ছে...</div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
              {filteredProducts.map((product, i) => (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.01 }}
                  key={product.id}
                  onClick={() => addToCart(product)}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 cursor-pointer hover:border-teal-500/50 transition-all shadow-sm group"
                >
                  <div className="aspect-square relative overflow-hidden bg-slate-50 dark:bg-slate-800 rounded-lg mb-3 flex items-center justify-center">
                    {product.type === 'service' ? (
                      <Package size={32} className="text-teal-600/50" />
                    ) : (
                      <Package size={32} className="text-slate-300" />
                    )}
                    <div className="absolute top-2 right-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold shadow-sm border border-slate-100 dark:border-slate-800">
                      {product.stock}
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
          ) : (
            <div className="text-center py-10 text-slate-400 text-xs">কোনো পণ্য খুঁজে পাওয়া যায়নি।</div>
          )}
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
            className="text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 p-2 rounded-lg transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>

        {/* Customer Selection */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">কাস্টমার</label>
              <button 
                onClick={() => setShowCustomerModal(true)}
                className="text-[10px] font-bold text-teal-600 flex items-center gap-1 hover:underline cursor-pointer"
              >
                <UserPlus size={10} /> নতুন যোগ করুন
              </button>
            </div>
            {customersLoading ? (
              <div className="text-xs text-slate-400">কাস্টমার লিস্ট লোড হচ্ছে...</div>
            ) : (
              <select 
                value={selectedCustomer?._id || ''}
                onChange={(e) => setSelectedCustomer(customersData?.find(c => c._id === e.target.value) || null)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-2 px-3 text-xs font-bold outline-none focus:ring-1 focus:ring-teal-600/50 cursor-pointer text-slate-700 dark:text-slate-200"
              >
                <option value="">সাধারণ কাস্টমার নির্বাচন করুন</option>
                {customersData?.map(c => (
                  <option key={c._id} value={c._id}>{c.name} ({c.mobile})</option>
                ))}
              </select>
            )}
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
                      className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-xs font-black w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <div className="text-right ml-1">
                    <p className="font-black text-xs text-teal-600">৳ {item.price * item.quantity}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-1 text-slate-400 hover:text-rose-600 rounded transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={12} />
                  </button>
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
            {['Cash', 'bKash', 'Nagad', 'Due'].map((method) => {
              const methodIcon = method === 'Cash' ? Wallet : method === 'Due' ? CreditCard : Smartphone;
              const colorClass = method === 'Cash' ? "text-emerald-500" : method === 'bKash' ? "text-pink-500" : method === 'Nagad' ? "text-orange-500" : "text-rose-500";
              const bgClass = method === 'Cash' ? "bg-teal-600" : method === 'bKash' ? "bg-pink-600" : method === 'Nagad' ? "bg-orange-600" : "bg-rose-600";
              
              return (
                <button 
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 p-2 rounded-lg border transition-all cursor-pointer",
                    paymentMethod === method ? `${bgClass} text-white border-transparent shadow-sm` : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                  )}
                >
                  <React.Fragment>
                    {React.createElement(methodIcon, { size: 14, className: paymentMethod === method ? "text-white" : colorClass })}
                  </React.Fragment>
                  <span className="text-[9px] font-bold">
                    {method === 'Cash' ? 'ক্যাশ' : method === 'bKash' ? 'বিকাশ' : method === 'Nagad' ? 'নগদ' : 'বাকি'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex gap-2">
            <button 
              onClick={handlePrint}
              disabled={!lastSale}
              className="p-3 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Printer size={18} />
            </button>
            <button 
              onClick={handleCheckout}
              disabled={cart.length === 0 || isCheckingOut}
              className="flex-1 py-3 bg-teal-600 text-white font-bold rounded-lg shadow-sm shadow-teal-600/20 hover:bg-teal-700 transition-all flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isCheckingOut ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <CreditCard size={18} />
                  পেমেন্ট সম্পন্ন করুন
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* New Customer Modal */}
      <AnimatePresence>
        {showCustomerModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-sm w-full shadow-2xl relative"
            >
              <button 
                onClick={() => setShowCustomerModal(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <form onSubmit={handleAddCustomerSubmit} className="space-y-4">
                <div>
                  <h3 className="text-lg font-black text-slate-800 dark:text-slate-100">নতুন কাস্টমার যোগ করুন</h3>
                  <p className="text-slate-500 text-xs mt-1">কাস্টমারের তথ্য দিন।</p>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500">নাম *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="যেমন: আব্দুর রহমান" 
                      value={newCustName}
                      onChange={(e) => setNewCustName(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 text-xs outline-none focus:ring-1 focus:ring-teal-600/30"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500">মোবাইল নম্বর *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="০১৭১১-০০০০০০" 
                      value={newCustMobile}
                      onChange={(e) => setNewCustMobile(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 text-xs outline-none focus:ring-1 focus:ring-teal-600/30"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500">ঠিকানা</label>
                    <input 
                      type="text" 
                      placeholder="যেমন: ঢাকা, বাংলাদেশ" 
                      value={newCustAddress}
                      onChange={(e) => setNewCustAddress(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2 px-3 text-xs outline-none focus:ring-1 focus:ring-teal-600/30"
                    />
                  </div>
                </div>

                <div className="pt-2 flex gap-3">
                  <button 
                    type="button"
                    onClick={() => setShowCustomerModal(false)}
                    className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl text-xs hover:bg-slate-200"
                  >
                    বাতিল
                  </button>
                  <button 
                    type="submit"
                    disabled={isCreatingCustomer}
                    className="flex-1 py-2.5 bg-teal-600 text-white font-bold rounded-xl text-xs hover:bg-teal-700 transition-all flex items-center justify-center gap-1"
                  >
                    {isCreatingCustomer ? 'তৈরি হচ্ছে...' : 'যুক্ত করুন'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Success Checkout Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-sm w-full shadow-2xl relative overflow-hidden"
            >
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
                    <span className="text-sm font-black text-slate-700 dark:text-slate-200">{lastSale?.customer?.name}</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">মোট বিল</span>
                      <span className="font-black text-slate-800 dark:text-slate-100">৳ {lastSale?.total}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">পরিশোধ</span>
                      <span className="font-black text-emerald-600">৳ {lastSale?.paid}</span>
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
                      {lastSale?.method === 'Cash' ? 'CASH' : lastSale?.method?.toUpperCase()}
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
