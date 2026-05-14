import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Wrench, 
  Users, 
  CreditCard, 
  Receipt, 
  Wallet, 
  Smartphone, 
  BarChart3, 
  MessageSquare, 
  Bell, 
  Settings,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Plus
} from 'lucide-react';

export const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'POS System', href: '/pos', icon: ShoppingCart },
  { name: 'Products', href: '/products', icon: Package },
  { name: 'Services', href: '/services', icon: Wrench },
  { name: 'Inventory', href: '/inventory', icon: Package },
  { name: 'Sales History', href: '/sales', icon: BarChart3 },
  { name: 'Customers', href: '/customers', icon: Users },
  { name: 'Due/Baki List', href: '/due', icon: CreditCard },
  { name: 'Expenses', href: '/expenses', icon: Receipt },
  { name: 'Cash Management', href: '/cash', icon: Wallet },
  { name: 'Mobile Banking', href: '/mobile-banking', icon: Smartphone },
  { name: 'Reports', href: '/reports', icon: BarChart3 },
  { name: 'SMS Templates', href: '/sms', icon: MessageSquare },
  { name: 'Notifications', href: '/notifications', icon: Bell },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export const stats = [
  { name: 'Total Sales', value: '৳ 1,24,500', icon: BarChart3, change: '+12.5%', trend: 'up' },
  { name: "Today's Income", value: '৳ 8,450', icon: CreditCard, change: '+5.2%', trend: 'up' },
  { name: 'Current Cash', value: '৳ 45,200', icon: Wallet, change: '-2.1%', trend: 'down' },
  { name: 'Total Due', value: '৳ 12,300', icon: AlertTriangle, change: '+1.4%', trend: 'up' },
  { name: 'Total Expenses', value: '৳ 3,450', icon: Receipt, change: '-10.2%', trend: 'down' },
  { name: 'Total Products', value: '1,240', icon: Package, change: '+12', trend: 'up' },
  { name: 'Low Stock', value: '18', icon: AlertTriangle, change: '-2', trend: 'down' },
  { name: 'Monthly Revenue', value: '৳ 3,84,000', icon: BarChart3, change: '+18%', trend: 'up' },
];

export const cashBalances = [
  { name: 'Cash in Hand', balance: '৳ 15,400', color: 'bg-emerald-500' },
  { name: 'bKash Balance', balance: '৳ 12,850', color: 'bg-pink-600' },
  { name: 'Nagad Balance', balance: '৳ 8,200', color: 'bg-orange-600' },
  { name: 'Rocket Balance', balance: '৳ 4,500', color: 'bg-purple-700' },
  { name: 'Upay Balance', balance: '৳ 2,150', color: 'bg-blue-600' },
  { name: 'Customer Due', balance: '৳ 12,300', color: 'bg-red-500' },
];
