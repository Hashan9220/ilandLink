
import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Legend, Cell, PieChart, Pie 
} from 'recharts';
import { 
  TrendingUp, TrendingDown, Package, Truck, AlertTriangle, CheckCircle,
  MapPin, Clock
} from 'lucide-react';
import { User, UserRole } from '../types';

const data = [
  { name: 'Mon', sales: 4000, deliveries: 240 },
  { name: 'Tue', sales: 3000, deliveries: 198 },
  { name: 'Wed', sales: 2000, deliveries: 150 },
  { name: 'Thu', sales: 2780, deliveries: 210 },
  { name: 'Fri', sales: 1890, deliveries: 170 },
  { name: 'Sat', sales: 2390, deliveries: 180 },
  { name: 'Sun', sales: 3490, deliveries: 250 },
];

const rdcPerformance = [
  { name: 'North', efficiency: 94, volume: 1200 },
  { name: 'South', efficiency: 88, volume: 1500 },
  { name: 'East', efficiency: 91, volume: 900 },
  { name: 'West', efficiency: 96, volume: 1100 },
  { name: 'Central', efficiency: 98, volume: 2200 },
];

const stockDistribution = [
  { name: 'Beverages', value: 400 },
  { name: 'Foods', value: 300 },
  { name: 'Cleaning', value: 200 },
  { name: 'Care', value: 100 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Network Insights</h1>
          <p className="text-slate-500 mt-1">Real-time operational metrics across all regions.</p>
        </div>
        <div className="flex items-center space-x-3 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
          <Clock className="w-4 h-4 text-slate-400" />
          <span className="text-sm font-medium text-slate-600">Last synced: Just now</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Sales', value: '$124,500', sub: '+12.5%', icon: <TrendingUp className="text-blue-600" />, trend: 'up' },
          { label: 'Active Deliveries', value: '842', sub: '24 Pending', icon: <Truck className="text-emerald-600" />, trend: 'up' },
          { label: 'Stock Alerts', value: '12', sub: 'Critical Levels', icon: <AlertTriangle className="text-amber-600" />, trend: 'down' },
          { label: 'Fulfillment Rate', value: '98.2%', sub: '+0.5%', icon: <CheckCircle className="text-blue-600" />, trend: 'up' },
        ].map((kpi, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-blue-50 transition-colors">
                {kpi.icon}
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                kpi.trend === 'up' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {kpi.sub}
              </span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{kpi.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-900 flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-blue-500" />
              <span>Weekly Sales Performance</span>
            </h3>
            <select className="text-sm border-none bg-slate-50 px-3 py-1 rounded-lg font-semibold text-slate-600">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                />
                <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={3} dot={{r: 4, fill: '#3b82f6'}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stock Breakdown */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-8 flex items-center space-x-2">
            <Package className="w-5 h-5 text-emerald-500" />
            <span>Stock by Category</span>
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stockDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stockDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{paddingTop: '20px'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* RDC Performance List */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6 flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-blue-500" />
            <span>RDC Operational Health</span>
          </h3>
          <div className="space-y-4">
            {rdcPerformance.map((rdc) => (
              <div key={rdc.name} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                    {rdc.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{rdc.name} Region</p>
                    <p className="text-xs text-slate-500">Vol: {rdc.volume} units</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900">{rdc.efficiency}% Efficient</p>
                  <div className="w-32 bg-slate-200 h-2 rounded-full mt-1 overflow-hidden">
                    <div 
                      className="bg-blue-600 h-full rounded-full transition-all duration-1000" 
                      style={{ width: `${rdc.efficiency}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Alerts / Updates */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6">Recent System Events</h3>
          <div className="space-y-6">
            {[
              { type: 'transfer', text: 'Stock transfer initiated from Central to North RDC', time: '12m ago', color: 'bg-blue-100 text-blue-600' },
              { type: 'alert', text: 'Low stock alert: Bottled Water in West Region', time: '1h ago', color: 'bg-amber-100 text-amber-600' },
              { type: 'success', text: 'Morning delivery routes optimized for South RDC', time: '2h ago', color: 'bg-emerald-100 text-emerald-600' },
              { type: 'info', text: 'New retail partner "Green Market" added to Network', time: '4h ago', color: 'bg-slate-100 text-slate-600' },
            ].map((event, idx) => (
              <div key={idx} className="flex space-x-4">
                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${event.color.split(' ')[1].replace('text-', 'bg-')}`}></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-800 leading-tight">{event.text}</p>
                  <p className="text-xs text-slate-400 mt-1">{event.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
