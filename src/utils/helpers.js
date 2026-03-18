export const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);
};

export const formatNumber = (value) => {
  return new Intl.NumberFormat('en-US').format(value);
};

export const formatPercent = (value) => {
  return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
};

export const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A';
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const calculateEMI = (principal, annualRate, termMonths) => {
  if (principal <= 0 || termMonths <= 0) return 0;
  const monthlyRate = annualRate / 100 / 12;
  if (monthlyRate === 0) return principal / termMonths;
  return (principal * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / (Math.pow(1 + monthlyRate, termMonths) - 1);
};

export const calculateTax = (price, rate = 0.08) => price * rate;
export const calculateFees = (price) => {
  return { registration: 250, documentation: 395, titleFee: 75, inspection: 50, dealerFee: 125, total: 895 };
};

export const getTradeInValue = (year, make, model, mileage, condition) => {
  const baseValues = { 'Excellent': 0.85, 'Good': 0.72, 'Fair': 0.60, 'Poor': 0.45 };
  const depreciationRate = 0.12;
  const age = new Date().getFullYear() - year;
  const mileageDeduction = Math.max(0, (mileage - 12000 * age) * 0.03);
  const estimatedOriginalPrice = 30000;
  const value = estimatedOriginalPrice * Math.pow(1 - depreciationRate, age) * (baseValues[condition] || 0.6) - mileageDeduction;
  return Math.max(Math.round(value / 100) * 100, 1000);
};

export const getStatusColor = (status) => {
  const colors = {
    'Available': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
    'Sold': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    'In Transit': 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    'New': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    'Contacted': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    'Negotiation': 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    'Closed Won': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
    'Closed Lost': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    'In Progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    'Completed': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
    'Pending Finance': 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    'Scheduled': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    'Awaiting Parts': 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    'In Stock': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
    'Low Stock': 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    'Out of Stock': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    'High': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    'Medium': 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    'Low': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    'Normal': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    'Approved': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
    'Rejected': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    'Pending': 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
  };
  return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
};

export const rolePermissions = {
  'Sales Executive': { pages: ['dashboard', 'inventory', 'sales', 'deals', 'customers'], canCreateDeals: true, canViewFinance: false, canManageService: false },
  'Finance Manager': { pages: ['dashboard', 'inventory', 'sales', 'deals', 'finance', 'customers', 'analytics'], canCreateDeals: true, canViewFinance: true, canManageService: false },
  'Service Advisor': { pages: ['dashboard', 'service', 'customers'], canCreateDeals: false, canViewFinance: false, canManageService: true },
  'Admin': { pages: ['dashboard', 'inventory', 'sales', 'deals', 'finance', 'service', 'customers', 'analytics'], canCreateDeals: true, canViewFinance: true, canManageService: true },
};
