import { CheckupData } from '@/components/checkup/checkup-types';

export type FieldConfig = {
  id: string;
  label: string;
  type: 'text' | 'switch' | 'select' | 'multiselect' | 'number';
  options?: string[];
};

export const INDUSTRIES = [
  'Restaurant', 'Construction', 'Church', 'Retail', 'Manufacturing', 
  'Education', 'Healthcare', 'Finance', 'Law Firm', 'Accounting', 
  'IT', 'Security', 'Cleaning', 'Beauty/Salon', 'Real Estate', 
  'NGO', 'Government', 'E-commerce', 'Tourism', 'Hospitality', 
  'Entertainment', 'Fitness', 'Agriculture', 'Automotive', 'Motorcycle', 
  'Transport', 'Logistics', 'Professional Services', 'Café', 'Other'
];

export const getIndustryFields = (industry: string): FieldConfig[] => {
  switch (industry) {
    case 'Restaurant':
    case 'Café':
      return [
        { id: 'seats', label: 'Number of Seats', type: 'number' },
        { id: 'reservations', label: 'Online Reservations', type: 'switch' },
        { id: 'onlineOrdering', label: 'Online Ordering', type: 'switch' },
        { id: 'deliveryService', label: 'Delivery Service', type: 'switch' },
        { id: 'pos', label: 'POS System', type: 'text' },
      ];
    case 'Construction':
      return [
        { id: 'activeProjects', label: 'Active Projects', type: 'number' },
        { id: 'projectManagementSoftware', label: 'Project Management Software', type: 'text' },
        { id: 'machineryOwned', label: 'Own Machinery', type: 'switch' },
        { id: 'healthSafetyCompliance', label: 'Health & Safety Compliance', type: 'switch' },
        { id: 'tenderParticipation', label: 'Tender Participation', type: 'switch' },
      ];
    case 'Retail':
      return [
        { id: 'hasPhysicalStore', label: 'Physical Storefront', type: 'switch' },
        { id: 'hasOnlineStore', label: 'Online Store', type: 'switch' },
        { id: 'inventorySystem', label: 'Inventory System', type: 'text' },
        { id: 'barcodeScanning', label: 'Barcode Scanning', type: 'switch' },
      ];
    case 'Church':
      return [
        { id: 'members', label: 'Number of Members', type: 'number' },
        { id: 'onlineStreaming', label: 'Online Streaming', type: 'switch' },
        { id: 'donationPlatform', label: 'Donation Platform', type: 'text' },
        { id: 'volunteerManagement', label: 'Volunteer Management', type: 'switch' },
      ];
    case 'Law Firm':
      return [
        { id: 'attorneys', label: 'Number of Attorneys', type: 'number' },
        { id: 'caseManagement', label: 'Case Management Software', type: 'text' },
        { id: 'documentManagement', label: 'Document Management', type: 'text' },
        { id: 'clientPortal', label: 'Client Portal', type: 'switch' },
      ];
    case 'Healthcare':
    case 'Medical Practice':
      return [
        { id: 'practitioners', label: 'Number of Practitioners', type: 'number' },
        { id: 'patientManagement', label: 'Patient Management System', type: 'text' },
        { id: 'medicalOnlineBookings', label: 'Online Bookings', type: 'switch' },
        { id: 'prescriptionSystem', label: 'Prescription System', type: 'text' },
      ];
    case 'Beauty/Salon':
      return [
        { id: 'salonStaff', label: 'Number of Staff', type: 'number' },
        { id: 'salonOnlineBookings', label: 'Online Bookings', type: 'switch' },
        { id: 'appointmentReminders', label: 'Automated Reminders', type: 'switch' },
        { id: 'loyaltyProgramme', label: 'Loyalty Programme', type: 'switch' },
      ];
    case 'Professional Services':
    case 'Consultant':
      return [
        { id: 'discoveryCalls', label: 'Automated Discovery Calls', type: 'switch' },
        { id: 'proposalSystem', label: 'Proposal System', type: 'text' },
        { id: 'consultantCrm', label: 'CRM / Client Tracking', type: 'text' },
        { id: 'consultantMonthlyClients', label: 'Monthly Clients', type: 'number' },
      ];
    case 'E-commerce':
      return [
        { id: 'ecommercePlatform', label: 'E-commerce Platform', type: 'select', options: ['Shopify', 'WooCommerce', 'Magento', 'Custom', 'Other'] },
        { id: 'monthlyOrders', label: 'Average Monthly Orders', type: 'number' },
        { id: 'ecommerceInventory', label: 'Inventory Management', type: 'text' },
      ];
    case 'Real Estate':
      return [
        { id: 'activeListings', label: 'Active Listings', type: 'number' },
        { id: 'propertyManagement', label: 'Property Management Software', type: 'text' },
        { id: 'virtualTours', label: 'Virtual Tours Available', type: 'switch' },
        { id: 'crmSystem', label: 'CRM System', type: 'text' },
      ];
    case 'Fitness':
      return [
        { id: 'activeMembers', label: 'Active Members', type: 'number' },
        { id: 'classBooking', label: 'Class Booking System', type: 'text' },
        { id: 'memberApp', label: 'Member App', type: 'switch' },
      ];
    case 'Logistics':
    case 'Transport':
      return [
        { id: 'fleetSize', label: 'Fleet Size', type: 'number' },
        { id: 'trackingSystem', label: 'GPS/Tracking System', type: 'text' },
        { id: 'routeOptimization', label: 'Route Optimization Software', type: 'switch' },
      ];
    case 'Automotive':
    case 'Motorcycle':
      return [
        { id: 'averageMonthlyVehicles', label: 'Average Monthly Vehicles Serviced', type: 'number' },
        { id: 'partsInventory', label: 'Parts Inventory System', type: 'text' },
        { id: 'jobCards', label: 'Digital Job Cards', type: 'switch' },
      ];
    default:
      return [];
  }
};

export const shouldShowHR = (data: CheckupData) => {
  return data.team.employees && !['Just me'].includes(data.team.employees);
};

export const shouldShowPhysicalPremises = (data: CheckupData) => {
  return ['Restaurant', 'Retail', 'Beauty/Salon', 'Healthcare', 'Church', 'Fitness', 'Automotive', 'Café'].includes(data.businessCategory.category);
};
