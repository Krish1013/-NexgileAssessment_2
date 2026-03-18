import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import DataTable from '../components/DataTable';
import { StatusBadge } from '../components/UI';
import { formatCurrency, formatDate, getStatusColor } from '../utils/helpers';
import { Users, Phone, Mail, MapPin, Calendar, ArrowLeft, ShoppingCart, Wrench } from 'lucide-react';

export default function CustomersPage() {
  const { customerId } = useParams();
  const navigate = useNavigate();
  const { customers, deals, serviceAppointments, leads } = useApp();

  if (customerId) {
    const customer = customers.find(c => c.id === customerId);
    if (!customer) return <div className="text-center py-12 text-text-secondary">Customer not found</div>;

    const customerDeals = deals.filter(d => d.customerId === customerId);
    const customerServices = serviceAppointments.filter(s => s.customerId === customerId);
    const customerLeads = leads.filter(l => l.customerId === customerId);

    return (
      <div className="space-y-6 animate-fade-in">
        <button onClick={() => navigate('/customers')} className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary dark:hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Customers
        </button>

        {/* Profile Header */}
        <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-6">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
              {customer.firstName[0]}{customer.lastName[0]}
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-text-primary dark:text-white">{customer.firstName} {customer.lastName}</h1>
              <div className="flex flex-wrap gap-4 mt-2 text-sm text-text-secondary">
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {customer.email}</span>
                <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {customer.phone}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {customer.address}</span>
              </div>
              <div className="flex flex-wrap gap-3 mt-3">
                <span className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-medium">{customer.type}</span>
                <span className="px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs font-medium">Credit: {customer.creditScore}</span>
                <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-slate-700 text-text-secondary text-xs font-medium">Since {formatDate(customer.createdAt)}</span>
              </div>
            </div>
          </div>
          {customer.notes && (
            <div className="mt-4 p-3 bg-gray-50 dark:bg-slate-800 rounded-lg">
              <p className="text-xs text-text-secondary">Notes</p>
              <p className="text-sm text-text-primary dark:text-white">{customer.notes}</p>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Purchases', value: customer.totalPurchases, icon: ShoppingCart, color: 'text-blue-500' },
            { label: 'Service Visits', value: customer.totalServiceVisits, icon: Wrench, color: 'text-emerald-500' },
            { label: 'Active Deals', value: customerDeals.filter(d => d.status !== 'Completed').length, icon: Calendar, color: 'text-purple-500' },
            { label: 'Active Leads', value: customerLeads.filter(l => !['Closed Won','Closed Lost'].includes(l.status)).length, icon: Users, color: 'text-amber-500' },
          ].map(s => (
            <div key={s.label} className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-4">
              <s.icon className={`w-5 h-5 ${s.color} mb-2`} />
              <p className="text-2xl font-bold text-text-primary dark:text-white">{s.value}</p>
              <p className="text-xs text-text-secondary">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Purchase History */}
        <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
          <h3 className="text-sm font-semibold text-text-primary dark:text-white mb-4 flex items-center gap-2">
            <ShoppingCart className="w-4 h-4 text-blue-500" /> Purchase History
          </h3>
          {customerDeals.length === 0 ? (
            <p className="text-sm text-text-secondary text-center py-4">No purchase history</p>
          ) : (
            <div className="space-y-2">
              {customerDeals.map(deal => (
                <div key={deal.id} onClick={() => navigate('/deals')} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-slate-800/50 hover:bg-gray-100 dark:hover:bg-slate-800 cursor-pointer transition-colors">
                  <div>
                    <p className="text-sm font-medium text-text-primary dark:text-white">{deal.vehicleName}</p>
                    <p className="text-xs text-text-secondary">{deal.id} • {deal.type} • {formatDate(deal.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-text-primary dark:text-white">{formatCurrency(deal.totalPrice)}</p>
                    <StatusBadge status={deal.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Service History */}
        <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
          <h3 className="text-sm font-semibold text-text-primary dark:text-white mb-4 flex items-center gap-2">
            <Wrench className="w-4 h-4 text-emerald-500" /> Service History
          </h3>
          {customerServices.length === 0 ? (
            <p className="text-sm text-text-secondary text-center py-4">No service history</p>
          ) : (
            <div className="space-y-2">
              {customerServices.map(svc => (
                <div key={svc.id} onClick={() => navigate('/service')} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-slate-800/50 hover:bg-gray-100 dark:hover:bg-slate-800 cursor-pointer transition-colors">
                  <div>
                    <p className="text-sm font-medium text-text-primary dark:text-white">{svc.serviceType}</p>
                    <p className="text-xs text-text-secondary">{svc.vehicleInfo} • {formatDate(svc.date)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-text-primary dark:text-white">{formatCurrency(svc.estimatedCost)}</p>
                    <StatusBadge status={svc.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Customer List
  const columns = [
    { header: 'Customer', accessor: 'firstName', cell: (row) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          {row.firstName[0]}{row.lastName[0]}
        </div>
        <div>
          <p className="font-medium text-text-primary dark:text-white text-sm">{row.firstName} {row.lastName}</p>
          <p className="text-xs text-text-secondary">{row.email}</p>
        </div>
      </div>
    )},
    { header: 'Phone', accessor: 'phone' },
    { header: 'Type', accessor: 'type', cell: (row) => (
      <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">{row.type}</span>
    )},
    { header: 'Credit', accessor: 'creditScore', cell: (row) => (
      <span className={`font-medium ${row.creditScore >= 750 ? 'text-emerald-500' : row.creditScore >= 670 ? 'text-amber-500' : 'text-red-500'}`}>{row.creditScore}</span>
    )},
    { header: 'Purchases', accessor: 'totalPurchases' },
    { header: 'Service Visits', accessor: 'totalServiceVisits' },
    { header: 'Since', accessor: 'createdAt', cell: (row) => <span className="text-xs">{formatDate(row.createdAt)}</span> },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-text-primary dark:text-white">Customers</h1>
        <p className="text-text-secondary text-sm">{customers.length} customers</p>
      </div>
      <DataTable columns={columns} data={customers} onRowClick={(row) => navigate(`/customers/${row.id}`)} pageSize={10} />
    </div>
  );
}
