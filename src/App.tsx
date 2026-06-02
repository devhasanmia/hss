import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { DashboardLayout } from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import POS from './pages/POS';
import Inventory from './pages/Inventory';
import DueManagement from './pages/DueManagement';
import Expenses from './pages/Expenses';
import MobileBanking from './pages/MobileBanking';
import CashManagement from './pages/CashManagement';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Customers from './pages/Customers';
import Suppliers from './pages/Suppliers';
import Purchases from './pages/Purchases';
import Staff from './pages/Staff';
import Services from './pages/Services';
import SMSMarketing from './pages/SMSMarketing';
import DailyClosing from './pages/DailyClosing';
import Subscription from './pages/Subscription';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<DashboardLayout />}>

            <Route index element={<Dashboard />} />
            <Route path="pos" element={<POS />} />
            <Route path="products" element={<Inventory />} />
            <Route path="due" element={<DueManagement />} />
            <Route path="expenses" element={<Expenses />} />
            <Route path="cash" element={<CashManagement />} />
            <Route path="mobile-banking" element={<MobileBanking />} />
            <Route path="reports" element={<Reports />} />
            <Route path="customers" element={<Customers />} />
            <Route path="suppliers" element={<Suppliers />} />
            <Route path="purchases" element={<Purchases />} />
            <Route path="staff" element={<Staff />} />
            <Route path="services" element={<Services />} />
            <Route path="sms-marketing" element={<SMSMarketing />} />
            <Route path="daily-closing" element={<DailyClosing />} />
            <Route path="settings" element={<Settings />} />
            <Route path="subscription" element={<Subscription />} />
            {/* Keeping other routes as placeholders if needed */}
            <Route path="templates" element={<PlaceholderPage title="SMS Templates" />} />
            <Route path="notifications" element={<PlaceholderPage title="Notifications" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh]">
      <h2 className="text-2xl font-bold text-slate-400">{title}</h2>
      <p className="text-slate-500 mt-2">এই পেজটি শীঘ্রই আসছে...</p>
    </div>
  );
}

export default App;
