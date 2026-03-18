export const vehicles = [
  { id: 'VH001', name: '2024 Toyota Camry', brand: 'Toyota', model: 'Camry', year: 2024, price: 28500, msrp: 29990, invoice: 27200, fuelType: 'Hybrid', bodyType: 'Sedan', color: 'Pearl White', vin: '1HGBH41JXMN109186', stock: 'A1234', status: 'Available', mileage: 12, daysInInventory: 15, image: null, features: ['LED Headlights', 'Apple CarPlay', 'Lane Assist', 'Adaptive Cruise'], transmission: 'Automatic', engine: '2.5L 4-Cyl Hybrid', drivetrain: 'FWD', mpgCity: 51, mpgHwy: 53 },
  { id: 'VH002', name: '2024 Honda CR-V', brand: 'Honda', model: 'CR-V', year: 2024, price: 32750, msrp: 34200, invoice: 31000, fuelType: 'Gasoline', bodyType: 'SUV', color: 'Meteorite Gray', vin: '2HKRW2H53MH123456', stock: 'B2345', status: 'Available', mileage: 8, daysInInventory: 22, image: null, features: ['Sunroof', 'Heated Seats', 'Wireless Charging', 'Honda Sensing'], transmission: 'CVT', engine: '1.5L Turbo 4-Cyl', drivetrain: 'AWD', mpgCity: 28, mpgHwy: 34 },
  { id: 'VH003', name: '2024 Ford F-150', brand: 'Ford', model: 'F-150', year: 2024, price: 42000, msrp: 44500, invoice: 40200, fuelType: 'Gasoline', bodyType: 'Truck', color: 'Oxford White', vin: '1FTEW1EP5MKE12345', stock: 'C3456', status: 'In Transit', mileage: 5, daysInInventory: 8, image: null, features: ['Towing Package', 'Bed Liner', 'SYNC 4', '360 Camera'], transmission: 'Automatic 10-Speed', engine: '3.5L EcoBoost V6', drivetrain: '4WD', mpgCity: 20, mpgHwy: 26 },
  { id: 'VH004', name: '2024 BMW 3 Series', brand: 'BMW', model: '330i', year: 2024, price: 45900, msrp: 47500, invoice: 44100, fuelType: 'Gasoline', bodyType: 'Sedan', color: 'Alpine White', vin: 'WBA5R1C57MWX12345', stock: 'D4567', status: 'Available', mileage: 3, daysInInventory: 30, image: null, features: ['M Sport Package', 'Navigation', 'Harman Kardon', 'Parking Assist'], transmission: 'Automatic 8-Speed', engine: '2.0L Turbo 4-Cyl', drivetrain: 'RWD', mpgCity: 26, mpgHwy: 36 },
  { id: 'VH005', name: '2024 Tesla Model 3', brand: 'Tesla', model: 'Model 3', year: 2024, price: 38990, msrp: 38990, invoice: 38990, fuelType: 'Electric', bodyType: 'Sedan', color: 'Midnight Silver', vin: '5YJ3E1EA1MF123456', stock: 'E5678', status: 'Available', mileage: 0, daysInInventory: 5, image: null, features: ['Autopilot', 'Full Self-Driving', 'Premium Interior', 'Glass Roof'], transmission: 'Single Speed', engine: 'Dual Motor Electric', drivetrain: 'AWD', mpgCity: 138, mpgHwy: 126 },
  { id: 'VH006', name: '2024 Chevrolet Tahoe', brand: 'Chevrolet', model: 'Tahoe', year: 2024, price: 56200, msrp: 58500, invoice: 54000, fuelType: 'Gasoline', bodyType: 'SUV', color: 'Black', vin: '1GNSKBKD5MR123456', stock: 'F6789', status: 'Available', mileage: 15, daysInInventory: 45, image: null, features: ['Third Row', 'Bose Audio', 'Rear Entertainment', 'Max Towing'], transmission: 'Automatic 10-Speed', engine: '5.3L V8', drivetrain: '4WD', mpgCity: 16, mpgHwy: 20 },
  { id: 'VH007', name: '2024 Mercedes-Benz C-Class', brand: 'Mercedes-Benz', model: 'C300', year: 2024, price: 48500, msrp: 50200, invoice: 46800, fuelType: 'Gasoline', bodyType: 'Sedan', color: 'Obsidian Black', vin: 'W1KZF8DB5MN123456', stock: 'G7890', status: 'Sold', mileage: 0, daysInInventory: 60, image: null, features: ['AMG Line', 'MBUX', 'Burmester Audio', 'Air Suspension'], transmission: 'Automatic 9-Speed', engine: '2.0L Turbo 4-Cyl', drivetrain: 'AWD', mpgCity: 23, mpgHwy: 33 },
  { id: 'VH008', name: '2024 Hyundai Tucson', brand: 'Hyundai', model: 'Tucson', year: 2024, price: 29950, msrp: 31200, invoice: 28700, fuelType: 'Hybrid', bodyType: 'SUV', color: 'Amazon Gray', vin: 'KM8J3CAL5MU123456', stock: 'H8901', status: 'Available', mileage: 10, daysInInventory: 18, image: null, features: ['Digital Key', 'Blind Spot View', 'Smart Park Assist', 'Ventilated Seats'], transmission: 'Automatic 6-Speed', engine: '1.6L Turbo Hybrid', drivetrain: 'AWD', mpgCity: 38, mpgHwy: 38 },
  { id: 'VH009', name: '2024 Audi Q5', brand: 'Audi', model: 'Q5', year: 2024, price: 46200, msrp: 48000, invoice: 44500, fuelType: 'Gasoline', bodyType: 'SUV', color: 'Navarra Blue', vin: 'WA1BNAFY5M2123456', stock: 'I9012', status: 'In Transit', mileage: 0, daysInInventory: 3, image: null, features: ['Virtual Cockpit', 'B&O Audio', 'Panoramic Roof', 'Prestige Package'], transmission: 'Automatic 7-Speed', engine: '2.0L Turbo 4-Cyl', drivetrain: 'AWD', mpgCity: 23, mpgHwy: 28 },
  { id: 'VH010', name: '2023 Nissan Altima', brand: 'Nissan', model: 'Altima', year: 2023, price: 24500, msrp: 26800, invoice: 23800, fuelType: 'Gasoline', bodyType: 'Sedan', color: 'Scarlet Ember', vin: '1N4BL4BV5MN123456', stock: 'J0123', status: 'Available', mileage: 350, daysInInventory: 90, image: null, features: ['ProPilot Assist', 'Zero Gravity Seats', 'Bose Audio', 'Safety Shield'], transmission: 'CVT', engine: '2.5L 4-Cyl', drivetrain: 'FWD', mpgCity: 28, mpgHwy: 39 },
  { id: 'VH011', name: '2024 Jeep Wrangler', brand: 'Jeep', model: 'Wrangler', year: 2024, price: 38500, msrp: 40200, invoice: 37000, fuelType: 'Gasoline', bodyType: 'SUV', color: 'Sarge Green', vin: '1C4HJXDG5MW123456', stock: 'K1234', status: 'Available', mileage: 20, daysInInventory: 12, image: null, features: ['Removable Top', 'Off-Road Package', 'Uconnect', 'Trail Rated'], transmission: 'Automatic 8-Speed', engine: '3.6L V6', drivetrain: '4WD', mpgCity: 17, mpgHwy: 25 },
  { id: 'VH012', name: '2024 Kia Telluride', brand: 'Kia', model: 'Telluride', year: 2024, price: 37500, msrp: 39000, invoice: 36200, fuelType: 'Gasoline', bodyType: 'SUV', color: 'Gravity Gray', vin: '5XYP6DHC5MG123456', stock: 'L2345', status: 'Available', mileage: 5, daysInInventory: 25, image: null, features: ['Captain Chairs', 'Head-Up Display', 'Harman Kardon', 'Highway Driving Assist'], transmission: 'Automatic 8-Speed', engine: '3.8L V6', drivetrain: 'AWD', mpgCity: 20, mpgHwy: 26 },
];

