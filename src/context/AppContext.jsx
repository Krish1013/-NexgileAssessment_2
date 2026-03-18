import { createContext, useContext, useState, useCallback } from 'react';
import { vehicles as initVehicles, customers as initCustomers, leads as initLeads, deals as initDeals, serviceAppointments as initServices, parts as initParts } from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [vehicles, setVehicles] = useState(initVehicles);
  const [customers, setCustomers] = useState(initCustomers);
  const [leads, setLeads] = useState(initLeads);
  const [deals, setDeals] = useState(initDeals);
  const [serviceAppointments, setServiceAppointments] = useState(initServices);
  const [parts, setParts] = useState(initParts);

  const updateLeadStatus = useCallback((leadId, newStatus) => {
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status: newStatus, lastContact: new Date().toISOString().split('T')[0] } : l));
  }, []);

  const addDeal = useCallback((deal) => {
    const newDeal = { ...deal, id: `DL${String(deals.length + 1).padStart(3, '0')}`, createdAt: new Date().toISOString().split('T')[0] };
    setDeals(prev => [...prev, newDeal]);
    if (deal.vehicleId) {
      setVehicles(prev => prev.map(v => v.id === deal.vehicleId ? { ...v, status: 'Sold' } : v));
    }
    return newDeal;
  }, [deals.length]);

  const updateDealStatus = useCallback((dealId, newStatus) => {
    setDeals(prev => prev.map(d => d.id === dealId ? { ...d, status: newStatus, closedAt: newStatus === 'Completed' ? new Date().toISOString().split('T')[0] : d.closedAt } : d));
  }, []);

  const addServiceAppointment = useCallback((appt) => {
    const newAppt = { ...appt, id: `SA${String(serviceAppointments.length + 1).padStart(3, '0')}` };
    setServiceAppointments(prev => [...prev, newAppt]);
    return newAppt;
  }, [serviceAppointments.length]);

  const updateServiceStatus = useCallback((apptId, newStatus) => {
    setServiceAppointments(prev => prev.map(a => a.id === apptId ? { ...a, status: newStatus } : a));
  }, []);

  const addCustomer = useCallback((customer) => {
    const newCustomer = { ...customer, id: `CU${String(customers.length + 1).padStart(3, '0')}`, createdAt: new Date().toISOString().split('T')[0], totalPurchases: 0, totalServiceVisits: 0 };
    setCustomers(prev => [...prev, newCustomer]);
    return newCustomer;
  }, [customers.length]);

  const orderPart = useCallback((partId, quantity) => {
    setParts(prev => prev.map(p => p.id === partId ? { ...p, stock: p.stock + quantity, status: 'In Stock' } : p));
  }, []);

  return (
    <AppContext.Provider value={{
      vehicles, customers, leads, deals, serviceAppointments, parts,
      setVehicles, setCustomers, setLeads, setDeals, setServiceAppointments, setParts,
      updateLeadStatus, addDeal, updateDealStatus, addServiceAppointment, updateServiceStatus, addCustomer, orderPart
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
