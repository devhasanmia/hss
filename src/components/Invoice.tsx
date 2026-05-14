import React from 'react';
import { Mail, Phone, MapPin, Globe, CheckCircle2, User, Calendar, Hash, CreditCard, Sparkles, ShieldCheck } from 'lucide-react';
import { cn } from '../utils/cn';

interface InvoiceProps {
  data: {
    invoiceNo: string;
    date: string;
    customer: {
      name: string;
      phone: string;
      address: string;
    };
    items: Array<{
      desc: string;
      qty: number;
      rate: number;
      total: number;
    }>;
    subtotal: number;
    discount: number;
    paid: number;
    due: number;
    total: number;
  };
}

export const Invoice: React.FC<InvoiceProps> = ({ data }) => {
  return (
    <div className="bg-white p-6 md:p-10 w-full max-w-[680px] mx-auto text-slate-800 font-sans print:shadow-none print:w-[100%] print:max-w-none print:p-0 relative overflow-hidden" id="printable-invoice">
      
      {/* Dynamic Background Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none -rotate-12 select-none">
        <h1 className="text-[280px] font-black uppercase whitespace-nowrap tracking-tighter text-teal-600">HSS</h1>
      </div>

      {/* Invoice Header */}
      <div className="relative z-10 flex justify-between items-start border-b-4 border-teal-500 pb-10">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-teal-500/30">
              <span className="text-4xl font-black italic">H</span>
            </div>
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none mb-1">হাফসা স্মার্ট সলিউশন</h1>
              <div className="flex items-center gap-2">
                <span className="h-0.5 w-6 bg-teal-500 rounded-full"></span>
                <p className="text-[10px] font-black text-teal-600 uppercase tracking-[0.3em]">Premium Digital Services</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-2 pt-2">
            <div className="flex items-center gap-3 text-xs font-bold text-slate-600 bg-teal-50/50 w-fit px-4 py-2 rounded-full border border-teal-100">
              <MapPin size={14} className="text-teal-600" />
              <span>চন্দ্রপুর বাজার, গুরুদাসপুর, নাটোর - ৬৪৪০</span>
            </div>
            <div className="flex items-center gap-3 text-xs font-bold text-slate-600 bg-indigo-50/50 w-fit px-4 py-2 rounded-full border border-indigo-100">
              <Phone size={14} className="text-indigo-600" />
              <span>+৮৮০ ১৭১১-২২৩৩৪৪, +৮৮০ ১৭০০-০০০০০০</span>
            </div>
          </div>
        </div>

        <div className="text-right flex flex-col items-end">
          <div className="bg-slate-900 text-white px-6 py-2 rounded-xl font-black text-xs uppercase tracking-[0.2em] mb-4 flex items-center gap-2 shadow-lg">
            <Sparkles size={12} className="text-teal-400" />
            Official Invoice
          </div>
          <div className="space-y-1">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Transaction ID</p>
            <p className="text-2xl font-black text-slate-900 leading-none">#{data.invoiceNo}</p>
          </div>
          <div className="space-y-1 pt-3">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Issue Date</p>
            <p className="text-xs font-black text-teal-600">{data.date}</p>
          </div>
        </div>
      </div>

      {/* Bill To & Summary Card */}
      <div className="relative z-10 mt-10 grid grid-cols-12 gap-6 items-stretch">
        <div className="col-span-7 bg-slate-50/50 rounded-[2rem] p-8 border border-slate-100 relative overflow-hidden group">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-teal-500/5 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-teal-100 text-teal-600 rounded-lg">
                <User size={16} />
              </div>
              <p className="text-[9px] font-black text-teal-600 uppercase tracking-widest">Customer Details</p>
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-1">{data.customer.name}</h3>
            <div className="space-y-2 pt-1">
              <p className="text-xs font-bold text-slate-600 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-teal-500 rounded-full"></div>
                {data.customer.phone}
              </p>
              <p className="text-xs font-medium text-slate-500 flex items-start gap-2 leading-relaxed">
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-1.5"></div>
                {data.customer.address}
              </p>
            </div>
          </div>
        </div>

        <div className="col-span-5 bg-gradient-to-br from-teal-600 to-indigo-700 rounded-[2rem] p-8 text-white flex flex-col justify-center shadow-2xl shadow-teal-600/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:rotate-12 transition-transform duration-700">
            <CreditCard size={100} />
          </div>
          <div className="relative z-10">
            <p className="text-[9px] font-black uppercase opacity-70 tracking-[0.2em] mb-1">Total Payable</p>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold opacity-80">৳</span>
              <h4 className="text-5xl font-black tracking-tighter">{data.total}</h4>
            </div>
            <div className="mt-4 flex items-center gap-2 text-[9px] font-black bg-white/20 w-fit px-3 py-1.5 rounded-full backdrop-blur-md">
              <ShieldCheck size={12} className="text-teal-300" />
              PAID & VERIFIED
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="relative z-10 mt-10 overflow-hidden rounded-[1.5rem] border border-slate-100 shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-900 text-white">
              <th className="py-4 px-8 text-[9px] font-black uppercase tracking-[0.2em]">Description</th>
              <th className="py-4 px-4 text-center text-[9px] font-black uppercase tracking-[0.2em]">Qty</th>
              <th className="py-4 px-4 text-center text-[9px] font-black uppercase tracking-[0.2em]">Rate</th>
              <th className="py-4 px-8 text-right text-[9px] font-black uppercase tracking-[0.2em]">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.items.map((item, i) => (
              <tr key={i} className="hover:bg-teal-50/30 transition-colors">
                <td className="py-5 px-8">
                  <p className="font-black text-slate-800 text-base mb-0.5">{item.desc}</p>
                  <p className="text-[9px] text-teal-600 font-bold uppercase tracking-widest flex items-center gap-1">
                    <Sparkles size={9} /> Digital Service
                  </p>
                </td>
                <td className="py-5 px-4 text-center">
                  <span className="inline-block px-3 py-1 bg-slate-100 rounded-xl font-black text-xs text-slate-600">{item.qty}</span>
                </td>
                <td className="py-5 px-4 text-center font-bold text-xs text-slate-600">৳ {item.rate}</td>
                <td className="py-5 px-8 text-right font-black text-slate-900 text-lg tracking-tight">৳ {item.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom Summary & Footer */}
      <div className="relative z-10 mt-8 grid grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="p-6 bg-slate-50 rounded-[1.5rem] border border-slate-100 relative">
             <h5 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-3 border-l-4 border-teal-500 pl-3">Terms & Conditions</h5>
             <ul className="text-[9px] text-slate-500 space-y-2 font-medium leading-relaxed">
               <li className="flex items-start gap-2">
                 <CheckCircle2 size={10} className="text-teal-500 mt-0.5 shrink-0" />
                 বিক্রিত পণ্য বা সার্ভিস ফেরত যোগ্য নয়।
               </li>
               <li className="flex items-start gap-2">
                 <CheckCircle2 size={10} className="text-teal-500 mt-0.5 shrink-0" />
                 ওয়ারেন্টির জন্য ইনভয়েসটি সাথে রাখুন।
               </li>
             </ul>
          </div>
          
          <div className="flex items-center gap-4 px-2">
             <div className="w-16 h-16 bg-white border-2 border-slate-100 rounded-xl flex items-center justify-center p-1 shadow-xl shadow-slate-100">
               <img 
                 src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=HSS-INV-${data.invoiceNo}`} 
                 alt="QR Code" 
                 className="w-full h-full object-contain"
               />
             </div>
             <div>
               <p className="text-[9px] font-black text-teal-600 uppercase tracking-widest mb-1">Verify Authenticity</p>
               <p className="text-[10px] font-bold text-slate-400 leading-tight">Scan this code to verify your transaction online.</p>
             </div>
          </div>
        </div>

        <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-2xl shadow-slate-200/50 space-y-4">
           <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
             <span>Sub-Total Amount</span>
             <span className="text-slate-900 font-black">৳ {data.subtotal}</span>
           </div>
           <div className="flex justify-between items-center text-[10px] font-bold text-rose-500 uppercase tracking-widest">
             <span>Special Discount</span>
             <span className="font-black">- ৳ {data.discount}</span>
           </div>
           <div className="h-px bg-slate-100 my-2"></div>
           <div className="flex justify-between items-center py-1">
             <span className="text-sm font-black text-slate-900 uppercase tracking-tighter">Grand Total</span>
             <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-indigo-600 tracking-tighter italic">৳ {data.total}</span>
           </div>
           <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center bg-teal-50 px-4 py-2 rounded-xl">
                <span className="text-[10px] font-black text-teal-700 uppercase tracking-widest">Total Paid</span>
                <span className="text-base font-black text-teal-800">৳ {data.paid}</span>
              </div>
              {data.due > 0 && (
                <div className="flex justify-between items-center bg-rose-50 px-4 py-2 rounded-xl">
                  <span className="text-[10px] font-black text-rose-600 uppercase tracking-widest">Balance Due</span>
                  <span className="text-base font-black text-rose-700">৳ {data.due}</span>
                </div>
              )}
           </div>
        </div>
      </div>

      {/* Footer Signature */}
      <div className="relative z-10 mt-20 pt-10 border-t-2 border-slate-100 flex justify-between items-end">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl border border-teal-100">
            <CheckCircle2 size={32} />
          </div>
          <div>
            <p className="text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] mb-1">Transaction Success</p>
            <p className="text-[10px] text-slate-400 font-bold">Authorized Digital Signature Required</p>
          </div>
        </div>
        
        <div className="text-center">
          <div className="w-56 h-0.5 bg-slate-900 mb-4 opacity-10"></div>
          <p className="text-[11px] font-black text-slate-900 uppercase tracking-[0.4em] mb-1">Manager Signature</p>
          <p className="text-[9px] text-teal-600 font-black uppercase tracking-widest">Hafsa Smart Solution</p>
        </div>
      </div>

      <div className="mt-20 text-center">
        <p className="text-[12px] font-black text-slate-900 uppercase tracking-[1em] opacity-10 italic">Thank you for choosing HSS</p>
      </div>
    </div>
  );
};
