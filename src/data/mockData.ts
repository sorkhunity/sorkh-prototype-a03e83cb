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
    channel: string; // instagram, telegram, website, email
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

export const MINI_COURSES: MiniCourse[] = [
  {
    id: 'course-1',
    title: 'مهندسی قلاب ذهنی (Hook Science)',
    category: 'کپی‌رایتینگ و جذب',
    duration: '۴۵ دقیقه',
    lessonsCount: 4,
    progress: 75,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    description: 'چگونه در ۳ ثانیه اول توجه مشتری را جلب کنید و او را تا انتهای قیف فروش هدایت کنید.',
    lessons: [
      {
        id: 'l-1',
        title: 'درس اول: آناتومی یک قلاب ۳ ثانیه‌ای',
        duration: '۱۲ دقیقه',
        completed: true,
        summary: 'شناخت محرک‌های عصبی انسان در مواجهه با تیترهای تبلیغاتی و استفاده از تضاد.',
        exercises: ['نوشتن ۳ تیتر بر اساس فرمول سوالی', 'تست تیتر روی مخاطب آزمایشی']
      },
      {
        id: 'l-2',
        title: 'درس دوم: برجسته‌سازی درد پنهان مشتری',
        duration: '۱۴ دقیقه',
        completed: true,
        summary: 'چگونه مشکل عمیق مشتری را نام ببریم تا حس کند دقیقاً او را درک می‌کنیم.',
        exercises: ['لیست کردن ۳ درد اصلی مخاطب هدف', 'نگارش پاراگراف همدلی']
      },
      {
        id: 'l-3',
        title: 'درس سوم: راه‌حل جادویی و مزیت رقابتی',
        duration: '۱۱ دقیقه',
        completed: true,
        summary: 'معرفی محصول به عنوان داروی قطعی درد بدون اغراق‌های غیرقابل باور.',
        exercises: ['تدوین عبارت ارزش پیشنهادی یک خطی']
      },
      {
        id: 'l-4',
        title: 'درس چهارم: دعوت به اقدام (CTA) انفجاری',
        duration: '۸ دقیقه',
        completed: false,
        summary: 'ایجاد حس ضرورت و کمیاب بودن برای نهایی کردن خرید در همان لحظه.',
        exercises: ['طراحی دکمه با تخفیف زمان‌دار']
      }
    ]
  },
  {
    id: 'course-2',
    title: 'قیف فروش ۷ روزه با هوش مصنوعی',
    category: 'استراتژی کمپین',
    duration: '۶۰ دقیقه',
    lessonsCount: 5,
    progress: 40,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    description: 'آموزش ساخت قیف‌های اتوماتیک اینستاگرام و ایمیل مارکتینگ با کمک ابزارهای هوش مصنوعی.',
    lessons: [
      {
        id: 'lc-1',
        title: 'روز صفر: نقشه راه و شناخت مخاطب',
        duration: '۱۰ دقیقه',
        completed: true,
        summary: 'چگونه پرسونای خریدار را استخراج کنیم و پلتفرم مناسب را انتخاب کنیم.',
        exercises: ['تکمیل برگه پرسشنامه خریدار']
      },
      {
        id: 'lc-2',
        title: 'روز ۱ و ۲: پیش‌گرمایش و جلب اعتماد',
        duration: '۱۵ دقیقه',
        completed: true,
        summary: 'انتشار محتوای آموزشی رایگان و داستان‌سرایی پیرامون مشکل اصلی.',
        exercises: ['نگارش اولین پست داستان‌سرایی']
      },
      {
        id: 'lc-3',
        title: 'روز ۳ و ۴: رونمایی محصول و تخفیف ویژه',
        duration: '۱۵ دقیقه',
        completed: false,
        summary: 'افتتاح فروشگاه با بونوس‌های انحصاری برای خریداران اولیه.',
        exercises: ['تنظیم کد تخفیف محدود']
      },
      {
        id: 'lc-4',
        title: 'روز ۵ و ۶: رفع موانع و پاسخ به سوالات متداول',
        duration: '۱۲ دقیقه',
        completed: false,
        summary: 'برطرف کردن تردیدها، انتشار رضایت‌نامه مشتریان قبلی.',
        exercises: ['گردآوری ۳ نظر مثبت از مشتریان']
      },
      {
        id: 'lc-5',
        title: 'روز ۷: ضرب‌الاجل پایانی و بستن کمپین',
        duration: '۸ دقیقه',
        completed: false,
        summary: 'اعلام پایان مهلت تخفیف و ایجاد فوریت نهایی.',
        exercises: ['ارسال پیام یادآوری ۳ ساعت به پایان']
      }
    ]
  },
  {
    id: 'course-3',
    title: 'تبلیغ‌نویسی وبینار و رویداد فروش',
    category: 'تبلیغ‌نویسی',
    duration: '۳۵ دقیقه',
    lessonsCount: 3,
    progress: 0,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    description: 'چگونه سالن وبینار یا لایو اینستاگرام را با صدها خریدار آماده پرواز کنید.',
    lessons: [
      {
        id: 'lw-1',
        title: 'انتخاب وعده بزرگ وبینار',
        duration: '۱۲ دقیقه',
        completed: false,
        summary: 'چگونه عنوانی انتخاب کنیم که مخاطب برای ثبت‌نام سر و دست بشکند.',
        exercises: ['ساخت عنوان جذاب برای وبینار']
      },
      {
        id: 'lw-2',
        title: 'صفحه فرود ثبت‌نام با نرخ تبدیل بالا',
        duration: '۱۵ دقیقه',
        completed: false,
        summary: 'عناصر کلیدی لندینگ پیج وبینار از جمله بایو و بولت‌پوینت‌ها.',
        exercises: ['طراحی متن لندینگ در کمتر از ۲۰ دقیقه']
      },
      {
        id: 'lw-3',
        title: 'پیام‌های یادآوری واتساپ و پیامک',
        duration: '۸ دقیقه',
        completed: false,
        summary: 'جلوگیری از ریزش شرکت‌کنندگان با سیستم یادآوری هوشمند.',
        exercises: ['تنظیم سناریو پیامک یادآوری']
      }
    ]
  }
];

