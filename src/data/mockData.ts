import { UserProfile } from '../types';
import { BUDGET_LABELS, CHANNEL_LABELS, STATUS_LABELS, MINI_COURSES } from './mockCourses';
import { INITIAL_CAMPAIGNS, PRICING_PLANS } from './mockCampaigns';

export { BUDGET_LABELS, CHANNEL_LABELS, STATUS_LABELS, MINI_COURSES };
export { INITIAL_CAMPAIGNS, PRICING_PLANS };

export const USERS_DATA: Record<string, UserProfile> = {
  admin: {
    id: 'user-admin',
    name: 'سارا احمدی (مدیر آکادمی)',
    email: 'admin@sorkh.app',
    role: 'owner',
    status: 'active',
    plan: { id: 'monthly', name: 'اشتراک ماهانه نامحدود', status: 'approved', updated_at: '۱۴۰۲/۱۲/۰۱' },
    profile: { goal: 'مدیریت و مقیاس‌پذیری آکادمی آنلاین', preferredService: 'کمپین‌های اتوماتیک' },
    created_at: '۱۴۰۲/۱۰/۱۵'
  },
  member: {
    id: 'user-member',
    name: 'علی رضایی',
    email: 'ali@example.com',
    role: 'member',
    status: 'active',
    plan: { id: 'single', name: 'خرید یک‌باره کمپین', status: 'approved', updated_at: '۱۴۰۲/۱۲/۱۰' },
    profile: { goal: 'افزایش فروش پوشاک آنلاین', preferredService: 'اینستاگرام' },
    created_at: '۱۴۰۲/۱۱/۰۱'
  }
};
