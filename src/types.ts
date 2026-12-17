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
}

export interface CampaignStrategy {
  id: string;
  title: string;
  productName: string;
  budget: string;
  targetAudience: string;
  createdAt: string;
  status: string;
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
