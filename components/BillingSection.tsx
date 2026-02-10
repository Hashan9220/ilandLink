
import React from 'react';
import { FileText, Download, CheckCircle, CreditCard, Send, Search } from 'lucide-react';
import { User } from '../types';

const BillingSection: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Billing & Payments</h2>
            <p className="text-slate-500">Digital invoices and online settlement portal.</p>
          </div>
          <div className="flex items-center space-x-3">
             <button className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-bold flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Download Statements</span>
             </button>
             <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center space-x-2 shadow-lg shadow-blue-200">
                <CreditCard className="w-4 h-4" />
                <span>Bulk Settle</span>
             </button>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="bg-slate-900 rounded-3xl p-6 text-white col-span-1">
             <p className="text-slate-400 font-medium text-sm">Total Outstanding</p>
             <p className="text-4xl font-black mt-2 tracking-tight">$14,280.50</p>
             <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between p-3 bg-white/10 rounded-2xl border border-white/10">
                   <div className="text-xs">
                      <p className="text-white font-bold">Upcoming Due</p>
                      <p className="text-slate-400">Next 48 hours</p>
                   </div>
                   <p className="font-bold text-amber-400">$2,450</p>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/10 rounded-2xl border border-white/10">
                   <div className="text-xs">
                      <p className="text-white font-bold">Overdue</p>
                      <p className="text-slate-400">Past 7 days</p>
                   </div>
                   <p className="font-bold text-red-400">$840</p>
                </div>
             </div>
             <button className="w-full bg-white text-slate-900 py-3 rounded-2xl font-black text-sm mt-6 hover:bg-slate-100 transition-colors">
                Pay Now
             </button>
          </div>

          <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
             <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-bold text-slate-900">Recent Invoices</h3>
                <div className="flex space-x-2">
                   <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input type="text" placeholder="Invoice #..." className="pl-9 pr-4 py-2 rounded-xl bg-slate-50 border-none text-sm outline-none focus:ring-2 focus:ring-blue-100" />
                   </div>
                </div>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead className="bg-slate-50">
                      <tr>
                         <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Invoice #</th>
                         <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Date</th>
                         <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Amount</th>
                         <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                         <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Actions</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                      {[
                         { id: 'INV-2024-001', date: 'Oct 24, 2024', amount: 1250.00, status: 'Paid' },
                         { id: 'INV-2024-002', date: 'Oct 25, 2024', amount: 450.75, status: 'Pending' },
                         { id: 'INV-2024-003', date: 'Oct 26, 2024', amount: 890.20, status: 'Unpaid' },
                         { id: 'INV-2024-004', date: 'Oct 27, 2024', amount: 2100.00, status: 'Paid' },
                         { id: 'INV-2024-005', date: 'Oct 28, 2024', amount: 675.50, status: 'Processing' },
                      ].map((inv) => (
                         <tr key={inv.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4">
                               <div className="flex items-center space-x-2">
                                  <FileText className="w-4 h-4 text-slate-400" />
                                  <span className="font-bold text-slate-900">{inv.id}</span>
                               </div>
                            </td>
                            <td className="px-6 py-4 text-sm font-medium text-slate-600">{inv.date}</td>
                            <td className="px-6 py-4 font-bold text-slate-900">${inv.amount.toFixed(2)}</td>
                            <td className="px-6 py-4">
                               <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                  inv.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' :
                                  inv.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                               }`}>
                                  {inv.status}
                               </span>
                            </td>
                            <td className="px-6 py-4">
                               <div className="flex items-center space-x-3">
                                  <button className="text-slate-400 hover:text-blue-600"><Download className="w-4 h-4" /></button>
                                  <button className="text-slate-400 hover:text-blue-600"><Send className="w-4 h-4" /></button>
                               </div>
                            </td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
             <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-center">
                <button className="text-sm font-bold text-blue-600 hover:underline">View All Billing History</button>
             </div>
          </div>
       </div>
    </div>
  );
};

export default BillingSection;
