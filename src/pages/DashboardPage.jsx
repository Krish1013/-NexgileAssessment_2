import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { KPICard } from '../components/UI';
import { formatCurrency, formatNumber } from '../utils/helpers';
import { dashboardStats, salesTrendData, revenueBreakdownData, inventoryAgingData } from '../data/mockData';
import { DollarSign, TrendingUp, RotateCw, Wrench, Users, Clock, Star, BarChart3 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend } from 'recharts';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const { vehicles, leads, deals, serviceAppointments } = useApp();
  const { currentUser } = useAuth();
  const { notifications } = useNotifications();
  const navigate = useNavigate();

  const availableVehicles = vehicles.filter(v => v.status === 'Available').length;
  const activeLeads = leads.filter(l => !['Closed Won', 'Closed Lost'].includes(l.status)).length;
  const pendingDeals = deals.filter(d => d.status !== 'Completed').length;
  const upcomingServices = serviceAppointments.filter(s => s.status === 'Scheduled').length;

  const recentLeads = leads.filter(l => l.status === 'New').slice(0, 3);
  const recentDeals = deals.slice(0, 3);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary dark:text-white">
            Welcome back, {currentUser?.name?.split(' ')[0] || 'User'} 👋
          </h1>
          <p className="text-text-secondary text-sm mt-1">Here's what's happening at your dealership today</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => navigate('/sales')} className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-500 transition-colors">
            View Leads
          </button>
          <button onClick={() => navigate('/deals')} className="px-4 py-2 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark text-text-primary dark:text-white text-sm font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
            New Deal
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Total Sales" value={formatCurrency(dashboardStats.totalSales.value)} change={dashboardStats.totalSales.change} icon={DollarSign} color="blue" />
        <KPICard title="Conversion Rate" value={`${dashboardStats.conversionRate.value}%`} change={dashboardStats.conversionRate.change} icon={TrendingUp} color="green" />
        <KPICard title="Inventory Turnover" value={dashboardStats.inventoryTurnover.value} change={dashboardStats.inventoryTurnover.change} icon={RotateCw} color="purple" />
        <KPICard title="Service Revenue" value={formatCurrency(dashboardStats.serviceRevenue.value)} change={dashboardStats.serviceRevenue.change} icon={Wrench} color="amber" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Trend */}
        <div className="lg:col-span-2 bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
          <h3 className="text-sm font-semibold text-text-primary dark:text-white mb-4">Sales Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={salesTrendData}>
              <defs>
                <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip
                contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9', fontSize: '12px' }}
                formatter={(value) => [`$${formatNumber(value)}`, '']}
              />
              <Area type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} fill="url(#salesGrad)" />
              <Area type="monotone" dataKey="target" stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 5" fill="none" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Breakdown */}
        <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
          <h3 className="text-sm font-semibold text-text-primary dark:text-white mb-4">Revenue Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={revenueBreakdownData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                {revenueBreakdownData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9', fontSize: '12px' }}
                formatter={(value) => [formatCurrency(value), '']}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {revenueBreakdownData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-text-secondary">{item.name}</span>
                </div>
                <span className="font-medium text-text-primary dark:text-white">{formatCurrency(item.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Stats */}
        <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
          <h3 className="text-sm font-semibold text-text-primary dark:text-white mb-4">Quick Overview</h3>
          <div className="space-y-4">
            {[
              { label: 'Available Vehicles', value: availableVehicles, icon: BarChart3, color: 'text-blue-500' },
              { label: 'Active Leads', value: activeLeads, icon: Users, color: 'text-purple-500' },
              { label: 'Pending Deals', value: pendingDeals, icon: Clock, color: 'text-amber-500' },
              { label: 'Upcoming Services', value: upcomingServices, icon: Wrench, color: 'text-emerald-500' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between py-2 border-b border-border/50 dark:border-border-dark/50 last:border-0">
                <div className="flex items-center gap-3">
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                  <span className="text-sm text-text-secondary">{item.label}</span>
                </div>
                <span className="text-lg font-bold text-text-primary dark:text-white">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Leads */}
        <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-text-primary dark:text-white">New Leads</h3>
            <button onClick={() => navigate('/sales')} className="text-xs text-blue-500 hover:text-blue-600 font-medium">View All</button>
          </div>
          <div className="space-y-3">
            {recentLeads.map(lead => (
              <div key={lead.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-slate-800/50 hover:bg-gray-100 dark:hover:bg-slate-800 cursor-pointer transition-colors" onClick={() => navigate('/sales')}>
                <div>
                  <p className="text-sm font-medium text-text-primary dark:text-white">{lead.customerName}</p>
                  <p className="text-xs text-text-secondary">{lead.vehicleName}</p>
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 font-medium">{lead.source}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory Aging */}
        <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
          <h3 className="text-sm font-semibold text-text-primary dark:text-white mb-4">Inventory Aging</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={inventoryAgingData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
              <XAxis dataKey="range" tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip
                contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9', fontSize: '12px' }}
              />
              <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
