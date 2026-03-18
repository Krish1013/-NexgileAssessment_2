import { useState } from 'react';
import { useApp } from '../context/AppContext';
import DataTable from '../components/DataTable';
import Modal, { StatusBadge, Tabs } from '../components/UI';
import { formatCurrency, getStatusColor, getTradeInValue } from '../utils/helpers';
import { Car, Filter, X, Calculator, Eye } from 'lucide-react';

export default function InventoryPage() {
  const { vehicles } = useApp();
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({ brand: '', fuelType: '', status: '', priceMin: '', priceMax: '' });
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [showTradeIn, setShowTradeIn] = useState(false);
  const [tradeIn, setTradeIn] = useState({ year: 2020, make: '', model: '', mileage: 50000, condition: 'Good' });
  const [tradeInResult, setTradeInResult] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  const brands = [...new Set(vehicles.map(v => v.brand))].sort();
  const fuelTypes = [...new Set(vehicles.map(v => v.fuelType))].sort();

  const filteredVehicles = vehicles.filter(v => {
    if (activeTab === 'available' && v.status !== 'Available') return false;
    if (activeTab === 'transit' && v.status !== 'In Transit') return false;
    if (activeTab === 'sold' && v.status !== 'Sold') return false;
    if (filters.brand && v.brand !== filters.brand) return false;
    if (filters.fuelType && v.fuelType !== filters.fuelType) return false;
    if (filters.status && v.status !== filters.status) return false;
    if (filters.priceMin && v.price < Number(filters.priceMin)) return false;
    if (filters.priceMax && v.price > Number(filters.priceMax)) return false;
    return true;
  });

  const columns = [
    { header: 'Vehicle', accessor: 'name', cell: (row) => (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 flex items-center justify-center flex-shrink-0">
          <Car className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <div>
          <p className="font-medium text-text-primary dark:text-white text-sm">{row.name}</p>
          <p className="text-xs text-text-secondary">Stock #{row.stock}</p>
        </div>
      </div>
    )},
    { header: 'Brand', accessor: 'brand' },
    { header: 'Fuel', accessor: 'fuelType' },
    { header: 'Price', accessor: 'price', cell: (row) => <span className="font-semibold text-text-primary dark:text-white">{formatCurrency(row.price)}</span> },
    { header: 'MSRP', accessor: 'msrp', cell: (row) => <span className="text-text-secondary">{formatCurrency(row.msrp)}</span> },
    { header: 'Days', accessor: 'daysInInventory', cell: (row) => (
      <span className={`font-medium ${row.daysInInventory > 60 ? 'text-red-500' : row.daysInInventory > 30 ? 'text-amber-500' : 'text-emerald-500'}`}>
        {row.daysInInventory}d
      </span>
    )},
    { header: 'Status', accessor: 'status', cell: (row) => <StatusBadge status={row.status} /> },
    { header: '', id: 'actions', sortable: false, width: '50px', cell: (row) => (
      <button onClick={(e) => { e.stopPropagation(); setSelectedVehicle(row); }} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 text-text-secondary">
        <Eye className="w-4 h-4" />
      </button>
    )},
  ];

  const calcTradeIn = () => {
    const value = getTradeInValue(tradeIn.year, tradeIn.make, tradeIn.model, tradeIn.mileage, tradeIn.condition);
    setTradeInResult(value);
  };

  const activeFilters = Object.values(filters).filter(Boolean).length;
  const clearFilters = () => setFilters({ brand: '', fuelType: '', status: '', priceMin: '', priceMax: '' });

  const tabItems = [
    { id: 'all', label: 'All', count: vehicles.length },
    { id: 'available', label: 'Available', count: vehicles.filter(v => v.status === 'Available').length },
    { id: 'transit', label: 'In Transit', count: vehicles.filter(v => v.status === 'In Transit').length },
    { id: 'sold', label: 'Sold', count: vehicles.filter(v => v.status === 'Sold').length },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary dark:text-white">Vehicle Inventory</h1>
          <p className="text-text-secondary text-sm">{filteredVehicles.length} vehicles</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowTradeIn(true)} className="px-4 py-2 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark text-text-primary dark:text-white text-sm font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-2">
            <Calculator className="w-4 h-4" /> Trade-In
          </button>
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className={`px-4 py-2 text-sm font-medium rounded-lg flex items-center gap-2 transition-colors ${activeFilters > 0 ? 'bg-blue-600 text-white' : 'bg-surface dark:bg-surface-dark border border-border dark:border-border-dark text-text-primary dark:text-white hover:bg-gray-50 dark:hover:bg-slate-700'}`}
          >
            <Filter className="w-4 h-4" /> Filters {activeFilters > 0 && `(${activeFilters})`}
          </button>
        </div>
      </div>

      {/* Filter Panel */}
      {filterOpen && (
        <div className="bg-surface dark:bg-surface-dark rounded-xl border border-border dark:border-border-dark p-4 animate-fade-in">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-text-primary dark:text-white">Filters</h3>
            {activeFilters > 0 && <button onClick={clearFilters} className="text-xs text-blue-500 hover:text-blue-600 font-medium">Clear All</button>}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <select value={filters.brand} onChange={(e) => setFilters(p => ({ ...p, brand: e.target.value }))} className="px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none">
              <option value="">All Brands</option>
              {brands.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
            <select value={filters.fuelType} onChange={(e) => setFilters(p => ({ ...p, fuelType: e.target.value }))} className="px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none">
              <option value="">All Fuel Types</option>
              {fuelTypes.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
            <select value={filters.status} onChange={(e) => setFilters(p => ({ ...p, status: e.target.value }))} className="px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none">
              <option value="">All Statuses</option>
              <option value="Available">Available</option>
              <option value="In Transit">In Transit</option>
              <option value="Sold">Sold</option>
            </select>
            <input type="number" placeholder="Min Price" value={filters.priceMin} onChange={(e) => setFilters(p => ({ ...p, priceMin: e.target.value }))} className="px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none" />
            <input type="number" placeholder="Max Price" value={filters.priceMax} onChange={(e) => setFilters(p => ({ ...p, priceMax: e.target.value }))} className="px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none" />
          </div>
        </div>
      )}

      <Tabs tabs={tabItems} activeTab={activeTab} onChange={setActiveTab} />

      <DataTable columns={columns} data={filteredVehicles} onRowClick={setSelectedVehicle} pageSize={8} emptyMessage="No vehicles match your filters" />

      {/* Vehicle Detail Modal */}
      <Modal isOpen={!!selectedVehicle} onClose={() => setSelectedVehicle(null)} title="Vehicle Details" size="lg">
        {selectedVehicle && (
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-text-primary dark:text-white">{selectedVehicle.name}</h2>
                <p className="text-text-secondary text-sm">VIN: {selectedVehicle.vin} | Stock: #{selectedVehicle.stock}</p>
              </div>
              <StatusBadge status={selectedVehicle.status} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                ['Price', formatCurrency(selectedVehicle.price)],
                ['MSRP', formatCurrency(selectedVehicle.msrp)],
                ['Invoice', formatCurrency(selectedVehicle.invoice)],
                ['Engine', selectedVehicle.engine],
                ['Transmission', selectedVehicle.transmission],
                ['Drivetrain', selectedVehicle.drivetrain],
                ['Fuel', selectedVehicle.fuelType],
                ['Color', selectedVehicle.color],
                ['Mileage', `${selectedVehicle.mileage} mi`],
                ['City MPG', selectedVehicle.mpgCity],
                ['Hwy MPG', selectedVehicle.mpgHwy],
                ['Days in Inv.', `${selectedVehicle.daysInInventory} days`],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs text-text-secondary">{label}</p>
                  <p className="text-sm font-medium text-text-primary dark:text-white">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs text-text-secondary mb-2">Features</p>
              <div className="flex flex-wrap gap-2">
                {selectedVehicle.features.map(f => (
                  <span key={f} className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-lg text-xs font-medium">{f}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Trade-In Modal */}
      <Modal
        isOpen={showTradeIn}
        onClose={() => { setShowTradeIn(false); setTradeInResult(null); }}
        title="Trade-In Valuation"
        size="md"
        footer={
          <>
            <button onClick={() => { setShowTradeIn(false); setTradeInResult(null); }} className="px-4 py-2 rounded-lg border border-border dark:border-border-dark text-sm font-medium text-text-primary dark:text-white hover:bg-gray-50 dark:hover:bg-slate-700">
              Close
            </button>
            <button onClick={calcTradeIn} className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-500">
              Calculate Value
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">Year</label>
              <input type="number" value={tradeIn.year} onChange={e => setTradeIn(p => ({ ...p, year: Number(e.target.value) }))} className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">Make</label>
              <input type="text" value={tradeIn.make} onChange={e => setTradeIn(p => ({ ...p, make: e.target.value }))} placeholder="e.g. Honda" className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">Model</label>
              <input type="text" value={tradeIn.model} onChange={e => setTradeIn(p => ({ ...p, model: e.target.value }))} placeholder="e.g. Civic" className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1">Mileage</label>
              <input type="number" value={tradeIn.mileage} onChange={e => setTradeIn(p => ({ ...p, mileage: Number(e.target.value) }))} className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1">Condition</label>
            <select value={tradeIn.condition} onChange={e => setTradeIn(p => ({ ...p, condition: e.target.value }))} className="w-full px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-background dark:bg-background-dark text-sm text-text-primary dark:text-white outline-none">
              <option>Excellent</option>
              <option>Good</option>
              <option>Fair</option>
              <option>Poor</option>
            </select>
          </div>
          {tradeInResult !== null && (
            <div className="mt-4 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 animate-fade-in">
              <p className="text-sm text-emerald-700 dark:text-emerald-400 font-medium">Estimated Trade-In Value</p>
              <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-400 mt-1">{formatCurrency(tradeInResult)}</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-500 mt-2">*This is an estimated value based on market conditions</p>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}
