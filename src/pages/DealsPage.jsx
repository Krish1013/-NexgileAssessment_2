import { useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import DataTable from '../components/DataTable';
import Modal, { StatusBadge, Tabs } from '../components/UI';
import { formatCurrency, calculateEMI, calculateTax, calculateFees } from '../utils/helpers';
import { FileText, Plus, Calculator, ChevronRight, ChevronLeft, Check } from 'lucide-react';

export default function DealsPage() {
  const { vehicles, customers, leads, deals, addDeal, updateDealStatus } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(0);
  const [selectedDeal, setSelectedDeal] = useState(null);

  const fromLead = location.state?.fromLead;

  const [dealForm, setDealForm] = useState({
    vehicleId: fromLead?.vehicleInterest || '',
    customerId: fromLead?.customerId || '',
    customerName: fromLead?.customerName || '',
    leadId: fromLead?.id || '',
    type: 'Purchase',
    salePrice: '',
    tradeInValue: 0,
    tradeInVehicle: '',
    downPayment: 0,
    apr: 4.9,
    term: 60,
  });

  const selectedVehicle = vehicles.find(v => v.id === dealForm.vehicleId);
  const salePrice = dealForm.salePrice ? Number(dealForm.salePrice) : (selectedVehicle?.price || 0);
  const taxes = calculateTax(salePrice);
  const fees = calculateFees(salePrice);
  const totalPrice = salePrice + taxes + fees.total - dealForm.tradeInValue;
  const loanAmount = totalPrice - dealForm.downPayment;
  const monthlyPayment = calculateEMI(loanAmount, dealForm.apr, dealForm.term);

  const availableVehicles = vehicles.filter(v => v.status === 'Available');

  const handleCreateDeal = () => {
    const newDeal = {
      ...dealForm,
      vehicleName: selectedVehicle?.name || '',
      salePrice,
      loanAmount,
      monthlyPayment: Math.round(monthlyPayment * 100) / 100,
      taxes,
      fees: fees.total,
      totalPrice: Math.round(totalPrice * 100) / 100,
      status: 'In Progress',
      salesPerson: 'John Sales',
      financeManager: 'Tom Finance',
      closedAt: null,
    };
    addDeal(newDeal);
    setShowWizard(false);
    setWizardStep(0);
    setDealForm({ vehicleId: '', customerId: '', customerName: '', leadId: '', type: 'Purchase', salePrice: '', tradeInValue: 0, tradeInVehicle: '', downPayment: 0, apr: 4.9, term: 60 });
  };

  const columns = [
    { header: 'Deal', accessor: 'id', cell: (row) => (
      <div>
        <p className="font-medium text-text-primary dark:text-white text-sm">{row.id}</p>
        <p className="text-xs text-text-secondary">{row.type}</p>
      </div>
    )},
    { header: 'Customer', accessor: 'customerName' },
    { header: 'Vehicle', accessor: 'vehicleName', cell: (row) => <span className="text-sm truncate max-w-[180px] block">{row.vehicleName}</span> },
    { header: 'Sale Price', accessor: 'salePrice', cell: (row) => <span className="font-medium">{formatCurrency(row.salePrice)}</span> },
    { header: 'Monthly', accessor: 'monthlyPayment', cell: (row) => <span className="text-sm">{formatCurrency(row.monthlyPayment)}/mo</span> },
    { header: 'Status', accessor: 'status', cell: (row) => <StatusBadge status={row.status} /> },
  ];

  const wizardSteps = ['Select Vehicle', 'Customer Info', 'Deal Structure', 'Summary'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary dark:text-white">Deals & Desking</h1>
          <p className="text-text-secondary text-sm">{deals.length} deals</p>
        </div>
        <button onClick={() => { setShowWizard(true); setWizardStep(0); }} className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-500 transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" /> Create Deal
        </button>
      </div>

      <DataTable columns={columns} data={deals} onRowClick={setSelectedDeal} pageSize={10} emptyMessage="No deals yet. Create your first deal!" />

      {/* Deal Detail Modal */}
      <Modal isOpen={!!selectedDeal} onClose={() => setSelectedDeal(null)} title="Deal Summary" size="lg">
        {selectedDeal && (
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-text-primary dark:text-white">{selectedDeal.vehicleName}</h2>
                <p className="text-text-secondary">{selectedDeal.id} • {selectedDeal.type}</p>
              </div>
              <StatusBadge status={selectedDeal.status} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-xl">
              {[
                ['Customer', selectedDeal.customerName],
                ['Sale Price', formatCurrency(selectedDeal.salePrice)],
                ['Trade-In', selectedDeal.tradeInValue ? formatCurrency(selectedDeal.tradeInValue) : 'None'],
                ['Down Payment', formatCurrency(selectedDeal.downPayment)],
                ['Loan Amount', formatCurrency(selectedDeal.loanAmount)],
                ['APR', `${selectedDeal.apr}%`],
                ['Term', `${selectedDeal.term} months`],
                ['Monthly Payment', formatCurrency(selectedDeal.monthlyPayment)],
                ['Taxes', formatCurrency(selectedDeal.taxes)],
                ['Fees', formatCurrency(selectedDeal.fees)],
                ['Total Price', formatCurrency(selectedDeal.totalPrice)],
                ['Sales Person', selectedDeal.salesPerson],
              ].map(([l, v]) => (
                <div key={l}><p className="text-xs text-text-secondary">{l}</p><p className="text-sm font-semibold text-text-primary dark:text-white">{v}</p></div>
              ))}
            </div>
            {selectedDeal.status !== 'Completed' && (
              <div className="flex gap-2">
                {selectedDeal.status === 'In Progress' && (
                  <button onClick={() => { updateDealStatus(selectedDeal.id, 'Pending Finance'); setSelectedDeal({ ...selectedDeal, status: 'Pending Finance' }); }} className="px-4 py-2 bg-amber-500 text-white rounded-lg text-sm font-medium hover:bg-amber-400">
                    Send to Finance
                  </button>
                )}
                {selectedDeal.status === 'Pending Finance' && (
                  <button onClick={() => { updateDealStatus(selectedDeal.id, 'Completed'); setSelectedDeal({ ...selectedDeal, status: 'Completed' }); }} className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-500">
                    Mark Completed
                  </button>
                )}
                <button onClick={() => { setSelectedDeal(null); navigate(`/customers/${selectedDeal.customerId}`); }} className="px-4 py-2 border border-border dark:border-border-dark rounded-lg text-sm font-medium text-text-primary dark:text-white hover:bg-gray-50 dark:hover:bg-slate-700">
                  View Customer
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Deal Creation Wizard */}
      <Modal isOpen={showWizard} onClose={() => setShowWizard(false)} title="Create New Deal" size="xl">
        <div>
          {/* Stepper */}
          <div className="flex items-center justify-between mb-8">
            {wizardSteps.map((step, idx) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${idx <= wizardStep ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-slate-700 text-text-secondary'}`}>
                  {idx < wizardStep ? <Check className="w-4 h-4" /> : idx + 1}
                </div>
                <span className={`ml-2 text-xs font-medium hidden sm:block ${idx <= wizardStep ? 'text-blue-600 dark:text-blue-400' : 'text-text-secondary'}`}>{step}</span>
                {idx < wizardSteps.length - 1 && <div className={`w-8 sm:w-16 h-0.5 mx-2 ${idx < wizardStep ? 'bg-blue-600' : 'bg-gray-200 dark:bg-slate-700'}`} />}
              </div>
            ))}
          </div>

          {/* Step 0: Vehicle */}
          {wizardStep === 0 && (
            <div className="space-y-3 max-h-80 overflow-y-auto">
              <p className="text-sm font-medium text-text-primary dark:text-white mb-2">Select a Vehicle</p>
              {availableVehicles.map(v => (
                <button
                  key={v.id}
                  onClick={() => setDealForm(p => ({ ...p, vehicleId: v.id, salePrice: String(v.price) }))}
                  className={`w-full p-3 rounded-lg border text-left transition-all flex items-center justify-between ${dealForm.vehicleId === v.id ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-border dark:border-border-dark hover:bg-gray-50 dark:hover:bg-slate-800'}`}
                >
                  <div>
                    <p className="text-sm font-medium text-text-primary dark:text-white">{v.name}</p>
                    <p className="text-xs text-text-secondary">{v.color} | {v.engine} | Stock #{v.stock}</p>
                  </div>
                  <span className="text-sm font-bold text-text-primary dark:text-white">{formatCurrency(v.price)}</span>
                </button>
              ))}
            </div>
          )}

          {/* Step 1: Customer */}
          {wizardStep === 1 && (
            <div className="space-y-4">
              <p className="text-sm font-medium text-text-primary dark:text-white mb-2">Select or Enter Customer</p>
              <select
                value={dealForm.customerId}
                onChange={(e) => {
                  const c = customers.find(c => c.id === e.target.value);
                  setDealForm(p => ({ ...p, customerId: e.target.value, customerName: c ? `${c.firstName} ${c.lastName}` : '' }));
                }}
                className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none"
              >
                <option value="">Select customer...</option>
                {customers.map(c => <option key={c.id} value={c.id}>{c.firstName} {c.lastName}</option>)}
              </select>
              <p className="text-xs text-text-secondary text-center">or</p>
              <input
                type="text"
                placeholder="Enter customer name"
                value={dealForm.customerName}
                onChange={(e) => setDealForm(p => ({ ...p, customerName: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none"
              />
            </div>
          )}

          {/* Step 2: Deal Structure */}
          {wizardStep === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-text-secondary mb-1">Deal Type</label>
                  <select value={dealForm.type} onChange={e => setDealForm(p => ({ ...p, type: e.target.value }))} className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none">
                    <option>Purchase</option>
                    <option>Lease</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-text-secondary mb-1">Sale Price</label>
                  <input type="number" value={dealForm.salePrice} onChange={e => setDealForm(p => ({ ...p, salePrice: e.target.value }))} className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-text-secondary mb-1">Trade-In Value</label>
                  <input type="number" value={dealForm.tradeInValue} onChange={e => setDealForm(p => ({ ...p, tradeInValue: Number(e.target.value) }))} className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-text-secondary mb-1">Trade-In Vehicle</label>
                  <input type="text" value={dealForm.tradeInVehicle} onChange={e => setDealForm(p => ({ ...p, tradeInVehicle: e.target.value }))} placeholder="e.g. 2019 Honda Accord" className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-text-secondary mb-1">Down Payment</label>
                  <input type="number" value={dealForm.downPayment} onChange={e => setDealForm(p => ({ ...p, downPayment: Number(e.target.value) }))} className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-text-secondary mb-1">APR %</label>
                  <input type="number" step="0.1" value={dealForm.apr} onChange={e => setDealForm(p => ({ ...p, apr: Number(e.target.value) }))} className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-text-secondary mb-1">Term (months)</label>
                  <div className="flex gap-2">
                    {[24, 36, 48, 60, 72, 84].map(t => (
                      <button key={t} onClick={() => setDealForm(p => ({ ...p, term: t }))} className={`px-3 py-2 rounded-lg text-xs font-medium flex-1 ${dealForm.term === t ? 'bg-blue-600 text-white' : 'border border-border dark:border-border-dark text-text-primary dark:text-white hover:bg-gray-50 dark:hover:bg-slate-700'}`}>
                        {t}mo
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Calculator */}
              <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center gap-2 mb-3">
                  <Calculator className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-300">Payment Calculator</h4>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div><p className="text-[10px] text-blue-600/70 dark:text-blue-400/70">Sale Price</p><p className="text-sm font-bold text-blue-900 dark:text-blue-300">{formatCurrency(salePrice)}</p></div>
                  <div><p className="text-[10px] text-blue-600/70 dark:text-blue-400/70">Tax (8%)</p><p className="text-sm font-bold text-blue-900 dark:text-blue-300">{formatCurrency(taxes)}</p></div>
                  <div><p className="text-[10px] text-blue-600/70 dark:text-blue-400/70">Fees</p><p className="text-sm font-bold text-blue-900 dark:text-blue-300">{formatCurrency(fees.total)}</p></div>
                  <div><p className="text-[10px] text-blue-600/70 dark:text-blue-400/70">Trade-In</p><p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">-{formatCurrency(dealForm.tradeInValue)}</p></div>
                </div>
                <div className="mt-3 pt-3 border-t border-blue-200 dark:border-blue-700 flex items-center justify-between">
                  <div><p className="text-[10px] text-blue-600/70 dark:text-blue-400/70">Total Due</p><p className="text-lg font-bold text-blue-900 dark:text-blue-300">{formatCurrency(totalPrice)}</p></div>
                  <div className="text-right"><p className="text-[10px] text-blue-600/70 dark:text-blue-400/70">Est. Monthly ({dealForm.term}mo @ {dealForm.apr}%)</p><p className="text-2xl font-bold text-blue-900 dark:text-blue-300">{formatCurrency(Math.round(monthlyPayment))}</p></div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Summary */}
          {wizardStep === 3 && (
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded-xl space-y-3">
                <h3 className="font-semibold text-text-primary dark:text-white flex items-center gap-2"><FileText className="w-4 h-4" /> Deal Summary</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><p className="text-xs text-text-secondary">Vehicle</p><p className="font-medium text-text-primary dark:text-white">{selectedVehicle?.name || 'N/A'}</p></div>
                  <div><p className="text-xs text-text-secondary">Customer</p><p className="font-medium text-text-primary dark:text-white">{dealForm.customerName || 'N/A'}</p></div>
                  <div><p className="text-xs text-text-secondary">Deal Type</p><p className="font-medium text-text-primary dark:text-white">{dealForm.type}</p></div>
                  <div><p className="text-xs text-text-secondary">Sale Price</p><p className="font-medium text-text-primary dark:text-white">{formatCurrency(salePrice)}</p></div>
                  <div><p className="text-xs text-text-secondary">Tax</p><p className="font-medium text-text-primary dark:text-white">{formatCurrency(taxes)}</p></div>
                  <div><p className="text-xs text-text-secondary">Fees</p><p className="font-medium text-text-primary dark:text-white">{formatCurrency(fees.total)}</p></div>
                  <div><p className="text-xs text-text-secondary">Trade-In</p><p className="font-medium text-emerald-600">-{formatCurrency(dealForm.tradeInValue)}</p></div>
                  <div><p className="text-xs text-text-secondary">Down Payment</p><p className="font-medium text-text-primary dark:text-white">{formatCurrency(dealForm.downPayment)}</p></div>
                </div>
                <div className="pt-3 border-t border-border dark:border-border-dark flex justify-between items-center">
                  <div><p className="text-xs text-text-secondary">Total</p><p className="text-xl font-bold text-text-primary dark:text-white">{formatCurrency(totalPrice)}</p></div>
                  <div className="text-right"><p className="text-xs text-text-secondary">Monthly Payment</p><p className="text-xl font-bold text-blue-600 dark:text-blue-400">{formatCurrency(Math.round(monthlyPayment))}/mo</p></div>
                </div>
              </div>
              {/* Fee Breakdown */}
              <div className="p-3 bg-amber-50 dark:bg-amber-900/15 rounded-lg border border-amber-200 dark:border-amber-800">
                <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-2">Fee Breakdown</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  {Object.entries(fees).filter(([k]) => k !== 'total').map(([k, v]) => (
                    <div key={k} className="flex justify-between"><span className="text-amber-600 dark:text-amber-500 capitalize">{k.replace(/([A-Z])/g, ' $1')}</span><span className="font-medium text-amber-800 dark:text-amber-300">{formatCurrency(v)}</span></div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-border dark:border-border-dark">
            <button onClick={() => setWizardStep(s => Math.max(0, s - 1))} disabled={wizardStep === 0} className="px-4 py-2 rounded-lg border border-border dark:border-border-dark text-sm font-medium text-text-primary dark:text-white hover:bg-gray-50 dark:hover:bg-slate-700 disabled:opacity-30 flex items-center gap-1">
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
            {wizardStep < 3 ? (
              <button onClick={() => setWizardStep(s => s + 1)} disabled={(wizardStep === 0 && !dealForm.vehicleId) || (wizardStep === 1 && !dealForm.customerName)} className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 disabled:opacity-30 flex items-center gap-1">
                Next <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button onClick={handleCreateDeal} className="px-6 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500 flex items-center gap-2">
                <Check className="w-4 h-4" /> Create Deal
              </button>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
}
