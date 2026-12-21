import { UserProfile } from '../types';

export const BUDGET_LABELS: Record<string, string> = {
  budget_low: 'کم (زیر ۲ میلیون تومان)',
  budget_medium: 'متوسط (۵ تا ۱۰ میلیون تومان)',
  budget_high: 'بالا (بیش از ۱۰ میلیون تومان)',
};

export const CHANNEL_LABELS: Record<string, string> = {
  instagram: 'اینستاگرام',
  telegram: 'تلگرام',
  website: 'وب‌سایت',
  email: 'ایمیل مارکتینگ',
  live: 'لایو / رویداد',
};

export const STATUS_LABELS: Record<string, string> = {
  active: 'فعال و در جریان',
  draft: 'پیش‌نویس',
  completed: 'تکمیل‌شده',
};

export const USERS_DATA: Record<string, UserProfile> = {
  ali: {
    id: 'ali-01',
    name: 'کاربر اول',
    age: 26,
    roleTitle: 'کارآفرین استارتاپی',
    avatarUrl: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    startupName: 'استارتاپ پوشاک پاک',
    goal: 'ساخت کمپین ارزان و سریع بدون نیاز به متخصص گران‌قیمت',
    pain: 'عدم توانایی مالی در استخدام آژانس مارکتینگ',
    points: 840,
    completedLessonsCount: 12,
    activeCampaignsCount: 3,
  },
  sara: {
    id: 'sara-02',
    name: 'سارا',
    age: 30,
    roleTitle: 'مدیر مارکتینگ نوپا',
    avatarUrl: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    startupName: 'آکادمی آنلاین رشد',
    goal: 'بهینه‌سازی فروش هفتگی و افزایش نرخ تبدیل',
    pain: 'کمبود وقت و چالش در کپی‌رایتینگ ترغیب‌کننده',
    points: 1250,
    completedLessonsCount: 18,
    activeCampaignsCount: 5,
  },
};
