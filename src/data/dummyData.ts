import {
  Package,
  Printer,
  FileText,
  Camera,
  Layers,
  Smartphone,
  Briefcase,
  ShoppingCart,
  Zap,
  CircleDollarSign,
  Users,
  AlertTriangle,
  CreditCard,
  Wallet,
  Receipt
} from 'lucide-react';

export const stats = [
  { label: "আজকের বিক্রয়", value: "৳ ৪৫,৭৫০", icon: ShoppingCart, color: "text-teal-600", bg: "bg-teal-50", trend: "↑ 12% গত কাল থেকে" },
  { label: "আজকের ক্রয়", value: "৳ ২২,০০০", icon: Package, color: "text-blue-600", bg: "bg-blue-50", trend: "↓ 5% গত কাল থেকে" },
  { label: "আজকের খরচ", value: "৳ ৫,২০০", icon: Receipt, color: "text-rose-600", bg: "bg-rose-50", trend: "↑ 8% গত কাল থেকে" },
  { label: "আজকের লাভ", value: "৳ ১৮,৫৫০", icon: CircleDollarSign, color: "text-emerald-600", bg: "bg-emerald-50", trend: "↑ 18% গত কাল থেকে" },
];

export const walletStats = [
  { label: "মোট বাকি", value: "৳ ১২৮,৫০০", icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-50", trend: "↑ 2% এই মাসে" },
  { label: "হাতে নগদ", value: "৳ ৬৭,৮০০", icon: Wallet, color: "text-slate-600", bg: "bg-slate-100", trend: "" },
  { label: "বিকাশ ব্যালেন্স", value: "৳ ৩৪,৫০০", icon: Smartphone, color: "text-pink-600", bg: "bg-pink-50", trend: "" },
  { label: "নগদ ব্যালেন্স", value: "৳ ১৮,২০০", icon: Smartphone, color: "text-orange-600", bg: "bg-orange-50", trend: "" },
  { label: "রকেট ব্যালেন্স", value: "৳ ৮,৭০০", icon: Smartphone, color: "text-purple-600", bg: "bg-purple-50", trend: "" },
];

export const recentTransactions = [
  { id: 1, name: "রহিম মিয়া", type: "বিক্রয় • ক্যাশ", amount: "+৳ ১,২৫০", time: "৫:৩০ PM", status: "success" },
  { id: 2, name: "০১৭২৩৪৫৬৭৮", type: "বিকাশ • ক্যাশ আউট", amount: "+৳ ৫,০০০", time: "১১:০০ AM", status: "success" },
  { id: 3, name: "বিদ্যুৎ বিল", type: "খরচ • অফিস", amount: "-৳ ২,৫০০", time: "১০:৪৫ AM", status: "expense" },
  { id: 4, name: "ABC সাপ্লায়ার", type: "ক্রয় • পণ্য", amount: "-৳ ৮,৫০০", time: "০৯:৩০ AM", status: "expense" },
];

export const stockAlerts = [
  { id: 1, name: "A4 পেপার (500 শীট)", stock: "3", unit: "রিম", status: "low" },
  { id: 2, name: "HP 802 কার্টিজ", stock: "1", unit: "টি", status: "critical" },
  { id: 3, name: "ল্যামিনেশন পেপার", stock: "12", unit: "প্যাকেট", status: "low" },
];

export const chartData = [
  { day: 'শনি', sales: 40000, expense: 12000 },
  { day: 'রবি', sales: 30000, expense: 8000 },
  { day: 'সোম', sales: 45000, expense: 15000 },
  { day: 'মঙ্গল', sales: 38000, expense: 10000 },
  { day: 'বুধ', sales: 42000, expense: 11000 },
  { day: 'বৃহঃ', sales: 48000, expense: 13000 },
  { day: 'শুক্র', sales: 52000, expense: 14000 },
];

export const paymentMethods = [
  { name: 'ক্যাশ', value: 45, color: '#0d9488' },
  { name: 'বিকাশ', value: 25, color: '#db2777' },
  { name: 'নগদ', value: 15, color: '#ea580c' },
  { name: 'রকেট', value: 10, color: '#9333ea' },
  { name: 'ব্যাংক', value: 5, color: '#2563eb' },
];

export const products = [
  { id: 1, name: "A4 পেপার (500 শীট)", category: "স্টেশনারি", price: 550, stock: 45, minStock: 10 },
  { id: 2, name: "HP 802 কার্টিজ", category: "প্রিন্টিং", price: 1200, stock: 5, minStock: 5 },
  { id: 3, name: "ল্যামিনেশন পেপার", category: "ল্যামিনেশন", price: 850, stock: 25, minStock: 10 },
];

export const services = [
  { id: 's1', name: "ফটোস্ট্যাট", price: 2, icon: Layers },
  { id: 's2', name: "কালার প্রিন্ট", price: 10, icon: Printer },
  { id: 's3', name: "অনলাইন আবেদন", price: 100, icon: FileText },
];
export const customers = [
  { id: 1, name: "সাধারণ কাস্টমার", email: "N/A", mobile: "N/A", photo: "N/A", nid: "N/A", birthCertificate: "N/A", address: "N/A", due: 0, createdAt: "2024-01-15" },
  { id: 2, name: "রহিম মিয়া", email: "rahim@gmail.com", mobile: "০১৭১১-২২৩৩৪৪", photo: "N/A", nid: "১২৩৪৫৬৭৮৯০", birthCertificate: "N/A", address: "পূর্ব পাড়া, ঢাকা", due: 1500, createdAt: "2024-02-10" },
  { id: 3, name: "করিম উদ্দিন", email: "N/A", mobile: "০১৭২২-৩৩৪৪৫৫", photo: "N/A", nid: "N/A", birthCertificate: "BC-20240001", address: "মেইন রোড, ঢাকা", due: 0, createdAt: "2024-03-05" },
  { id: 4, name: "আব্দুল জব্বার", email: "jabbar@yahoo.com", mobile: "০১৮৩৩-৪৪৫৫৬৬", photo: "https://res.cloudinary.com/deicntkum/image/upload/v1761508093/cxciyttkmckrxw98w9dq.jpg", nid: "৯৮৭৬৫৪৩২১০", birthCertificate: "BC-20240002", address: "বাজার গলি, ঢাকা", due: 4500, createdAt: "2024-04-20" },
  { id: 5, name: "মোছাঃ আছিয়া বেগম", email: "ashia@gmail.com", mobile: "০১৯৪৪-৫৫৬৬৭৭", photo: "https://cdn.pixabay.com/photo/2022/09/13/05/34/boy-handsome-pose-ideas-7450990_1280.jpg", nid: "N/A", birthCertificate: "N/A", address: "মধ্য পাড়া, ঢাকা", due: 200, createdAt: "2024-05-12" },
];

export const suppliers = [
  { id: 1, name: "ABC পেপার হাউস", contact: "০১৭১১-১১১১১১", address: "নয়াবাজার, ঢাকা", totalPurchases: 45000, balance: 5000 },
  { id: 2, name: "সাতরঙ ইঙ্ক সেন্টার", contact: "০১৭২২-২২২২২২", address: "নীলক্ষেত, ঢাকা", totalPurchases: 12000, balance: 0 },
  { id: 3, name: "স্মার্ট স্টেশনারি", contact: "০১৮৩৩-৩৩৩৩৩৩", address: "চকবাজার, ঢাকা", totalPurchases: 25000, balance: 1200 },
];

export const staff = [
  { id: 1, name: "মোঃ আরিফ", role: "সেলস অ্যাসিস্ট্যান্ট", phone: "০১৯৪৪-৪৪৪৪৪৪", salary: 8000, joinDate: "Jan 2024" },
  { id: 2, name: "জান্নাতুল ফেরদৌস", role: "কম্পিউটার অপারেটর", phone: "০১৬৫৫-৫৫৫৫৫৫", salary: 10000, joinDate: "Feb 2024" },
];