export const customers = [
  { id: 'CU001', firstName: 'James', lastName: 'Anderson', email: 'james.anderson@email.com', phone: '(555) 123-4567', address: '1234 Oak Street, Austin, TX 78701', type: 'Individual', creditScore: 740, createdAt: '2024-01-15', totalPurchases: 2, totalServiceVisits: 5, preferredContact: 'Email', notes: 'Repeat customer, prefers sedans' },
  { id: 'CU002', firstName: 'Sarah', lastName: 'Mitchell', email: 'sarah.mitchell@email.com', phone: '(555) 234-5678', address: '5678 Elm Avenue, Dallas, TX 75201', type: 'Individual', creditScore: 680, createdAt: '2024-02-20', totalPurchases: 1, totalServiceVisits: 3, preferredContact: 'Phone', notes: 'First time buyer, interested in SUVs' },
  { id: 'CU003', firstName: 'Michael', lastName: 'Chen', email: 'michael.chen@email.com', phone: '(555) 345-6789', address: '910 Pine Road, Houston, TX 77001', type: 'Individual', creditScore: 790, createdAt: '2023-11-10', totalPurchases: 3, totalServiceVisits: 8, preferredContact: 'Email', notes: 'VIP customer, high-value purchases' },
  { id: 'CU004', firstName: 'Emily', lastName: 'Rodriguez', email: 'emily.r@email.com', phone: '(555) 456-7890', address: '321 Maple Drive, San Antonio, TX 78201', type: 'Individual', creditScore: 710, createdAt: '2024-03-05', totalPurchases: 0, totalServiceVisits: 1, preferredContact: 'Text', notes: 'New prospect, looking for first car' },
  { id: 'CU005', firstName: 'David', lastName: 'Thompson', email: 'david.t@email.com', phone: '(555) 567-8901', address: '654 Cedar Lane, Fort Worth, TX 76101', type: 'Fleet', creditScore: 760, createdAt: '2023-09-15', totalPurchases: 5, totalServiceVisits: 12, preferredContact: 'Email', notes: 'Fleet manager, quarterly purchases' },
  { id: 'CU006', firstName: 'Lisa', lastName: 'Park', email: 'lisa.park@email.com', phone: '(555) 678-9012', address: '987 Birch Court, Plano, TX 75024', type: 'Individual', creditScore: 820, createdAt: '2024-01-25', totalPurchases: 1, totalServiceVisits: 2, preferredContact: 'Phone', notes: 'Luxury buyer, interested in BMW/Mercedes' },
  { id: 'CU007', firstName: 'Robert', lastName: 'Williams', email: 'r.williams@email.com', phone: '(555) 789-0123', address: '246 Walnut Way, Arlington, TX 76001', type: 'Individual', creditScore: 650, createdAt: '2024-04-10', totalPurchases: 0, totalServiceVisits: 0, preferredContact: 'Email', notes: 'Needs financing assistance' },
  { id: 'CU008', firstName: 'Jennifer', lastName: 'Davis', email: 'j.davis@email.com', phone: '(555) 890-1234', address: '135 Spruce Boulevard, Irving, TX 75038', type: 'Individual', creditScore: 730, createdAt: '2023-12-01', totalPurchases: 1, totalServiceVisits: 4, preferredContact: 'Text', notes: 'Traded in last vehicle, happy customer' },
];

