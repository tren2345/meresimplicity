export interface BusinessInfoData {
  businessName: string;
  tradingName?: string;
  country: string;
  province: string;
  city: string;
  address?: string;
  postalCode?: string;
  yearsInBusiness: string;
  registrationStatus: string;
  companyRegNumber?: string;
  vatRegistered: boolean;
  taxNumber?: string;
}

export interface ContactDetailsData {
  fullName: string;
  position: string;
  email: string;
  confirmEmail: string;
  phone: string;
  countryCode: string;
}

export interface BusinessCategoryData {
  category: string;
  industrySpecific: Record<string, any>;
}

export interface TeamData {
  employees: string;
  workModel: string;
  branches: string;
  computers: number;
  internetProvider?: string;
  monthlyCustomers: number;
}

export interface DigitalPresenceData {
  websiteStatus: string;
  domain?: string;
  hosting?: string;
  ssl?: boolean;
  mobileFriendly?: boolean;
  lastUpdated?: string;
  seo?: boolean;
  googleAnalytics?: boolean;
  speedRating?: string;
  socialMedia: string[];
}

export interface SalesData {
  monthlyRevenue: string;
  monthlyLeads: number;
  conversionRate?: number;
  averageCustomerValue?: number;
  mainSalesChannel: string[];
  biggestSalesChallenge: string;
}

export interface MarketingData {
  currentMethods: string[];
  budget: string;
  adPlatforms: string[];
  emailMarketing?: boolean;
  crm?: boolean;
  newsletter?: boolean;
  googleReviews?: boolean;
  customerRetention?: boolean;
  referralProgram?: boolean;
}

export interface OperationsData {
  inventory: boolean;
  booking: boolean;
  accounting: boolean;
  cloudStorage: boolean;
  documentMgmt: boolean;
  taskMgmt: boolean;
  payroll: boolean;
  automation: boolean;
  onlinePayments: boolean;
}

export interface TechnologyData {
  os: string;
  devices: string[];
  cybersecurity: boolean;
  backups: boolean;
  cloudStorage: boolean;
  microsoft365: boolean;
  googleWorkspace: boolean;
  passwordManager: boolean;
  vpn: boolean;
  firewall: boolean;
  antivirus: boolean;
  mfaEnabled: boolean;
}

export interface AIReadinessData {
  usesAI: boolean;
  aiTools: string[];
  interestedInAI: boolean;
  aiDepartments: string[];
}

export interface BusinessGoalsData {
  goals: string[];
}

export interface PainPointsData {
  painPoints: string[];
}

export interface CheckupData {
  businessInfo: BusinessInfoData;
  contactDetails: ContactDetailsData;
  businessCategory: BusinessCategoryData;
  team: TeamData;
  digitalPresence: DigitalPresenceData;
  sales: SalesData;
  marketing: MarketingData;
  operations: OperationsData;
  technology: TechnologyData;
  aiReadiness: AIReadinessData;
  businessGoals: BusinessGoalsData;
  painPoints: PainPointsData;
  consentGiven: boolean;
}

export interface IndustryConfig {
  name: string;
  fields: {
    name: string;
    label: string;
    type: 'text' | 'select' | 'switch' | 'multiselect';
    options?: string[];
  }[];
}
