export type Language = 'id' | 'en';

export type ProjectCategory =
  | 'all'
  | 'data-bi'
  | 'business-analysis'
  | 'it-project-erp'
  | 'web-integration';

export type EnterpriseTabId =
  | 'ewtp-balongan'
  | 'masterlist-etsp'
  | 'web-brain-sdlc'
  | 'data-audit-migration';

export interface LocalizedString {
  id: string;
  en: string;
}

export interface HeroKpiItem {
  id: string;
  type: 'sdlc-reduction' | 'records-audited' | 'ewtp-progress' | 'academic-gpa';
  startValue?: number;
  targetValue: number;
  decimals: number;
  suffix?: string;
  badge: LocalizedString;
  label: LocalizedString;
  sublabel: LocalizedString;
}

export interface EnterpriseInitiative {
  id: EnterpriseTabId;
  tabLabel: LocalizedString;
  shortCode: string;
  title: LocalizedString;
  highlightBadge: LocalizedString;
  secondaryBadge?: LocalizedString;
  challenge: LocalizedString;
  solution: LocalizedString;
  impact: LocalizedString;
  impactBullets: {
    id: string[];
    en: string[];
  };
  tools: string[];
  disclaimer?: LocalizedString;
}

export interface DwbiAnalyticsData {
  kpis: {
    label: LocalizedString;
    value: LocalizedString;
    subtext: LocalizedString;
  }[];
  salesVsTarget: {
    name: LocalizedString;
    amount: number;
    display: LocalizedString;
  }[];
  categoryContribution: {
    category: string;
    sales: number;
    share: string;
  }[];
  yearlyTrend: {
    year: string;
    sales: number;
    display: LocalizedString;
  }[];
  productClusters: {
    cluster: LocalizedString;
    entries: number;
    profile: LocalizedString;
  }[];
}

export interface PortfolioProject {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedString;
  code: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  summary: LocalizedString;
  keyMetricBadge: LocalizedString;
  businessProblem: LocalizedString;
  technicalApproach: {
    id: string[];
    en: string[];
  };
  deliverables: {
    id: string[];
    en: string[];
  };
  techStack: string[];
  dwbiData?: DwbiAnalyticsData;
}

export interface SkillItem {
  name: string;
  enterpriseTabs?: EnterpriseTabId[];
  projectIds?: string[];
}

export interface CompetencyDomain {
  id: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  iconName: 'database' | 'server' | 'briefcase' | 'layout' | 'users';
  skills: SkillItem[];
}

export interface EducationItem {
  institution: string;
  degree: LocalizedString;
  period: LocalizedString;
  highlight?: LocalizedString;
  details?: LocalizedString;
}

export interface CertificationItem {
  id: string;
  isOfficialLanguageTest?: boolean;
  title: string;
  issuer: string;
  date: LocalizedString;
  durationOrValidity: LocalizedString;
  credentialId: string;
  verificationUrl?: string;
  statusBadge?: LocalizedString;
  subScores?: {
    label: string;
    score: number;
  }[];
}

export interface LeadershipItem {
  role: LocalizedString;
  event: string;
  organization: string;
  year: string;
  description: LocalizedString;
}