export const leads = [
  { id: 'LD001', customerId: 'CU004', customerName: 'Emily Rodriguez', source: 'Website', status: 'New', assignedTo: 'John Sales', vehicleInterest: 'VH002', vehicleName: '2024 Honda CR-V', createdAt: '2024-12-01', lastContact: null, notes: 'Filled out online form, interested in CR-V', priority: 'High', estimatedValue: 32750 },
  { id: 'LD002', customerId: 'CU007', customerName: 'Robert Williams', source: 'Phone', status: 'Contacted', assignedTo: 'John Sales', vehicleInterest: 'VH010', vehicleName: '2023 Nissan Altima', createdAt: '2024-11-28', lastContact: '2024-12-02', notes: 'Called about Altima pricing, needs financing', priority: 'Medium', estimatedValue: 24500 },
  { id: 'LD003', customerId: 'CU003', customerName: 'Michael Chen', source: 'Referral', status: 'Negotiation', assignedTo: 'Jane Closer', vehicleInterest: 'VH004', vehicleName: '2024 BMW 3 Series', createdAt: '2024-11-20', lastContact: '2024-12-03', notes: 'Repeat customer, negotiating on 330i', priority: 'High', estimatedValue: 45900 },
  { id: 'LD004', customerId: 'CU006', customerName: 'Lisa Park', source: 'Walk-in', status: 'Negotiation', assignedTo: 'Jane Closer', vehicleInterest: 'VH007', vehicleName: '2024 Mercedes-Benz C-Class', createdAt: '2024-11-25', lastContact: '2024-12-04', notes: 'Test drove C300, comparing with BMW', priority: 'High', estimatedValue: 48500 },
  { id: 'LD005', customerId: 'CU001', customerName: 'James Anderson', source: 'Website', status: 'Closed Won', assignedTo: 'John Sales', vehicleInterest: 'VH001', vehicleName: '2024 Toyota Camry', createdAt: '2024-11-15', lastContact: '2024-11-30', notes: 'Purchased Camry Hybrid', priority: 'Medium', estimatedValue: 28500 },
  { id: 'LD006', customerId: 'CU002', customerName: 'Sarah Mitchell', source: 'Social Media', status: 'Contacted', assignedTo: 'Mike Rep', vehicleInterest: 'VH008', vehicleName: '2024 Hyundai Tucson', createdAt: '2024-12-02', lastContact: '2024-12-04', notes: 'Responded to Instagram ad, wants test drive', priority: 'Medium', estimatedValue: 29950 },
  { id: 'LD007', customerId: null, customerName: 'Alex Johnson', source: 'Phone', status: 'New', assignedTo: 'Mike Rep', vehicleInterest: 'VH011', vehicleName: '2024 Jeep Wrangler', createdAt: '2024-12-04', lastContact: null, notes: 'Cold call, expressed interest in Wrangler', priority: 'Low', estimatedValue: 38500 },
  { id: 'LD008', customerId: null, customerName: 'Maria Garcia', source: 'Website', status: 'Closed Lost', assignedTo: 'John Sales', vehicleInterest: 'VH005', vehicleName: '2024 Tesla Model 3', createdAt: '2024-10-20', lastContact: '2024-11-15', notes: 'Went with competitor pricing', priority: 'Medium', estimatedValue: 38990 },
  { id: 'LD009', customerId: 'CU008', customerName: 'Jennifer Davis', source: 'Email Campaign', status: 'New', assignedTo: 'Jane Closer', vehicleInterest: 'VH012', vehicleName: '2024 Kia Telluride', createdAt: '2024-12-05', lastContact: null, notes: 'Clicked email promo for Telluride', priority: 'Medium', estimatedValue: 37500 },
  { id: 'LD010', customerId: 'CU005', customerName: 'David Thompson', source: 'Referral', status: 'Contacted', assignedTo: 'Jane Closer', vehicleInterest: 'VH003', vehicleName: '2024 Ford F-150', createdAt: '2024-12-03', lastContact: '2024-12-05', notes: 'Fleet purchase inquiry, needs 3 trucks', priority: 'High', estimatedValue: 126000 },
];

