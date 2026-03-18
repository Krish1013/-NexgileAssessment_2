import { useApp } from '../context/AppContext';
import { formatCurrency, formatNumber } from '../utils/helpers';
import { inventoryAgingData, salesTrendData, conversionFunnelData, forecastData, revenueBreakdownData } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, FunnelChart, PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUp, Package, Target, Clock } from 'lucide-react';

export default function AnalyticsPage() {
  const { vehicles, leads, deals } = useApp();

  const avgDaysInInventory = vehicles.length > 0 ? Math.round(vehicles.reduce((sum, v) => sum + v.daysInInventory, 0) / vehicles.length) : 0;
  const totalInventoryValue = vehicles.filter(v => v.status !== 'Sold').reduce((sum, v) => sum + v.price, 0);
  const turnRate = 8.5;
  const daysSupply = Math.round(vehicles.filter(v => v.status === 'Available').length / (deals.length / 30 || 1));

  const closedWon = leads.filter(l => l.status === 'Closed Won').length;
  const totalLeads = leads.length;
  const conversionRate = totalLeads > 0 ? ((closedWon / totalLeads) * 100).toFixed(1) : 0;

  const salesByRep = {};
  deals.forEach(d => {
    if (!salesByRep[d.salesPerson]) salesByRep[d.salesPerson] = { name: d.salesPerson, deals: 0, revenue: 0 };
    salesByRep[d.salesPerson].deals++;
    salesByRep[d.salesPerson].revenue += d.totalPrice;
  });
  const repData = Object.values(salesByRep);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-text-primary dark:text-white">Analytics</h1>
        <p className="text-text-secondary text-sm">Advanced dealership performance insights</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Inventory Turn Rate', value: turnRate, suffix: 'x', icon: Package, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
          { label: 'Days Supply', value: daysSupply, suffix: ' days', icon: Clock, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
          { label: 'Conversion Rate', value: `${conversionRate}`, suffix: '%', icon: Target, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
          { label: 'Total Inventory Value', value: formatCurrency(totalInventoryValue), suffix: '', icon: TrendingUp, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
        ].map(kpi => (
          <div key={kpi.label} className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 rounded-xl ${kpi.bg} flex items-center justify-center`}>
                <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              </div>
              <p className="text-xs text-text-secondary">{kpi.label}</p>
            </div>
            <p className="text-2xl font-bold text-text-primary dark:text-white">{kpi.value}{kpi.suffix}</p>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inventory Aging */}
        <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
          <h3 className="text-sm font-semibold text-text-primary dark:text-white mb-4">Inventory Aging Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={inventoryAgingData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
              <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9', fontSize: '12px' }} />
              <Bar dataKey="count" name="Vehicles" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              <Bar dataKey="value" name="Value ($)" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
          <h3 className="text-sm font-semibold text-text-primary dark:text-white mb-4">Sales Conversion Funnel</h3>
          <div className="space-y-3">
            {conversionFunnelData.map((stage, idx) => {
              const maxVal = conversionFunnelData[0].value;
              const pct = (stage.value / maxVal * 100).toFixed(0);
              const convPct = idx > 0 ? ((stage.value / conversionFunnelData[idx - 1].value) * 100).toFixed(0) : 100;
              return (
                <div key={stage.stage}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-text-primary dark:text-white">{stage.stage}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-text-primary dark:text-white">{formatNumber(stage.value)}</span>
                      {idx > 0 && <span className="text-[10px] text-text-secondary">({convPct}%)</span>}
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-slate-800 rounded-full h-7">
                    <div
                      className="h-7 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-end pr-2 transition-all duration-500"
                      style={{ width: `${Math.max(pct, 8)}%` }}
                    >
                      <span className="text-[10px] text-white font-medium">{pct}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Performance by Rep */}
        <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
          <h3 className="text-sm font-semibold text-text-primary dark:text-white mb-4">Sales Performance by Rep</h3>
          {repData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={repData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={v => `$${v / 1000}k`} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} width={100} />
                <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9', fontSize: '12px' }} formatter={(v) => [formatCurrency(v), '']} />
                <Bar dataKey="revenue" fill="#10b981" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-text-secondary text-center py-8">No data available</p>
          )}
        </div>

        {/* Forecast */}
        <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
          <h3 className="text-sm font-semibold text-text-primary dark:text-white mb-4">Sales Forecast (Next 5 Months)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={forecastData}>
              <defs>
                <linearGradient id="forecastGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="rangeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#94a3b8" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#94a3b8" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:opacity-20" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9', fontSize: '12px' }} formatter={v => [formatCurrency(v), '']} />
              <Area type="monotone" dataKey="upper" stroke="none" fill="url(#rangeGrad)" />
              <Area type="monotone" dataKey="lower" stroke="none" fill="transparent" />
              <Line type="monotone" dataKey="forecast" stroke="#06b6d4" strokeWidth={2.5} dot={{ fill: '#06b6d4', stroke: '#06b6d4', r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-3 justify-center text-xs text-text-secondary">
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-cyan-500 rounded" /> Forecast</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-gray-200/40 dark:bg-slate-600/30 rounded" /> Confidence Range</span>
          </div>
        </div>
      </div>

      {/* Revenue Mix */}
      <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
        <h3 className="text-sm font-semibold text-text-primary dark:text-white mb-4">Revenue Mix</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={revenueBreakdownData} cx="50%" cy="50%" outerRadius={100} innerRadius={50} paddingAngle={3} dataKey="value">
                {revenueBreakdownData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9', fontSize: '12px' }} formatter={v => [formatCurrency(v), '']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col justify-center space-y-3">
            {revenueBreakdownData.map(item => {
              const total = revenueBreakdownData.reduce((s, d) => s + d.value, 0);
              const pct = ((item.value / total) * 100).toFixed(1);
              return (
                <div key={item.name} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-text-primary dark:text-white">{item.name}</span>
                      <span className="text-sm font-bold text-text-primary dark:text-white">{formatCurrency(item.value)}</span>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-slate-800 rounded-full h-1.5 mt-1">
                      <div className="h-1.5 rounded-full" style={{ width: `${pct}%`, backgroundColor: item.color }} />
                    </div>
                  </div>
                  <span className="text-xs text-text-secondary w-12 text-right">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
