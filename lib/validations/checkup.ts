import { z } from 'zod';

export const businessInfoSchema = z.object({
  businessName: z.string().min(1, 'Business name is required'),
  tradingName: z.string().optional(),
  country: z.string().min(1, 'Country is required'),
  province: z.string().min(1, 'Province is required'),
  city: z.string().min(1, 'City is required'),
  address: z.string().optional(),
  postalCode: z.string().optional(),
  yearsInBusiness: z.string().min(1, 'Years in business is required'),
  registrationStatus: z.string().min(1, 'Registration status is required'),
  companyRegNumber: z.string().optional(),
  vatRegistered: z.boolean().default(false),
  taxNumber: z.string().optional(),
}).refine(data => {
  if (data.registrationStatus === 'Registered' && !data.companyRegNumber) {
    return false;
  }
  return true;
}, {
  message: "Company Registration Number is required when registered",
  path: ["companyRegNumber"],
}).refine(data => {
  if (data.vatRegistered && !data.taxNumber) {
    return false;
  }
  return true;
}, {
  message: "VAT Number is required when VAT registered",
  path: ["taxNumber"],
});

export const contactDetailsSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  position: z.string().min(1, 'Position is required'),
  email: z.string().email('Invalid email address'),
  confirmEmail: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  countryCode: z.string().min(1, 'Country code is required'),
}).refine(data => data.email === data.confirmEmail, {
  message: "Emails do not match",
  path: ["confirmEmail"],
});

export const businessCategorySchema = z.object({
  category: z.string().min(1, 'Category is required'),
  industrySpecific: z.record(z.string(), z.any()).default({}),
});

export const teamSchema = z.object({
  employees: z.string().min(1, 'Employee count is required'),
  workModel: z.string().min(1, 'Work model is required'),
  branches: z.string().min(1, 'Branch count is required'),
  computers: z.coerce.number().min(0, 'Must be non-negative'),
  internetProvider: z.string().optional(),
  monthlyCustomers: z.coerce.number().min(0, 'Must be non-negative'),
});

export const digitalPresenceSchema = z.object({
  websiteStatus: z.string().min(1, 'Website status is required'),
  domain: z.string().optional(),
  hosting: z.string().optional(),
  ssl: z.boolean().optional(),
  mobileFriendly: z.boolean().optional(),
  lastUpdated: z.string().optional(),
  seo: z.boolean().optional(),
  googleAnalytics: z.boolean().optional(),
  speedRating: z.string().optional(),
  socialMedia: z.array(z.string()).default([]),
});

export const salesSchema = z.object({
  monthlyRevenue: z.string().min(1, 'Revenue range is required'),
  monthlyLeads: z.coerce.number().min(0, 'Must be non-negative'),
  conversionRate: z.coerce.number().min(0, 'Must be non-negative').max(100, 'Max 100%').optional(),
  averageCustomerValue: z.coerce.number().min(0, 'Must be non-negative').optional(),
  mainSalesChannel: z.array(z.string()).min(1, 'Select at least one channel'),
  biggestSalesChallenge: z.string().min(1, 'Biggest challenge is required'),
});

export const marketingSchema = z.object({
  currentMethods: z.array(z.string()).default([]),
  budget: z.string().min(1, 'Budget is required'),
  adPlatforms: z.array(z.string()).default([]),
  emailMarketing: z.boolean().default(false),
  crm: z.boolean().default(false),
  newsletter: z.boolean().default(false),
  googleReviews: z.boolean().default(false),
  customerRetention: z.boolean().default(false),
  referralProgram: z.boolean().default(false),
});

export const operationsSchema = z.object({
  inventory: z.boolean().default(false),
  booking: z.boolean().default(false),
  accounting: z.boolean().default(false),
  cloudStorage: z.boolean().default(false),
  documentMgmt: z.boolean().default(false),
  taskMgmt: z.boolean().default(false),
  payroll: z.boolean().default(false),
  automation: z.boolean().default(false),
  onlinePayments: z.boolean().default(false),
});

export const technologySchema = z.object({
  os: z.string().min(1, 'OS selection is required'),
  devices: z.array(z.string()).default([]),
  cybersecurity: z.boolean().default(false),
  backups: z.boolean().default(false),
  cloudStorage: z.boolean().default(false),
  microsoft365: z.boolean().default(false),
  googleWorkspace: z.boolean().default(false),
  passwordManager: z.boolean().default(false),
  vpn: z.boolean().default(false),
  firewall: z.boolean().default(false),
  antivirus: z.boolean().default(false),
  mfaEnabled: z.boolean().default(false),
});

export const aiReadinessSchema = z.object({
  usesAI: z.boolean().default(false),
  aiTools: z.array(z.string()).default([]),
  interestedInAI: z.boolean().default(false),
  aiDepartments: z.array(z.string()).default([]),
});

export const businessGoalsSchema = z.object({
  goals: z.array(z.string()).min(1, 'Select at least one goal'),
});

export const painPointsSchema = z.object({
  painPoints: z.array(z.string()).min(1, 'Select at least one pain point'),
});

export const checkupSchema = z.object({
  businessInfo: businessInfoSchema,
  contactDetails: contactDetailsSchema,
  businessCategory: businessCategorySchema,
  team: teamSchema,
  digitalPresence: digitalPresenceSchema,
  sales: salesSchema,
  marketing: marketingSchema,
  operations: operationsSchema,
  technology: technologySchema,
  aiReadiness: aiReadinessSchema,
  businessGoals: businessGoalsSchema,
  painPoints: painPointsSchema,
  consentGiven: z.boolean().refine(val => val === true, 'You must provide consent to proceed.'),
});

export type CheckupLead = z.infer<typeof checkupSchema>;