export const deals = [
  { id: 'DL001', leadId: 'LD005', customerId: 'CU001', customerName: 'James Anderson', vehicleId: 'VH001', vehicleName: '2024 Toyota Camry', type: 'Purchase', status: 'Completed', salePrice: 27800, tradeInValue: 12000, tradeInVehicle: '2020 Honda Civic', downPayment: 5000, loanAmount: 10800, apr: 4.9, term: 60, monthlyPayment: 203.15, taxes: 2224, fees: 895, totalPrice: 30919, salesPerson: 'John Sales', financeManager: 'Tom Finance', createdAt: '2024-11-25', closedAt: '2024-11-30' },
  { id: 'DL002', leadId: 'LD003', customerId: 'CU003', customerName: 'Michael Chen', vehicleId: 'VH004', vehicleName: '2024 BMW 3 Series', type: 'Lease', status: 'In Progress', salePrice: 44500, tradeInValue: 0, tradeInVehicle: null, downPayment: 4000, loanAmount: 40500, apr: 3.9, term: 36, monthlyPayment: 598.50, taxes: 3560, fees: 1250, totalPrice: 49310, salesPerson: 'Jane Closer', financeManager: 'Tom Finance', createdAt: '2024-12-01', closedAt: null },
  { id: 'DL003', leadId: 'LD004', customerId: 'CU006', customerName: 'Lisa Park', vehicleId: 'VH007', vehicleName: '2024 Mercedes-Benz C-Class', type: 'Purchase', status: 'Pending Finance', salePrice: 47200, tradeInValue: 18000, tradeInVehicle: '2021 Lexus ES 350', downPayment: 10000, loanAmount: 19200, apr: 5.2, term: 48, monthlyPayment: 443.80, taxes: 3776, fees: 1150, totalPrice: 52126, salesPerson: 'Jane Closer', financeManager: 'Tom Finance', createdAt: '2024-12-03', closedAt: null },
];

