
import React, { useState, useMemo } from 'react';
import { UserRole, User } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import OrderPortal from './components/OrderPortal';
import InventoryManager from './components/InventoryManager';
import LogisticsTracker from './components/LogisticsTracker';
import BillingSection from './components/BillingSection';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentUser, setCurrentUser] = useState<User>({
    id: 'u-001',
    name: 'Sarah Johnson',
    role: UserRole.HO_MANAGER, // Default to HO for previewing everything
    region: 'Central'
  });

  const handleRoleChange = (role: UserRole) => {
    setCurrentUser(prev => ({ ...prev, role }));
    // Reset to a safe tab for the new role
    if (role === UserRole.RETAILER) setActiveTab('orders');
    else if (role === UserRole.LOGISTICS) setActiveTab('logistics');
    else setActiveTab('dashboard');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard user={currentUser} />;
      case 'orders': return <OrderPortal user={currentUser} />;
      case 'inventory': return <InventoryManager user={currentUser} />;
      case 'logistics': return <LogisticsTracker user={currentUser} />;
      case 'billing': return <BillingSection user={currentUser} />;
      default: return <Dashboard user={currentUser} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        userRole={currentUser.role} 
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          user={currentUser} 
          onRoleChange={handleRoleChange} 
        />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto h-full">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
