
import React from 'react';
import { Package, ArrowLeftRight, AlertCircle, FileSpreadsheet, Plus, Filter } from 'lucide-react';
import { MOCK_PRODUCTS, RDCs } from '../constants';
import { User } from '../types';

const InventoryManager: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Real-Time Inventory</h2>
          <p className="text-slate-500">Managing {MOCK_PRODUCTS.length} SKUs across {RDCs.length} Distribution Centres.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 bg-white px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold hover:bg-slate-50 transition-colors">
            <ArrowLeftRight className="w-4 h-4 text-blue-600" />
            <span>Branch Transfer</span>
          </button>
          <button className="flex items-center space-x-2 bg-blue-600 px-4 py-2.5 rounded-xl text-white text-sm font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            <span>Add Stock</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Out of Stock', value: '3 items', icon: <AlertCircle className="w-5 h-5 text-red-500" />, color: 'bg-red-50' },
          { label: 'Low Stock Alerts', value: '18 items', icon: <AlertCircle className="w-5 h-5 text-amber-500" />, color: 'bg-amber-50' },
          { label: 'Total Value', value: '$842,500', icon: <Package className="w-5 h-5 text-blue-500" />, color: 'bg-blue-50' },
        ].map((stat, idx) => (
          <div key={idx} className={`${stat.color} p-5 rounded-2xl flex items-center space-x-4 border border-slate-100 shadow-sm`}>
            <div className="bg-white p-3 rounded-xl shadow-sm">
              {stat.icon}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-600">{stat.label}</p>
              <p className="text-xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-4">
             <div className="relative">
               <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
               <select className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none">
                 <option>All RDCs</option>
                 {RDCs.map(rdc => <option key={rdc}>{rdc}</option>)}
               </select>
             </div>
             <div className="relative">
               <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
               <select className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none">
                 <option>All Categories</option>
                 <option>Beverages</option>
                 <option>Food</option>
               </select>
             </div>
          </div>
          <button className="text-blue-600 font-bold text-sm flex items-center space-x-1 hover:underline">
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/80">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Product SKU</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Global Stock</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Availability (RDC)</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_PRODUCTS.map((product, idx) => {
                const stock = Math.floor(Math.random() * 2000) + 50;
                const status = stock < 200 ? 'Low' : stock < 100 ? 'Critical' : 'Healthy';
                return (
                  <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <img src={product.image} className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <p className="font-bold text-slate-900">{product.name}</p>
                          <p className="text-xs text-slate-400">ID: {product.id.toUpperCase()}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-600">{product.category}</td>
                    <td className="px-6 py-4 font-bold text-slate-900">{stock.toLocaleString()} {product.unit}s</td>
                    <td className="px-6 py-4">
                       <div className="flex -space-x-2">
                         {RDCs.map((rdc, i) => (
                           <div key={i} className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-500" title={`${rdc}: ${Math.floor(stock/5)}`}>
                             {rdc[0]}
                           </div>
                         ))}
                       </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${
                        status === 'Healthy' ? 'bg-emerald-100 text-emerald-700' : 
                        status === 'Low' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-blue-600 hover:text-blue-800 font-bold text-sm">Transfer</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InventoryManager;