export const serviceAppointments = [
  { id: 'SA001', customerId: 'CU001', customerName: 'James Anderson', vehicleInfo: '2024 Toyota Camry', serviceType: 'Oil Change', status: 'Scheduled', date: '2025-01-10', time: '09:00', duration: 60, technicianId: 'T001', technician: 'Mike Wrench', bay: 'Bay 1', estimatedCost: 75, notes: 'Synthetic oil change', priority: 'Normal' },
  { id: 'SA002', customerId: 'CU003', customerName: 'Michael Chen', vehicleInfo: '2023 BMW X5', serviceType: 'Brake Inspection', status: 'In Progress', date: '2025-01-08', time: '10:30', duration: 120, technicianId: 'T002', technician: 'Sarah Tech', bay: 'Bay 3', estimatedCost: 250, notes: 'Customer reports squeaking noise', priority: 'High' },
  { id: 'SA003', customerId: 'CU002', customerName: 'Sarah Mitchell', vehicleInfo: '2022 Honda Accord', serviceType: 'Tire Rotation', status: 'Completed', date: '2025-01-07', time: '14:00', duration: 45, technicianId: 'T001', technician: 'Mike Wrench', bay: 'Bay 2', estimatedCost: 50, notes: 'Rotate and balance', priority: 'Normal' },
  { id: 'SA004', customerId: 'CU005', customerName: 'David Thompson', vehicleInfo: '2023 Ford F-150', serviceType: 'Engine Diagnostic', status: 'Scheduled', date: '2025-01-11', time: '08:00', duration: 180, technicianId: 'T003', technician: 'Carlos Díaz', bay: 'Bay 4', estimatedCost: 150, notes: 'Check engine light on, fleet vehicle', priority: 'High' },
  { id: 'SA005', customerId: 'CU008', customerName: 'Jennifer Davis', vehicleInfo: '2023 Kia Sportage', serviceType: '30K Service', status: 'Scheduled', date: '2025-01-12', time: '11:00', duration: 240, technicianId: 'T002', technician: 'Sarah Tech', bay: 'Bay 1', estimatedCost: 450, notes: 'Full 30,000 mile service package', priority: 'Normal' },
  { id: 'SA006', customerId: 'CU006', customerName: 'Lisa Park', vehicleInfo: '2022 BMW 530i', serviceType: 'Recall Service', status: 'Awaiting Parts', date: '2025-01-15', time: '09:00', duration: 120, technicianId: 'T003', technician: 'Carlos Díaz', bay: 'Bay 2', estimatedCost: 0, notes: 'Airbag recall - free of charge', priority: 'High' },
  { id: 'SA007', customerId: 'CU001', customerName: 'James Anderson', vehicleInfo: '2024 Toyota Camry', serviceType: 'Windshield Replacement', status: 'Scheduled', date: '2025-01-13', time: '13:00', duration: 150, technicianId: 'T001', technician: 'Mike Wrench', bay: 'Bay 5', estimatedCost: 350, notes: 'Cracked windshield, insurance claim', priority: 'Normal' },
];

export const technicians = [
  { id: 'T001', name: 'Mike Wrench', specialty: 'General Maintenance', certifications: ['ASE Certified', 'Toyota Certified'], availability: 'Full-time', activeJobs: 2 },
  { id: 'T002', name: 'Sarah Tech', specialty: 'Diagnostics & Electrical', certifications: ['ASE Master', 'BMW Certified', 'Hybrid Specialist'], availability: 'Full-time', activeJobs: 1 },
  { id: 'T003', name: 'Carlos Díaz', specialty: 'Engine & Transmission', certifications: ['ASE Certified', 'Ford Certified', 'Diesel Specialist'], availability: 'Full-time', activeJobs: 1 },
  { id: 'T004', name: 'Amy Liu', specialty: 'Body & Paint', certifications: ['I-CAR Gold', 'PPG Certified'], availability: 'Part-time', activeJobs: 0 },
];

