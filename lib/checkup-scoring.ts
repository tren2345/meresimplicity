import { CheckupData } from '@/components/checkup/checkup-types'

export type CheckupResults = {
  overallScore: number
  scores: {
    digitalMaturity: number
    salesPerformance: number
    marketing: number
    operations: number
    customerExperience: number
    technology: number
    security: number
    aiReadiness: number
    growthPotential: number
  }
  strengths: string[]
  weaknesses: string[]
  opportunities: string[]
  threats: string[]
  priorities: {
    quickWins: string[]
    highImpact: string[]
    longTerm: string[]
  }
  recommendations: {
    title: string
    why: string
    impact: string
    difficulty: string
    outcome: string
  }[]
  insights: string[]
}

export function calculateCheckupResults(data: CheckupData): CheckupResults {
  const normalize = (val: number) => Math.min(100, Math.max(0, Math.round(val)))

  // 1. Digital Maturity Score (Based on website, SEO, analytics, domain, SSL)
  let digitalMaturity = 0;
  if (data.digitalPresence.websiteStatus === 'E-commerce' || data.digitalPresence.websiteStatus === 'Basic') digitalMaturity += 40;
  if (data.digitalPresence.websiteStatus === 'Outdated') digitalMaturity += 20;
  if (data.digitalPresence.domain) digitalMaturity += 10;
  if (data.digitalPresence.ssl) digitalMaturity += 10;
  if (data.digitalPresence.mobileFriendly) digitalMaturity += 20;
  if (data.digitalPresence.seo) digitalMaturity += 10;
  if (data.digitalPresence.googleAnalytics) digitalMaturity += 10;
  digitalMaturity = normalize(digitalMaturity);

  // 2. Sales Performance Score
  let salesPerformance = 20; // base
  if (data.sales.monthlyRevenue !== 'Under R10,000' && data.sales.monthlyRevenue !== 'Prefer not to say') salesPerformance += 20;
  if (data.sales.monthlyLeads > 10) salesPerformance += 20;
  if (data.sales.conversionRate && data.sales.conversionRate > 10) salesPerformance += 20;
  if (data.sales.mainSalesChannel.length > 1) salesPerformance += 20;
  salesPerformance = normalize(salesPerformance);

  // 3. Marketing Score
  let marketing = 0;
  if (data.marketing.currentMethods.length > 0 && !data.marketing.currentMethods.includes('None')) marketing += 30;
  if (data.marketing.budget !== 'Zero' && data.marketing.budget !== '') marketing += 20;
  if (data.marketing.emailMarketing) marketing += 15;
  if (data.marketing.crm) marketing += 15;
  if (data.marketing.adPlatforms.length > 0) marketing += 20;
  marketing = normalize(marketing);

  // 4. Operations Score
  let operations = 10; // base
  if (data.operations.inventory) operations += 10;
  if (data.operations.booking) operations += 10;
  if (data.operations.accounting) operations += 15;
  if (data.operations.cloudStorage) operations += 15;
  if (data.operations.documentMgmt) operations += 10;
  if (data.operations.taskMgmt) operations += 10;
  if (data.operations.payroll) operations += 10;
  if (data.operations.automation) operations += 10;
  operations = normalize(operations);

  // 5. Customer Experience Score
  let customerExperience = 30; // base
  if (data.marketing.googleReviews) customerExperience += 20;
  if (data.marketing.customerRetention) customerExperience += 20;
  if (data.marketing.referralProgram) customerExperience += 15;
  if (data.marketing.newsletter) customerExperience += 15;
  customerExperience = normalize(customerExperience);

  // 6. Technology Score
  let technology = 20; // base
  if (data.technology.os !== '') technology += 10;
  if (data.technology.microsoft365 || data.technology.googleWorkspace) technology += 25;
  if (data.technology.cloudStorage) technology += 20;
  if (data.technology.devices.length > 0) technology += 25;
  technology = normalize(technology);

  // 7. Security Score
  let security = 0;
  if (data.technology.backups) security += 25;
  if (data.technology.passwordManager) security += 15;
  if (data.technology.vpn) security += 15;
  if (data.technology.firewall) security += 15;
  if (data.technology.antivirus) security += 15;
  if (data.technology.mfaEnabled) security += 15;
  if (data.technology.cybersecurity) security -= 20; // Penalty for incident
  security = normalize(security);

  // 8. AI Readiness Score
  let aiReadiness = 0;
  if (data.aiReadiness.usesAI) aiReadiness += 40;
  if (data.aiReadiness.interestedInAI) aiReadiness += 20;
  if (data.aiReadiness.aiTools.length > 0) aiReadiness += Math.min(20, data.aiReadiness.aiTools.length * 10);
  if (data.aiReadiness.aiDepartments.length > 0) aiReadiness += Math.min(20, data.aiReadiness.aiDepartments.length * 10);
  aiReadiness = normalize(aiReadiness);

  // 9. Growth Potential Score
  let growthPotential = 40; // base
  if (data.businessGoals.goals.length >= 3) growthPotential += 20;
  if (data.team.employees !== 'Just me') growthPotential += 20;
  if (data.businessInfo.yearsInBusiness === '3-5 years' || data.businessInfo.yearsInBusiness === '5-10 years') growthPotential += 20;
  growthPotential = normalize(growthPotential);

  // Overall Score Calculation
  const scores = [digitalMaturity, salesPerformance, marketing, operations, customerExperience, technology, security, aiReadiness, growthPotential];
  const overallScore = normalize(scores.reduce((a, b) => a + b, 0) / scores.length);

  // Generative Insights & Strengths/Weaknesses
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const opportunities: string[] = [];
  const threats: string[] = [];
  const recommendations: any[] = [];
  const quickWins: string[] = [];
  const highImpact: string[] = [];
  const longTerm: string[] = [];
  const insights: string[] = [];

  if (security < 50) {
    weaknesses.push('Vulnerable IT security');
    threats.push('High risk of data loss or cyberattack');
    quickWins.push('Enable MFA on all critical accounts');
    quickWins.push('Install Antivirus');
    recommendations.push({
      title: 'Security Audit & Hardening',
      why: 'Your current security score is low, leaving you exposed.',
      impact: 'High',
      difficulty: 'Medium',
      outcome: 'Protected data and business continuity.'
    });
  }

  if (operations < 50) {
    weaknesses.push('Manual and time-consuming operations');
    opportunities.push('Automate repetitive tasks to save time');
    highImpact.push('Implement a central operational system or ERP');
    recommendations.push({
      title: 'Operational Automation',
      why: 'You are losing hours each week to manual data entry.',
      impact: 'High',
      difficulty: 'High',
      outcome: 'Streamlined workflows and reduced human error.'
    });
  }

  if (digitalMaturity < 50) {
    weaknesses.push('Limited digital presence');
    threats.push('Losing market share to digitally savvy competitors');
    quickWins.push('Register a custom domain');
    highImpact.push('Launch or revamp business website');
  } else {
    strengths.push('Strong digital foundation');
  }

  if (salesPerformance >= 70) {
    strengths.push('Healthy sales performance and conversion');
  }

  if (aiReadiness >= 60) {
    strengths.push('Forward-thinking AI adoption');
  } else if (aiReadiness < 30) {
    opportunities.push('Leverage AI tools for content and admin');
    longTerm.push('Explore custom AI solutions for your industry');
  }

  if (customerExperience < 50) {
    quickWins.push('Set up a Google Reviews request campaign');
  }

  if (recommendations.length === 0) {
    recommendations.push({
      title: 'Strategic Growth Consulting',
      why: 'You have a solid foundation but need a tailored growth roadmap.',
      impact: 'High',
      difficulty: 'Medium',
      outcome: 'Clear path to scaling without breaking operations.'
    });
  }

  // Ensure minimum arrays
  if (strengths.length === 0) strengths.push('Willingness to optimize and improve');
  if (weaknesses.length === 0) weaknesses.push('Minor operational bottlenecks');
  if (opportunities.length === 0) opportunities.push('Market expansion');
  if (threats.length === 0) threats.push('Changing consumer expectations');

  insights.push(`Your business shows strong potential with an overall health score of ${overallScore}%.`);
  if (security < 50) insights.push('Immediate attention is required on your IT security to prevent data loss.');
  if (operations < 50) insights.push('Automating your internal operations will be your biggest lever for growth.');

  return {
    overallScore,
    scores: {
      digitalMaturity,
      salesPerformance,
      marketing,
      operations,
      customerExperience,
      technology,
      security,
      aiReadiness,
      growthPotential,
    },
    strengths,
    weaknesses,
    opportunities,
    threats,
    priorities: {
      quickWins: quickWins.length ? quickWins.slice(0, 3) : ['Review current software subscriptions'],
      highImpact: highImpact.length ? highImpact.slice(0, 3) : ['Implement CRM system'],
      longTerm: longTerm.length ? longTerm.slice(0, 3) : ['Full digital transformation'],
    },
    recommendations,
    insights
  }
}
