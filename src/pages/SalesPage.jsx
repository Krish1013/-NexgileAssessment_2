import { useState } from 'react';
import { useApp } from '../context/AppContext';
import DataTable from '../components/DataTable';
import { StatusBadge, Tabs } from '../components/UI';
import { formatCurrency, formatDate, getStatusColor } from '../utils/helpers';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Phone, Globe, Mail, Share2, ChevronRight } from 'lucide-react';

const sourceIcons = { Website: Globe, Phone: Phone, Referral: Share2, 'Walk-in': UserPlus, 'Social Media': Share2, 'Email Campaign': Mail };
const pipelineStages = ['New', 'Contacted', 'Negotiation', 'Closed Won', 'Closed Lost'];

export default function SalesPage() {
  const { leads, updateLeadStatus } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('table');
  const [selectedLead, setSelectedLead] = useState(null);

  const tabItems = [
    { id: 'table', label: 'List View' },
    { id: 'kanban', label: 'Pipeline' },
  ];

  const handleStatusChange = (leadId, newStatus) => {
    updateLeadStatus(leadId, newStatus);
  };

  const columns = [
    { header: 'Lead', accessor: 'customerName', cell: (row) => (
      <div>
        <p className="font-medium text-text-primary dark:text-white text-sm">{row.customerName}</p>
        <p className="text-xs text-text-secondary">{row.id}</p>
      </div>
    )},
    { header: 'Vehicle Interest', accessor: 'vehicleName', cell: (row) => <span className="text-sm">{row.vehicleName}</span> },
    { header: 'Source', accessor: 'source', cell: (row) => {
      const Icon = sourceIcons[row.source] || Globe;
      return (
        <div className="flex items-center gap-2">
          <Icon className="w-3.5 h-3.5 text-text-secondary" />
          <span className="text-sm">{row.source}</span>
        </div>
      );
    }},
    { header: 'Status', accessor: 'status', cell: (row) => <StatusBadge status={row.status} /> },
    { header: 'Priority', accessor: 'priority', cell: (row) => <StatusBadge status={row.priority} /> },
    { header: 'Est. Value', accessor: 'estimatedValue', cell: (row) => <span className="font-medium">{formatCurrency(row.estimatedValue)}</span> },
    { header: 'Assigned', accessor: 'assignedTo' },
    { header: 'Created', accessor: 'createdAt', cell: (row) => <span className="text-xs">{formatDate(row.createdAt)}</span> },
  ];

  // Kanban
  const kanbanColumns = pipelineStages.map(stage => ({
    stage,
    leads: leads.filter(l => l.status === stage),
    color: stage === 'New' ? 'border-blue-400' : stage === 'Contacted' ? 'border-purple-400' : stage === 'Negotiation' ? 'border-amber-400' : stage === 'Closed Won' ? 'border-emerald-400' : 'border-red-400',
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary dark:text-white">Sales & Leads</h1>
          <p className="text-text-secondary text-sm">{leads.length} total leads</p>
        </div>
        <Tabs tabs={tabItems} activeTab={activeTab} onChange={setActiveTab} />
      </div>

      {activeTab === 'table' ? (
        <DataTable columns={columns} data={leads} onRowClick={setSelectedLead} pageSize={10} />
      ) : (
        /* Kanban Board */
        <div className="flex gap-4 overflow-x-auto pb-4">
          {kanbanColumns.map(col => (
            <div key={col.stage} className="min-w-[260px] max-w-[280px]">
              <div className={`border-t-2 ${col.color} bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-3`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-text-primary dark:text-white">{col.stage}</h3>
                  <span className="text-xs bg-gray-100 dark:bg-slate-700 px-2 py-0.5 rounded-full text-text-secondary font-medium">{col.leads.length}</span>
                </div>
                <div className="space-y-2">
                  {col.leads.map(lead => (
                    <div
                      key={lead.id}
                      onClick={() => setSelectedLead(lead)}
                      className="p-3 bg-gray-50 dark:bg-slate-800/50 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors group"
                    >
                      <p className="text-sm font-medium text-text-primary dark:text-white">{lead.customerName}</p>
                      <p className="text-xs text-text-secondary mt-1 truncate">{lead.vehicleName}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs font-medium text-blue-600 dark:text-blue-400">{formatCurrency(lead.estimatedValue)}</span>
                        <StatusBadge status={lead.priority} />
                      </div>
                    </div>
                  ))}
                  {col.leads.length === 0 && (
                    <p className="text-xs text-text-secondary text-center py-4">No leads</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lead Detail Drawer */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSelectedLead(null)} />
          <div className="relative w-full max-w-md bg-surface dark:bg-surface-dark h-full overflow-y-auto animate-slide-in shadow-2xl">
            <div className="sticky top-0 bg-surface dark:bg-surface-dark border-b border-border dark:border-border-dark p-4 flex items-center justify-between z-10">
              <h2 className="text-lg font-semibold text-text-primary dark:text-white">Lead Details</h2>
              <button onClick={() => setSelectedLead(null)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 text-text-secondary">✕</button>
            </div>
            <div className="p-4 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-text-primary dark:text-white">{selectedLead.customerName}</h3>
                <p className="text-text-secondary text-sm">{selectedLead.id}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-xs text-text-secondary">Status</p><StatusBadge status={selectedLead.status} /></div>
                <div><p className="text-xs text-text-secondary">Priority</p><StatusBadge status={selectedLead.priority} /></div>
                <div><p className="text-xs text-text-secondary">Source</p><p className="text-sm font-medium text-text-primary dark:text-white">{selectedLead.source}</p></div>
                <div><p className="text-xs text-text-secondary">Assigned To</p><p className="text-sm font-medium text-text-primary dark:text-white">{selectedLead.assignedTo}</p></div>
                <div><p className="text-xs text-text-secondary">Vehicle</p><p className="text-sm font-medium text-text-primary dark:text-white">{selectedLead.vehicleName}</p></div>
                <div><p className="text-xs text-text-secondary">Est. Value</p><p className="text-sm font-medium text-text-primary dark:text-white">{formatCurrency(selectedLead.estimatedValue)}</p></div>
                <div><p className="text-xs text-text-secondary">Created</p><p className="text-sm font-medium text-text-primary dark:text-white">{formatDate(selectedLead.createdAt)}</p></div>
                <div><p className="text-xs text-text-secondary">Last Contact</p><p className="text-sm font-medium text-text-primary dark:text-white">{formatDate(selectedLead.lastContact)}</p></div>
              </div>
              {selectedLead.notes && (
                <div>
                  <p className="text-xs text-text-secondary mb-1">Notes</p>
                  <p className="text-sm text-text-primary dark:text-white bg-gray-50 dark:bg-slate-800 p-3 rounded-lg">{selectedLead.notes}</p>
                </div>
              )}
              {/* Pipeline Actions */}
              {!['Closed Won', 'Closed Lost'].includes(selectedLead.status) && (
                <div>
                  <p className="text-xs text-text-secondary mb-2">Move to Stage</p>
                  <div className="flex flex-wrap gap-2">
                    {pipelineStages.filter(s => s !== selectedLead.status).map(stage => (
                      <button key={stage} onClick={() => { handleStatusChange(selectedLead.id, stage); setSelectedLead({ ...selectedLead, status: stage }); }} className="px-3 py-1.5 rounded-lg border border-border dark:border-border-dark text-xs font-medium hover:bg-gray-50 dark:hover:bg-slate-700 text-text-primary dark:text-white transition-colors">
                        {stage}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {/* Cross-link */}
              {selectedLead.status === 'Negotiation' && (
                <button
                  onClick={() => { setSelectedLead(null); navigate('/deals', { state: { fromLead: selectedLead } }); }}
                  className="w-full py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-500 flex items-center justify-center gap-2 transition-colors"
                >
                  Create Deal <ChevronRight className="w-4 h-4" />
                </button>
              )}
              {selectedLead.customerId && (
                <button
                  onClick={() => { setSelectedLead(null); navigate(`/customers/${selectedLead.customerId}`); }}
                  className="w-full py-2.5 border border-border dark:border-border-dark rounded-lg text-sm font-medium text-text-primary dark:text-white hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                >
                  View Customer Profile
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