export const parts = [
  { id: 'PT001', name: 'Synthetic Motor Oil 5W-30', category: 'Fluids', brand: 'Mobil 1', partNumber: 'MOB-5W30-5QT', price: 32.99, cost: 18.50, stock: 45, reorderLevel: 10, status: 'In Stock', location: 'Shelf A1' },
  { id: 'PT002', name: 'Brake Pads - Front', category: 'Brakes', brand: 'Brembo', partNumber: 'BRM-FP-2024', price: 89.99, cost: 52.00, stock: 12, reorderLevel: 5, status: 'In Stock', location: 'Shelf B3' },
  { id: 'PT003', name: 'Air Filter - Universal', category: 'Filters', brand: 'K&N', partNumber: 'KN-AF-001', price: 24.99, cost: 12.00, stock: 28, reorderLevel: 8, status: 'In Stock', location: 'Shelf A2' },
  { id: 'PT004', name: 'Spark Plugs - Iridium', category: 'Ignition', brand: 'NGK', partNumber: 'NGK-IR-6', price: 12.99, cost: 6.50, stock: 60, reorderLevel: 20, status: 'In Stock', location: 'Shelf C1' },
  { id: 'PT005', name: 'Windshield Wiper Blades', category: 'Exterior', brand: 'Bosch', partNumber: 'BSH-WB-22', price: 18.99, cost: 8.00, stock: 3, reorderLevel: 5, status: 'Low Stock', location: 'Shelf D2' },
  { id: 'PT006', name: 'Cabin Air Filter', category: 'Filters', brand: 'MANN', partNumber: 'MN-CF-100', price: 19.99, cost: 9.00, stock: 0, reorderLevel: 5, status: 'Out of Stock', location: 'Shelf A2' },
  { id: 'PT007', name: 'Transmission Fluid ATF', category: 'Fluids', brand: 'Valvoline', partNumber: 'VAL-ATF-1QT', price: 14.99, cost: 7.50, stock: 22, reorderLevel: 8, status: 'In Stock', location: 'Shelf A1' },
  { id: 'PT008', name: 'Battery - 12V AGM', category: 'Electrical', brand: 'Optima', partNumber: 'OPT-RED-35', price: 229.99, cost: 145.00, stock: 6, reorderLevel: 3, status: 'In Stock', location: 'Shelf E1' },
];

export const users = [
  { id: 'U001', name: 'John Sales', email: 'john@autodms.com', role: 'Sales Executive', avatar: null, department: 'Sales' },
  { id: 'U002', name: 'Tom Finance', email: 'tom@autodms.com', role: 'Finance Manager', avatar: null, department: 'Finance' },
  { id: 'U003', name: 'Sara Service', email: 'sara@autodms.com', role: 'Service Advisor', avatar: null, department: 'Service' },
  { id: 'U004', name: 'Admin User', email: 'admin@autodms.com', role: 'Admin', avatar: null, department: 'Management' },
];

export const notifications = [
  { id: 'N001', type: 'lead', title: 'New Lead Received', message: 'Emily Rodriguez submitted a web inquiry for Honda CR-V', time: '5 mins ago', read: false, link: '/sales', icon: 'user-plus' },
  { id: 'N002', type: 'deal', title: 'Deal Update', message: 'BMW 3 Series deal moved to finance approval', time: '15 mins ago', read: false, link: '/deals', icon: 'file-text' },
  { id: 'N003', type: 'service', title: 'Service Reminder', message: 'James Anderson - Oil change appointment tomorrow at 9AM', time: '1 hour ago', read: true, link: '/service', icon: 'wrench' },
  { id: 'N004', type: 'inventory', title: 'Vehicle Arrived', message: 'Ford F-150 (Stock #C3456) arrived at lot', time: '2 hours ago', read: true, link: '/inventory', icon: 'truck' },
  { id: 'N005', type: 'deal', title: 'Deal Closed', message: 'Toyota Camry deal completed with James Anderson', time: '3 hours ago', read: true, link: '/deals', icon: 'check-circle' },
  { id: 'N006', type: 'parts', title: 'Low Stock Alert', message: 'Windshield Wiper Blades below reorder level', time: '4 hours ago', read: false, link: '/service', icon: 'alert-triangle' },
];

