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

export interface MiniCourse {
  id: string;
  title: string;
  category: string;
  duration: string;
  lessonsCount: number;
  progress: number;
  image: string;
  description: string;
  lessons: {
    id: string;
    title: string;
    duration: string;
    completed: boolean;
    videoUrl?: string;
    summary: string;
    exercises: string[];
  }[];
}

export interface CampaignStrategy {
  id: string;
  title: string;
  productName: string;
  budget: string; // budget_low, budget_medium, budget_high
  targetAudience: string;
  createdAt: string;
  status: 'active' | 'draft' | 'completed';
  days: {
    day: number;
    title: string;
    action: string;
    channel: string; // instagram, telegram, website, email, live
    copy: string;
  }[];
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  badge?: string;
  features: string[];
  isPopular?: boolean;
}
