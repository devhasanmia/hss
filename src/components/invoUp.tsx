import React from 'react';
import { Mail, Phone, MapPin, Globe, CheckCircle2, User, Calendar, Hash, CreditCard } from 'lucide-react';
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
        <div className="bg-white p-10 max-w-[850px] mx-auto text-slate-800 font-sans print:p-8 print:m-0 relative overflow-hidden" id="printable-invoice">

            {/* Decorative Background Watermark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none -rotate-12">
                <h1 className="text-[200px] font-black uppercase whitespace-nowrap">HAFSA SMART</h1>
            </div>

            {/* Invoice Header */}
            <div className="relative z-10 flex justify-between items-start">
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-teal-600 rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-teal-600/30">
                            <span className="text-4xl font-black italic">H</span>
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none mb-1">হাফসা স্মার্ট সলিউশন</h1>
                            <p className="text-[10px] font-black text-teal-600 uppercase tracking-[0.3em]">Premium Digital Services</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2 pt-2">
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                            <MapPin size={14} className="text-teal-600" />
                            <span>চন্দ্রপুর বাজার, গুরুদাসপুর, নাটোর - ৬৪৪০</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                            <Phone size={14} className="text-teal-600" />
                            <span>+৮৮০ ১৭১১-২২৩৩৪৪, +৮৮০ ১৭০০-০০০০০০</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                            <Globe size={14} className="text-teal-600" />
                            <span>www.hafsasmart.com</span>
                        </div>
                    </div>
                </div>

                <div className="text-right flex flex-col items-end gap-2">
                    <div className="bg-slate-900 text-white px-6 py-2 rounded-lg font-black text-xs uppercase tracking-widest mb-4">
                        Official Invoice
                    </div>
                    <div className="space-y-1">
                        <div className="flex items-center justify-end gap-2 text-xs font-bold text-slate-400">
                            <Hash size={12} /> INVOICE NO
                        </div>
                        <p className="text-2xl font-black text-slate-900">#{data.invoiceNo}</p>
                    </div>
                    <div className="space-y-1 pt-2">
                        <div className="flex items-center justify-end gap-2 text-xs font-bold text-slate-400">
                            <Calendar size={12} /> DATE
                        </div>
                        <p className="text-sm font-black text-slate-700">{data.date}</p>
                    </div>
                </div>
            </div>

            {/* Bill To Section */}
            <div className="relative z-10 mt-12 grid grid-cols-12 gap-8 items-stretch">
                <div className="col-span-7 bg-slate-50 rounded-[2rem] p-8 border border-slate-100 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <User size={64} className="text-teal-600" />
                    </div>
                    <div className="relative z-10">
                        <p className="text-[10px] font-black text-teal-600 uppercase tracking-widest mb-4 border-b border-teal-100 pb-2 w-fit">Bill Recipient</p>
                        <h3 className="text-2xl font-black text-slate-900 mb-2">{data.customer.name}</h3>
                        <div className="space-y-2">
                            <p className="text-xs font-bold text-slate-600 flex items-center gap-2">
                                <Phone size={12} className="text-slate-400" /> {data.customer.phone}
                            </p>
                            <p className="text-xs font-medium text-slate-500 flex items-start gap-2 leading-relaxed">
                                <MapPin size={12} className="text-slate-400 mt-0.5 shrink-0" /> {data.customer.address}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-span-5 bg-teal-600 rounded-[2rem] p-8 text-white flex flex-col justify-center shadow-xl shadow-teal-600/20">
                    <p className="text-[10px] font-black uppercase opacity-70 tracking-widest mb-1">Total Payable Amount</p>
                    <div className="flex items-baseline gap-2">
                        <span className="text-sm font-bold opacity-80">৳</span>
                        <h4 className="text-5xl font-black tracking-tighter">{data.total}</h4>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-[10px] font-bold bg-white/10 w-fit px-3 py-1 rounded-full">
                        <CheckCircle2 size={12} /> Payment Via Cash / Mobile
                    </div>
                </div>
            </div>

            {/* Table Section */}
            <div className="relative z-10 mt-12 overflow-hidden rounded-[1.5rem] border border-slate-100">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-900 text-white">
                            <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest">Service / Item Description</th>
                            <th className="py-5 px-6 text-center text-[10px] font-black uppercase tracking-widest">Qty</th>
                            <th className="py-5 px-6 text-center text-[10px] font-black uppercase tracking-widest">Price</th>
                            <th className="py-5 px-8 text-right text-[10px] font-black uppercase tracking-widest">Subtotal</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {data.items.map((item, i) => (
                            <tr key={i} className="hover:bg-slate-50 transition-colors">
                                <td className="py-6 px-8">
                                    <p className="font-black text-slate-800 text-base">{item.desc}</p>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Digital Service</p>
                                </td>
                                <td className="py-6 px-6 text-center">
                                    <span className="inline-block px-3 py-1 bg-slate-100 rounded-lg font-black text-xs text-slate-600">{item.qty}</span>
                                </td>
                                <td className="py-6 px-6 text-center font-bold text-slate-600">৳ {item.rate}</td>
                                <td className="py-6 px-8 text-right font-black text-slate-900 text-lg">৳ {item.total}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Financial Breakdown */}
            <div className="relative z-10 mt-10 grid grid-cols-2 gap-12">
                <div className="space-y-6">
                    <div className="p-6 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                        <h5 className="text-[10px] font-black text-slate-800 uppercase tracking-widest mb-3">Important Notice:</h5>
                        <ul className="text-[9px] text-slate-500 space-y-2 font-medium italic">
                            <li className="flex items-start gap-2"><div className="w-1 h-1 bg-teal-500 rounded-full mt-1"></div> বিক্রিত পণ্য বা প্রদানকৃত সার্ভিস ফেরত যোগ্য নয়।</li>
                            <li className="flex items-start gap-2"><div className="w-1 h-1 bg-teal-500 rounded-full mt-1"></div> ইনভয়েসটি যত্ন করে রাখুন, ওয়ারেন্টির জন্য প্রয়োজন হতে পারে।</li>
                            <li className="flex items-start gap-2"><div className="w-1 h-1 bg-teal-500 rounded-full mt-1"></div> হাফসা স্মার্ট সলিউশন উন্নত সেবায় সর্বদা অঙ্গীকারবদ্ধ।</li>
                        </ul>
                    </div>
                    <div className="flex items-center gap-4 px-2">
                        <div className="w-16 h-16 bg-white border border-slate-200 rounded-xl flex items-center justify-center p-2">
                            {/* QR Code Placeholder */}
                            <div className="w-full h-full bg-slate-800 rounded-[2px] relative overflow-hidden flex flex-col items-center justify-center gap-0.5">
                                <div className="w-full h-0.5 bg-teal-500 absolute top-1/2 shadow-[0_0_10px_#14b8a6]"></div>
                                {[1, 2, 3].map(i => <div key={i} className="w-full h-1 bg-white/20"></div>)}
                            </div>
                        </div>
                        <div>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Scan to verify</p>
                            <p className="text-[10px] font-bold text-slate-800">Visit our website for more services</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm space-y-4">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-500">
                        <span>SUB TOTAL (সাবটোটাল)</span>
                        <span className="text-slate-800 font-black">৳ {data.subtotal}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs font-bold text-rose-500">
                        <span>DISCOUNT (ডিসকাউন্ট)</span>
                        <span className="font-black">- ৳ {data.discount}</span>
                    </div>
                    <div className="h-px bg-slate-100 my-2"></div>
                    <div className="flex justify-between items-center pb-2">
                        <span className="text-sm font-black text-slate-900">GRAND TOTAL</span>
                        <span className="text-2xl font-black text-teal-600 italic">৳ {data.total}</span>
                    </div>
                    <div className="space-y-2 pt-2">
                        <div className="flex justify-between items-center text-[10px] font-black text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl">
                            <span>PAID AMOUNT (পরিশোধ)</span>
                            <span>৳ {data.paid}</span>
                        </div>
                        {data.due > 0 && (
                            <div className="flex justify-between items-center text-[10px] font-black text-rose-600 bg-rose-50 px-4 py-2 rounded-xl">
                                <span>DUE BALANCE (বাকি)</span>
                                <span>৳ {data.due}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Footer Branding */}
            <div className="relative z-10 mt-20 pt-10 border-t-2 border-slate-900 border-dashed flex justify-between items-end">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-900 text-white rounded-lg">
                        <CheckCircle2 size={24} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">Verified Transaction</p>
                        <p className="text-[9px] text-slate-400 font-bold uppercase">Computer Generated Document</p>
                    </div>
                </div>

                <div className="text-center space-y-3">
                    <div className="w-48 h-px bg-slate-900 mb-2"></div>
                    <p className="text-[10px] font-black text-slate-900 uppercase tracking-[0.3em]">Authorized Signature</p>
                    <p className="text-[8px] text-slate-400 font-bold">Hafsa Smart Solution Authority</p>
                </div>
            </div>

            <div className="mt-16 text-center">
                <p className="text-[11px] font-black text-slate-900 uppercase tracking-[0.5em] opacity-30 italic">Thank you for choosing Hafsa Smart Solution</p>
            </div>
        </div>
    );
};
