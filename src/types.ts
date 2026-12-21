export interface CampaignQnAMessage {
  id: string;
  question: string;
  answer: string;
  timestamp: string;
}
export interface Exercise {
  id: string;
  title: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  summary: string;
  exercises: string[];
}

export interface MiniCourse {
  id: string;
  title: string;
  category: string;
  duration: string;
  lessonsCount: number;
  progress: number;
  image: string;
  description: string;
  lessons: Lesson[];
}

export interface CampaignDay {
  day: number;
  title: string;
  action: string;
  channel: string;
  copy: string;
  smsScript?: string;
  storyScript?: string;
}

export interface FunnelStage {
  stageName: string;
  objective: string;
  tactic: string;
  conversionTarget: string;
}

export interface CampaignKPI {
  metric: string;
  target: string;
  description: string;
}

export interface BudgetAllocationItem {
  channel: string;
  percentage: number;
  estimatedBudget: string;
  expectedRoi: string;
}

export interface CampaignStrategy {
  id: string;
  title: string;
  productName: string;
  budget: string;
  targetAudience: string;
  createdAt: string;
  status: string;
  offerDetails?: {
    hookHeadline: string;
    irresistiblePromise: string;
    coreValueProposition: string;
    urgencyDriver: string;
  };
  funnelStages?: FunnelStage[];
  kpis?: CampaignKPI[];
  budgetAllocation?: BudgetAllocationItem[];
  landingPageHeadline?: string;
  landingPageBulletPoints?: string[];
  days: CampaignDay[];
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  badge?: string;
  isPopular?: boolean;
  features: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  roleTitle: string;
  avatarUrl: string;
  startupName: string;
  goal: string;
  pain: string;
  points: number;
  completedLessonsCount: number;
  activeCampaignsCount: number;
}

export interface CampaignQnAMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

