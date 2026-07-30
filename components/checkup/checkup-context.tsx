'use client'

import { createContext, useContext, useState, ReactNode } from 'react';
import { CheckupData } from './checkup-types';

const defaultData: CheckupData = {
  businessInfo: {
    businessName: '',
    tradingName: '',
    country: 'South Africa',
    province: '',
    city: '',
    address: '',
    postalCode: '',
    yearsInBusiness: '',
    registrationStatus: '',
    companyRegNumber: '',
    vatRegistered: false,
    taxNumber: '',
  },
  contactDetails: {
    fullName: '',
    position: '',
    email: '',
    confirmEmail: '',
    phone: '',
    countryCode: '+27',
  },
  businessCategory: {
    category: '',
    industrySpecific: {},
  },
  team: {
    employees: '',
    workModel: '',
    branches: '',
    computers: 0,
    internetProvider: '',
    monthlyCustomers: 0,
  },
  digitalPresence: {
    websiteStatus: '',
    domain: '',
    hosting: '',
    ssl: false,
    mobileFriendly: false,
    lastUpdated: '',
    seo: false,
    googleAnalytics: false,
    speedRating: '',
    socialMedia: [],
  },
  sales: {
    monthlyRevenue: '',
    monthlyLeads: 0,
    conversionRate: 0,
    averageCustomerValue: 0,
    mainSalesChannel: [],
    biggestSalesChallenge: '',
  },
  marketing: {
    currentMethods: [],
    budget: '',
    adPlatforms: [],
    emailMarketing: false,
    crm: false,
    newsletter: false,
    googleReviews: false,
    customerRetention: false,
    referralProgram: false,
  },
  operations: {
    inventory: false,
    booking: false,
    accounting: false,
    cloudStorage: false,
    documentMgmt: false,
    taskMgmt: false,
    payroll: false,
    automation: false,
    onlinePayments: false,
  },
  technology: {
    os: '',
    devices: [],
    cybersecurity: false,
    backups: false,
    cloudStorage: false,
    microsoft365: false,
    googleWorkspace: false,
    passwordManager: false,
    vpn: false,
    firewall: false,
    antivirus: false,
    mfaEnabled: false,
  },
  aiReadiness: {
    usesAI: false,
    aiTools: [],
    interestedInAI: false,
    aiDepartments: [],
  },
  businessGoals: {
    goals: [],
  },
  painPoints: {
    painPoints: [],
  },
  consentGiven: false,
};

type CheckupContextType = {
  data: CheckupData;
  updateData: (section: keyof CheckupData, updates: Partial<any>) => void;
  currentStep: number;
  nextStep: () => void;
  prevStep: () => void;
  setStep: (step: number) => void;
  isSubmitted: boolean;
  submitForm: () => Promise<void>;
  estimatedTimeRemaining: number;
};

const CheckupContext = createContext<CheckupContextType | undefined>(undefined);

export function CheckupProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<CheckupData>(defaultData);
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const updateData = (section: keyof CheckupData, updates: Partial<any>) => {
    setData((prev) => ({
      ...prev,
      [section]: typeof updates === 'object' && updates !== null && !Array.isArray(updates) 
                 ? { ...(prev[section] as any), ...updates } 
                 : updates
    }));
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 14));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));
  const setStep = (step: number) => setCurrentStep(Math.max(1, Math.min(step, 14)));

  const submitForm = async () => {
    try {
      const res = await fetch('https://formspree.io/f/xvznjlqk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Formspree submission failed');
      setIsSubmitted(true);
    } catch (e) {
      console.error('Failed to submit checkup to Formspree', e);
      // Even if Formspree fails we might want to show the results, but typically we want it to succeed.
      // We will show results anyway so user is not stuck.
      setIsSubmitted(true);
    }
  };

  const estimatedTimeRemaining = Math.max(0, Math.ceil((13 - currentStep) * 0.5));

  return (
    <CheckupContext.Provider value={{ data, updateData, currentStep, nextStep, prevStep, setStep, isSubmitted, submitForm, estimatedTimeRemaining }}>
      {children}
    </CheckupContext.Provider>
  );
}

export function useCheckup() {
  const context = useContext(CheckupContext);
  if (context === undefined) {
    throw new Error('useCheckup must be used within a CheckupProvider');
  }
  return context;
}
