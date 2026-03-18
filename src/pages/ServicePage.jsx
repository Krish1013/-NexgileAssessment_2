import { useState } from 'react';
import { useApp } from '../context/AppContext';
import DataTable from '../components/DataTable';
import Modal, { StatusBadge, Tabs } from '../components/UI';
import { formatCurrency, formatDate } from '../utils/helpers';
import { technicians } from '../data/mockData';
import { Wrench, Calendar, Package, Clock, Plus, User, MapPin } from 'lucide-react';

const timeSlots = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];
const weekDays = ['Mon Jan 8', 'Tue Jan 9', 'Wed Jan 10', 'Thu Jan 11', 'Fri Jan 12'];

export default function ServicePage() {
  const { serviceAppointments, parts, updateServiceStatus, orderPart } = useApp();
  const [activeTab, setActiveTab] = useState('appointments');
  const [selectedAppt, setSelectedAppt] = useState(null);
  const [showNewAppt, setShowNewAppt] = useState(false);
  const [orderModal, setOrderModal] = useState(null);
  const [orderQty, setOrderQty] = useState(10);

  const tabItems = [
    { id: 'appointments', label: 'Appointments', count: serviceAppointments.length },
    { id: 'calendar', label: 'Calendar' },
    { id: 'technicians', label: 'Technicians', count: technicians.length },
    { id: 'parts', label: 'Parts', count: parts.length },
  ];

  const apptColumns = [
    { header: 'Customer', accessor: 'customerName', cell: (row) => (
      <div>
        <p className="font-medium text-text-primary dark:text-white text-sm">{row.customerName}</p>
        <p className="text-xs text-text-secondary">{row.vehicleInfo}</p>
      </div>
    )},
    { header: 'Service', accessor: 'serviceType' },
    { header: 'Date', accessor: 'date', cell: (row) => <span className="text-sm">{formatDate(row.date)} {row.time}</span> },
    { header: 'Technician', accessor: 'technician' },
    { header: 'Bay', accessor: 'bay' },
    { header: 'Est. Cost', accessor: 'estimatedCost', cell: (row) => <span className="font-medium">{formatCurrency(row.estimatedCost)}</span> },
    { header: 'Status', accessor: 'status', cell: (row) => <StatusBadge status={row.status} /> },
    { header: 'Priority', accessor: 'priority', cell: (row) => <StatusBadge status={row.priority} /> },
  ];

  const partColumns = [
    { header: 'Part', accessor: 'name', cell: (row) => (
      <div>
        <p className="font-medium text-text-primary dark:text-white text-sm">{row.name}</p>
        <p className="text-xs text-text-secondary">{row.partNumber}</p>
      </div>
    )},
    { header: 'Category', accessor: 'category' },
    { header: 'Brand', accessor: 'brand' },
    { header: 'Price', accessor: 'price', cell: (row) => <span className="font-medium">${row.price.toFixed(2)}</span> },
    { header: 'Stock', accessor: 'stock', cell: (row) => <span className={`font-medium ${row.stock === 0 ? 'text-red-500' : row.stock <= row.reorderLevel ? 'text-amber-500' : 'text-emerald-500'}`}>{row.stock}</span> },
    { header: 'Status', accessor: 'status', cell: (row) => <StatusBadge status={row.status} /> },
    { header: '', id: 'actions', sortable: false, width: '80px', cell: (row) => (
      <button onClick={(e) => { e.stopPropagation(); setOrderModal(row); }} className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-500">
        Order
      </button>
    )},
  ];

  // Simple calendar data
  const calendarData = {};
  serviceAppointments.forEach(appt => {
    const key = appt.date;
    if (!calendarData[key]) calendarData[key] = [];
    calendarData[key].push(appt);
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary dark:text-white">Service & Parts</h1>
          <p className="text-text-secondary text-sm">Manage workshop appointments and parts inventory</p>
        </div>
        <div className="flex gap-2">
          <Tabs tabs={tabItems} activeTab={activeTab} onChange={setActiveTab} />
        </div>
      </div>

      {/* Appointments Tab */}
      {activeTab === 'appointments' && (
        <DataTable columns={apptColumns} data={serviceAppointments} onRowClick={setSelectedAppt} pageSize={8} />
      )}

      {/* Calendar Tab */}
      {activeTab === 'calendar' && (
        <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark overflow-hidden">
          <div className="grid grid-cols-6 border-b border-border dark:border-border-dark">
            <div className="p-3 bg-gray-50 dark:bg-slate-800" /> {/* Time column header */}
            {weekDays.map(day => (
              <div key={day} className="p-3 text-center border-l border-border dark:border-border-dark bg-gray-50 dark:bg-slate-800">
                <p className="text-xs font-semibold text-text-primary dark:text-white">{day}</p>
              </div>
            ))}
          </div>
          <div className="max-h-[500px] overflow-y-auto">
            {timeSlots.map(time => (
              <div key={time} className="grid grid-cols-6 border-b border-border/50 dark:border-border-dark/50 min-h-[60px]">
                <div className="p-2 flex items-start">
                  <span className="text-xs text-text-secondary font-medium">{time}</span>
                </div>
                {weekDays.map((day, dayIdx) => {
                  const dayDate = `2025-01-${String(8 + dayIdx).padStart(2, '0')}`;
                  const appts = serviceAppointments.filter(a => a.date === dayDate && a.time === time);
                  return (
                    <div key={day} className="p-1 border-l border-border/50 dark:border-border-dark/50">
                      {appts.map(appt => (
                        <div
                          key={appt.id}
                          onClick={() => setSelectedAppt(appt)}
                          className={`p-1.5 rounded text-[10px] cursor-pointer transition-colors ${appt.priority === 'High' ? 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400' : 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'}`}
                        >
                          <p className="font-medium truncate">{appt.customerName}</p>
                          <p className="truncate">{appt.serviceType}</p>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Technicians Tab */}
      {activeTab === 'technicians' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {technicians.map(tech => (
            <div key={tech.id} className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                  {tech.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary dark:text-white">{tech.name}</p>
                  <p className="text-xs text-text-secondary">{tech.specialty}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary">Availability</span>
                  <span className="font-medium text-text-primary dark:text-white">{tech.availability}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary">Active Jobs</span>
                  <span className={`font-medium ${tech.activeJobs > 2 ? 'text-red-500' : 'text-emerald-500'}`}>{tech.activeJobs}</span>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1">
                {tech.certifications.map(cert => (
                  <span key={cert} className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400">{cert}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Parts Tab */}
      {activeTab === 'parts' && (
        <DataTable columns={partColumns} data={parts} pageSize={8} />
      )}

      {/* Appointment Detail Modal */}
      <Modal isOpen={!!selectedAppt} onClose={() => setSelectedAppt(null)} title="Appointment Details" size="md">
        {selectedAppt && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                ['Customer', selectedAppt.customerName],
                ['Vehicle', selectedAppt.vehicleInfo],
                ['Service', selectedAppt.serviceType],
                ['Date/Time', `${formatDate(selectedAppt.date)} ${selectedAppt.time}`],
                ['Duration', `${selectedAppt.duration} min`],
                ['Technician', selectedAppt.technician],
                ['Bay', selectedAppt.bay],
                ['Est. Cost', formatCurrency(selectedAppt.estimatedCost)],
              ].map(([l, v]) => (
                <div key={l}><p className="text-xs text-text-secondary">{l}</p><p className="text-sm font-medium text-text-primary dark:text-white">{v}</p></div>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-text-secondary">Status:</span>
              <StatusBadge status={selectedAppt.status} />
            </div>
            {selectedAppt.notes && (
              <div>
                <p className="text-xs text-text-secondary mb-1">Notes</p>
                <p className="text-sm bg-gray-50 dark:bg-slate-800 p-3 rounded-lg text-text-primary dark:text-white">{selectedAppt.notes}</p>
              </div>
            )}
            {selectedAppt.status !== 'Completed' && (
              <div className="flex gap-2">
                {selectedAppt.status === 'Scheduled' && (
                  <button onClick={() => { updateServiceStatus(selectedAppt.id, 'In Progress'); setSelectedAppt({ ...selectedAppt, status: 'In Progress' }); }} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-500">
                    Start Service
                  </button>
                )}
                {selectedAppt.status === 'In Progress' && (
                  <button onClick={() => { updateServiceStatus(selectedAppt.id, 'Completed'); setSelectedAppt({ ...selectedAppt, status: 'Completed' }); }} className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-500">
                    Complete Service
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Order Parts Modal */}
      <Modal
        isOpen={!!orderModal}
        onClose={() => setOrderModal(null)}
        title="Order Parts"
        size="sm"
        footer={
          <>
            <button onClick={() => setOrderModal(null)} className="px-4 py-2 rounded-lg border border-border dark:border-border-dark text-sm font-medium text-text-primary dark:text-white">Cancel</button>
            <button onClick={() => { if (orderModal) { orderPart(orderModal.id, orderQty); setOrderModal(null); } }} className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-500">Place Order</button>
          </>
        }
      >
        {orderModal && (
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-text-primary dark:text-white">{orderModal.name}</p>
              <p className="text-xs text-text-secondary">{orderModal.partNumber} | Current Stock: {orderModal.stock}</p>
            </div>
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">Order Quantity</label>
              <input type="number" value={orderQty} onChange={e => setOrderQty(Number(e.target.value))} min={1} className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none" />
            </div>
            <div className="p-3 bg-gray-50 dark:bg-slate-800 rounded-lg">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Cost per unit</span>
                <span className="font-medium text-text-primary dark:text-white">${orderModal.cost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="text-text-secondary">Total cost</span>
                <span className="font-bold text-text-primary dark:text-white">${(orderModal.cost * orderQty).toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
