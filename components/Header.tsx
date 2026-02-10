
import React from 'react';
import { Bell, Search, User as UserIcon, LogOut } from 'lucide-react';
import { User, UserRole } from '../types';

interface HeaderProps {
  user: User;
  onRoleChange: (role: UserRole) => void;
}

const Header: React.FC<HeaderProps> = ({ user, onRoleChange }) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-30 shadow-sm">
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search products, orders, RDCs..." 
            className="w-full pl-10 pr-4 py-2 rounded-full bg-slate-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all text-sm outline-none"
          />
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2 px-3 py-1 bg-slate-50 rounded-full border border-slate-200">
           <span className="text-xs font-semibold text-slate-500">Preview As:</span>
           <select 
            value={user.role} 
            onChange={(e) => onRoleChange(e.target.value as UserRole)}
            className="bg-transparent text-xs font-bold text-blue-600 outline-none cursor-pointer"
           >
             <option value={UserRole.HO_MANAGER}>HO Manager</option>
             <option value={UserRole.RETAILER}>Retailer</option>
             <option value={UserRole.RDC_STAFF}>RDC Staff</option>
             <option value={UserRole.LOGISTICS}>Logistics</option>
           </select>
        </div>

        <button className="relative p-2 text-slate-500 hover:text-blue-600 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center space-x-3 border-l border-slate-200 pl-6">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900">{user.name}</p>
            <p className="text-xs text-slate-500 font-medium">{user.role.replace('_', ' ')} • {user.region}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 border border-blue-200">
            <UserIcon className="w-5 h-5" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
