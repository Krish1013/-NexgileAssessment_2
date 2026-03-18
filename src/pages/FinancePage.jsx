import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/UI';
import { formatCurrency } from '../utils/helpers';
import { financeProducts } from '../data/mockData';
import { Shield, FileText, Check, CreditCard, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function FinancePage() {
  const { deals } = useApp();
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [loanStatus, setLoanStatus] = useState({});
  const [signingStep, setSigningStep] = useState(0);
  const [showSigning, setShowSigning] = useState(false);

  const pendingDeals = deals.filter(d => d.status === 'Pending Finance' || d.status === 'In Progress');
  const deal = selectedDeal || pendingDeals[0];

  const toggleProduct = (id) => {
    setSelectedProducts(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]);
  };

  const totalProducts = selectedProducts.reduce((sum, id) => {
    const p = financeProducts.find(fp => fp.id === id);
    return sum + (p?.price || 0);
  }, 0);

  const simulateLoanApproval = (dealId) => {
    setLoanStatus(prev => ({ ...prev, [dealId]: 'Pending' }));
    setTimeout(() => {
      setLoanStatus(prev => ({ ...prev, [dealId]: Math.random() > 0.2 ? 'Approved' : 'Rejected' }));
    }, 2000);
  };

  const signingDocs = ['Purchase Agreement', 'Loan Contract', 'Insurance Forms', 'Title Transfer', 'Warranty Agreement'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-text-primary dark:text-white">Finance & Insurance</h1>
        <p className="text-text-secondary text-sm">Manage F&I products, loan approvals, and document signing</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Deals */}
        <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
          <h3 className="text-sm font-semibold text-text-primary dark:text-white mb-4 flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-blue-500" /> Pending Deals
          </h3>
          <div className="space-y-2">
            {pendingDeals.length === 0 ? (
              <p className="text-sm text-text-secondary text-center py-8">No pending deals</p>
            ) : pendingDeals.map(d => (
              <button
                key={d.id}
                onClick={() => setSelectedDeal(d)}
                className={`w-full p-3 rounded-lg border text-left transition-all ${selectedDeal?.id === d.id ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-border dark:border-border-dark hover:bg-gray-50 dark:hover:bg-slate-800'}`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-text-primary dark:text-white">{d.customerName}</p>
                    <p className="text-xs text-text-secondary">{d.vehicleName}</p>
                  </div>
                  <StatusBadge status={d.status} />
                </div>
                <p className="text-sm font-bold text-text-primary dark:text-white mt-2">{formatCurrency(d.totalPrice)}</p>
              </button>
            ))}
          </div>
        </div>

        {/* F&I Products */}
        <div className="lg:col-span-2 space-y-6">
          {/* Loan Approval */}
          <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
            <h3 className="text-sm font-semibold text-text-primary dark:text-white mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-purple-500" /> Loan Approval
            </h3>
            {deal ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 bg-gray-50 dark:bg-slate-800 rounded-lg">
                  <div><p className="text-[10px] text-text-secondary">Customer</p><p className="text-sm font-medium text-text-primary dark:text-white">{deal.customerName}</p></div>
                  <div><p className="text-[10px] text-text-secondary">Loan Amount</p><p className="text-sm font-medium text-text-primary dark:text-white">{formatCurrency(deal.loanAmount)}</p></div>
                  <div><p className="text-[10px] text-text-secondary">APR</p><p className="text-sm font-medium text-text-primary dark:text-white">{deal.apr}%</p></div>
                  <div><p className="text-[10px] text-text-secondary">Monthly</p><p className="text-sm font-medium text-text-primary dark:text-white">{formatCurrency(deal.monthlyPayment)}</p></div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => simulateLoanApproval(deal.id)}
                    disabled={loanStatus[deal?.id] === 'Pending'}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-500 disabled:opacity-50 flex items-center gap-2"
                  >
                    {loanStatus[deal?.id] === 'Pending' ? <><Clock className="w-4 h-4 animate-spin" /> Processing...</> : 'Submit for Approval'}
                  </button>
                  {loanStatus[deal?.id] === 'Approved' && (
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 animate-fade-in">
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">Approved</span>
                    </div>
                  )}
                  {loanStatus[deal?.id] === 'Rejected' && (
                    <div className="flex items-center gap-2 text-red-500 animate-fade-in">
                      <XCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">Rejected — Try different terms</span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-sm text-text-secondary">Select a deal to process</p>
            )}
          </div>

          {/* Product Selection */}
          <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
            <h3 className="text-sm font-semibold text-text-primary dark:text-white mb-4">F&I Products</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {financeProducts.map(product => (
                <button
                  key={product.id}
                  onClick={() => toggleProduct(product.id)}
                  className={`p-4 rounded-lg border text-left transition-all ${selectedProducts.includes(product.id) ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 ring-1 ring-blue-500' : 'border-border dark:border-border-dark hover:bg-gray-50 dark:hover:bg-slate-800'}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-text-primary dark:text-white">{product.name}</p>
                      <p className="text-xs text-text-secondary mt-1">{product.description}</p>
                      <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-gray-100 dark:bg-slate-700 text-text-secondary">{product.type}</span>
                    </div>
                    <div className="text-right ml-3">
                      <p className="text-sm font-bold text-text-primary dark:text-white">{formatCurrency(product.price)}</p>
                      {selectedProducts.includes(product.id) && <Check className="w-5 h-5 text-blue-600 dark:text-blue-400 ml-auto mt-1" />}
                    </div>
                  </div>
                </button>
              ))}
            </div>
            {selectedProducts.length > 0 && (
              <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/15 rounded-lg border border-blue-200 dark:border-blue-800 flex justify-between items-center">
                <span className="text-sm text-blue-700 dark:text-blue-400">{selectedProducts.length} product(s) selected</span>
                <span className="text-lg font-bold text-blue-700 dark:text-blue-400">{formatCurrency(totalProducts)}</span>
              </div>
            )}
          </div>

          {/* Document Signing */}
          <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-text-primary dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-500" /> Document Signing
              </h3>
              {!showSigning && (
                <button onClick={() => setShowSigning(true)} className="px-3 py-1.5 bg-amber-500 text-white rounded-lg text-xs font-medium hover:bg-amber-400">
                  Start Signing
                </button>
              )}
            </div>
            {showSigning ? (
              <div className="space-y-3">
                {signingDocs.map((doc, idx) => (
                  <div key={doc} className={`flex items-center justify-between p-3 rounded-lg border transition-all ${idx < signingStep ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/15' : idx === signingStep ? 'border-blue-300 bg-blue-50 dark:border-blue-700 dark:bg-blue-900/15' : 'border-border dark:border-border-dark'}`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${idx < signingStep ? 'bg-emerald-500 text-white' : idx === signingStep ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-slate-700 text-text-secondary'}`}>
                        {idx < signingStep ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                      </div>
                      <span className={`text-sm ${idx <= signingStep ? 'font-medium text-text-primary dark:text-white' : 'text-text-secondary'}`}>{doc}</span>
                    </div>
                    {idx === signingStep && (
                      <button onClick={() => setSigningStep(s => s + 1)} className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-500">
                        Sign
                      </button>
                    )}
                    {idx < signingStep && <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">Signed ✓</span>}
                  </div>
                ))}
                {signingStep >= signingDocs.length && (
                  <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800 text-center animate-fade-in">
                    <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">All Documents Signed!</p>
                    <p className="text-xs text-emerald-600 dark:text-emerald-500">Deal is ready for delivery</p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-text-secondary">Click "Start Signing" to begin the document signing process</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