export const INITIAL_CAMPAIGNS: CampaignStrategy[] = [
  {
    id: 'camp-1',
    title: 'کمپین عیدانه پوشاک پاک',
    productName: 'پوشاک ارگانیک الیاف طبیعی',
    budget: 'budget_low',
    targetAudience: 'بانوان ۲۵ تا ۴۰ سال علاقه‌مند به محیط زیست',
    createdAt: '۱۴۰۲/۱۲/۱۵',
    status: 'active',
    days: [
      { day: 1, title: 'تیزر آگاهی‌بخشی', action: 'انتشار پست اینستاگرام درباره پلاستیک در طبیعت', channel: 'instagram', copy: 'آیا می‌دانید لباس‌های پلاستیکی چه بلایی سر پوست شما می‌آورند؟' },
      { day: 2, title: 'آموزش تفاوت الیاف', action: 'استوری مقایسه لباس نخی با الیاف مصنوعی', channel: 'instagram', copy: 'نفس کشیدن پوست با پوشاک پاک...' },
      { day: 3, title: 'رونمایی کلکسیون بهار', action: 'پخش زنده و معرفی ۵ مدل جدید', channel: 'live', copy: 'کلکسیون جدید رسید! با تخفیف ویژه ۴۸ ساعته.' },
      { day: 4, title: 'پاسخ به سوالات', action: 'استیکر پرسش و پاسخ سایز و ارسال', channel: 'instagram', copy: 'هر سوالی درباره جنس پارچه‌ها دارید بپرسید...' },
      { day: 5, title: 'رضایت‌نامه خریداران', action: 'اشتراک‌گذاری عکس مشتریان راضی', channel: 'instagram', copy: 'نظر خانم دکتر مهدوی پس از دریافت سفارش...' },
      { day: 6, title: 'هشدار پایان تخفیف', action: 'یادآوری اتمام مهلت بونوس ویژه', channel: 'telegram', copy: 'فقط ۲۴ ساعت تا پایان هدیه ارسال رایگان مانده است.' },
      { day: 7, title: 'بستن درها', action: 'اعلام اتمام موجودی پارت اول', channel: 'instagram', copy: 'پارت اول به اتمام رسید. منتظر پارت بعدی باشید.' }
    ]
  },
  {
    id: 'camp-2',
    title: 'جذب هنرجوی آکادمی آنلاین',
    productName: 'دوره جامع بازاریابی دیجیتال',
    budget: 'budget_medium',
    targetAudience: 'فریلسرها و صاحب‌مشاغل خانگی',
    createdAt: '۱۴۰۲/۱۱/۲۰',
    status: 'completed',
    days: [
      { day: 1, title: 'چالش رایگان ۳ روزه', action: 'دعوت به گروه تلگرامی آموزش رایگان', channel: 'telegram', copy: 'چگونه در ۷ روز اولین مشتری اینترنتی خود را بگیریم؟' },
      { day: 2, title: 'تحلیل نمونه موردی واقعی', action: 'انتشار ویس آموزشی و وویس کیس‌استادی', channel: 'telegram', copy: 'ببینید چطور فروشگاه لوازم آرایشی فروش خود را ۳ برابر کرد.' },
      { day: 3, title: 'بازگشایی ثبت‌نام دوره جامع', action: 'اعلام تخفیف ۵۰ درصدی برای ۱۰۰ نفر اول', channel: 'website', copy: 'ظرفیت باقیمانده بورس تحصیلی محدود است.' },
      { day: 4, title: 'لایو پرسش و پاسخ', action: 'برگزاری پرسش و پاسخ زنده', channel: 'live', copy: 'آیا این دوره برای صفر کیلومترها مناسب است؟ پاسخ زنده.' },
      { day: 5, title: 'مهلت رو به پایان', action: 'ارسال ایمیل یادآوری', channel: 'email', copy: 'چند ساعت تا بسته شدن تخفیف ویژه باقی است.' },
      { day: 6, title: 'آخرین فرصت پیوستن', action: 'استوری شمارش معکوس', channel: 'instagram', copy: 'فرصتی که دیگر تکرار نمی‌شود...' },
      { day: 7, title: 'پایان ثبت‌نام', action: 'بستن سبد خرید و شروع کلاس‌ها', channel: 'website', copy: 'ثبت‌نام بسته شد. خوش‌آمدگویی به هنرجویان جدید.' }
    ]
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'پلن رایگان (پایه)',
    price: '۰',
    period: 'همیشه رایگان',
    features: [
      'دسترسی به ۵۰٪ ابزارها و مینی‌دوره‌ها',
      'طراحی ۱ کمپین آزمایشی با هوش مصنوعی',
      'دسترسی به انجمن پرسش و پاسخ',
      'پشتیبانی کامیونیتی'
    ]
  },
  {
    id: 'single',
    name: 'خرید یک‌باره کمپین',
    price: '۴۹۰,۰۰۰',
    period: 'تومان / یک کمپین کامل',
    badge: 'پیشنهاد ویژه 🚀',
    isPopular: true,
    features: [
      'استراتژی کامل و اختصاصی ۷ روزه',
      'تولید خودکار تمام متون کپی‌رایتینگ و قلاب‌ها',
      'سناریوی دقیق اینستاگرام و پیامک',
      'فایل راهنمای PDF قابل دانلود'
    ]
  },
  {
    id: 'monthly',
    name: 'اشتراک ماهانه نامحدود',
    price: '۲۹۰,۰۰۰',
    period: 'تومان / ماهانه',
    badge: 'پیشنهاد حرفه‌ای ⭐',
    features: [
      'کمپین‌های نامحدود هوش مصنوعی',
      'دسترسی کامل به تمام مینی‌دوره‌ها و ویدیوها',
      'بروزرسانی‌های هفتگی الگوریتم فروش',
      'پشتیبانی اختصاصی و اولویت‌دار'
    ]
  }
];