export const dashboardStats = {
  totalSales: { value: 2847500, change: 12.5, period: 'vs last month' },
  conversionRate: { value: 34.2, change: 2.1, period: 'vs last month' },
  inventoryTurnover: { value: 8.5, change: -0.3, period: 'vs last month' },
  serviceRevenue: { value: 185400, change: 8.7, period: 'vs last month' },
  totalLeads: { value: 156, change: 15.3, period: 'vs last month' },
  avgDaysInInventory: { value: 28, change: -5, period: 'vs last month' },
  customerSatisfaction: { value: 4.7, change: 0.2, period: 'vs last quarter' },
  grossProfit: { value: 425600, change: 9.8, period: 'vs last month' },
};

export const salesTrendData = [
  { month: 'Jul', sales: 180000, units: 12, target: 200000 },
  { month: 'Aug', sales: 220000, units: 15, target: 200000 },
  { month: 'Sep', sales: 195000, units: 13, target: 210000 },
  { month: 'Oct', sales: 280000, units: 18, target: 220000 },
  { month: 'Nov', sales: 310000, units: 20, target: 230000 },
  { month: 'Dec', sales: 350000, units: 22, target: 250000 },
  { month: 'Jan', sales: 265000, units: 17, target: 240000 },
];

export const inventoryAgingData = [
  { range: '0-15 days', count: 4, value: 145640 },
  { range: '16-30 days', count: 3, value: 128850 },
  { range: '31-60 days', count: 3, value: 152900 },
  { range: '61-90 days', count: 1, value: 24500 },
  { range: '90+ days', count: 1, value: 56200 },
];

export const revenueBreakdownData = [
  { name: 'New Vehicles', value: 1850000, color: '#3b82f6' },
  { name: 'Used Vehicles', value: 650000, color: '#8b5cf6' },
  { name: 'F&I Products', value: 185000, color: '#06b6d4' },
  { name: 'Service', value: 185400, color: '#10b981' },
  { name: 'Parts', value: 77100, color: '#f59e0b' },
];

export const conversionFunnelData = [
  { stage: 'Website Visits', value: 4500 },
  { stage: 'Leads Generated', value: 156 },
  { stage: 'Contacted', value: 98 },
  { stage: 'Test Drives', value: 52 },
  { stage: 'Negotiations', value: 28 },
  { stage: 'Deals Closed', value: 18 },
];

export const forecastData = [
  { month: 'Feb', actual: null, forecast: 290000, lower: 250000, upper: 330000 },
  { month: 'Mar', actual: null, forecast: 320000, lower: 270000, upper: 370000 },
  { month: 'Apr', actual: null, forecast: 340000, lower: 285000, upper: 395000 },
  { month: 'May', actual: null, forecast: 365000, lower: 300000, upper: 430000 },
  { month: 'Jun', actual: null, forecast: 380000, lower: 310000, upper: 450000 },
];

export const financeProducts = [
  { id: 'FP001', name: 'Extended Warranty - Gold', type: 'Warranty', price: 2499, description: '5-year/60,000-mile bumper-to-bumper coverage', provider: 'AutoGuard' },
  { id: 'FP002', name: 'Extended Warranty - Platinum', type: 'Warranty', price: 3499, description: '7-year/100,000-mile comprehensive coverage', provider: 'AutoGuard' },
  { id: 'FP003', name: 'GAP Insurance', type: 'Insurance', price: 799, description: 'Covers difference between loan balance and vehicle value', provider: 'SafeGuard' },
  { id: 'FP004', name: 'Tire & Wheel Protection', type: 'Insurance', price: 599, description: 'Covers tire and wheel damage for 3 years', provider: 'SafeGuard' },
  { id: 'FP005', name: 'Paint Protection Film', type: 'Add-on', price: 1299, description: 'Full front-end clear bra protection', provider: 'ClearShield' },
  { id: 'FP006', name: 'Interior Protection Package', type: 'Add-on', price: 499, description: 'Fabric/leather protection treatment', provider: 'ClearShield' },
];
