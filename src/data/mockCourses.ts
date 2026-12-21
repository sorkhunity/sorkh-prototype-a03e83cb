import { MiniCourse } from '../types';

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
  }
];
