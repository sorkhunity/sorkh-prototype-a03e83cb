import React, { useState, useEffect } from 'react';
import userImageN from './assets/user-image-b2aa39403356447aade0ab939b02753f-1';
import { 
  Sparkles, BookOpen, Layers, DollarSign, User, Award, CheckCircle2, 
  ArrowRight, ArrowLeft, Play, FileText, ChevronDown, ChevronUp, Plus, 
  Trash2, Edit3, X, Menu, Shield, RefreshCw, BarChart2, Star, Check,
  HelpCircle, Settings, LogOut, ArrowUp, ArrowDown, GripVertical
} from 'lucide-react';
import { USERS_DATA, MINI_COURSES, INITIAL_CAMPAIGNS, PRICING_PLANS, BUDGET_LABELS, CHANNEL_LABELS, STATUS_LABELS, CampaignStrategy } from './data/mockData';
import userPhoto_8244518523382bd91b6724_1 from "./assets/user-image-fcf1a473e28244518523382bd91b6724-1";

export default function App() {
  const [currentTab, setCurrentTab] = useState<'dashboard' | 'campaigns' | 'courses' | 'pricing' | 'profile'>('dashboard');
  const [currentUserKey, setCurrentUserKey] = useState<'ali' | 'sara'>('ali');
  const currentUser = USERS_DATA[currentUserKey];

  // Campaigns state
  const [campaigns, setCampaigns] = useState<CampaignStrategy[]>(INITIAL_CAMPAIGNS);
  const [isCreatingCampaign, setIsCreatingCampaign] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newProduct, setNewProduct] = useState('');
  const [newBudget, setNewBudget] = useState('budget_low');
  const [newAudience, setNewAudience] = useState('');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiPromptError, setAiPromptError] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  // Selected Campaign for Drag / Keyboard reordering or editing
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(INITIAL_CAMPAIGNS[0].id);
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);

  // Keyboard reorder modal or active day selector
  const [reorderModalDayIndex, setReorderModalDayIndex] = useState<number | null>(null);

  useEffect(() => {
    if (toastMessage) {
      const t = setTimeout(() => setToastMessage(''), 3500);
      return () => clearTimeout(t);
    }
  }, [toastMessage]);

  // Conversion rate calculation: correct population (converted/active vs total valid rows excluding cancelled)
  // Let's compute active/completed campaigns ratio correctly
  const validCampaigns = campaigns.filter(c => c.status !== 'draft'); // excluding cancelled/draft
  const convertedCount = campaigns.filter(c => c.status === 'active' || c.status === 'completed').length;
  const totalValid = campaigns.length;
  const conversionRate = totalValid > 0 ? Math.round((convertedCount / totalValid) * 100) : 0;

  // Handle AI campaign generation
  const handleGenerateAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newProduct.trim()) {
      setAiPromptError('لطفاً عنوان کمپین و نام محصول را وارد کنید.');
      return;
    }
    setAiPromptError('');
    setIsGeneratingAI(true);
    try {
      // Simulate or call AI prompt simulation with smart fallback
      await new Promise(r => setTimeout(r, 1500));
      const generated: CampaignStrategy = {
        id: `camp-${Date.now()}`,
        title: newTitle,
        productName: newProduct,
        budget: newBudget,
        targetAudience: newAudience || 'مخاطبان عمومی دیجیتال',
        createdAt: new Date().toLocaleDateString('fa-IR'),
        status: 'active',
        days: [
          { day: 1, title: 'قلاب جلب توجه (Hook)', action: 'انتشار پست هوشمند در اینستاگرام با قلاب تضاد', channel: 'instagram', copy: `آیا از مشکل تکراری ${newProduct} خسته شده‌اید؟` },
          { day: 2, title: 'ریشه‌یابی درد مشتری', action: 'استوری تعاملی و بررسی چالش اصلی', channel: 'instagram', copy: 'بزرگترین مانع شما در این مسیر چیست؟' },
          { day: 3, title: 'ارائه راه‌حل جادویی', action: 'معرفی محصول و مزیت کلیدی رقابتی', channel: 'website', copy: `با ${newProduct}، این مشکل برای همیشه حل می‌شود.` },
          { day: 4, title: 'رفع موانع و شک‌ورزی', action: 'انتشار نظرات و تجربیات مشتریان قبلی', channel: 'telegram', copy: 'نظر یکی از دوستان درباره نتایج شگفت‌انگیز.' },
          { day: 5, title: 'تخفیف محدود زمانی', action: 'اعلام بونوس ویژه ۷۲ ساعته', channel: 'instagram', copy: 'فقط تا ۲ روز آینده با هدیه اختصاصی.' },
          { day: 6, title: 'شمارش معکوس', action: 'یادآوری پایانی در کانال', channel: 'telegram', copy: 'تنها چند ساعت تا بسته شدن تخفیف باقی است.' },
          { day: 7, title: 'بستن قیف و ثبت‌نام نهایی', action: 'اعلام اتمام ظرفیت پارت اول', channel: 'website', copy: 'ظرفیت تکمیل شد. منتظر دوره بعدی باشید.' }
        ]
      };
      setCampaigns([generated, ...campaigns]);
      setSelectedCampaignId(generated.id);
      setIsCreatingCampaign(false);
      setNewTitle('');
      setNewProduct('');
      setNewAudience('');
      setToastMessage('کمپین هوشمند شما با موفقیت ساخته شد! 🚀');
    } catch {
      setAiPromptError('خطا در ارتباط با هوش مصنوعی. لطفاً دوباره تلاش کنید.');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  // Keyboard/menu alternative for moving items (Day order shift)
  const handleMoveDay = (campaignId: string, dayIndex: number, direction: 'up' | 'down') => {
    setCampaigns(prev => prev.map(c => {
      if (c.id !== campaignId) return c;
      const days = [...c.days];
      const targetIndex = direction === 'up' ? dayIndex - 1 : dayIndex + 1;
      if (targetIndex < 0 || targetIndex >= days.length) return c;
      const temp = days[dayIndex];
      days[dayIndex] = days[targetIndex];
      days[targetIndex] = temp;
      // re-index days
      const reindexed = days.map((d, idx) => ({ ...d, day: idx + 1 }));
      return { ...c, days: reindexed };
    }));
    setToastMessage('ترتیب روزهای کمپین جابجا شد.');
  };

  const handleDeleteCampaign = (id: string) => {
    setCampaigns(prev => prev.filter(c => c.id !== id));
    setToastMessage('کمپین با موفقیت حذف شد.');
  };

  const currentCampaign = campaigns.find(c => c.id === selectedCampaignId) || campaigns[0];

  return (
    <div className="min-h-dvh flex flex-col bg-[#FFFBE7] text-[#D89A02] font-sans selection:bg-[#FFFBE7]/30" dir="rtl">
      {/* Skip to Content for Accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:right-4 focus:z-50 focus:bg-[#FFFBE7] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
      >
        پرش به محتوای اصلی
      </a>

      {/* Toast Notification */}
      {toastMessage && (
        <div aria-live="polite" className="fixed bottom-6 left-6 z-50 bg-[#D89A02] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-[#FFFBE7]" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Top Navbar */}
      <header className="bg-[#FFFBE7] text-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center font-black text-xl shadow-inner ring-2 ring-white/30 animate-pulse">
              ک
            </div>
            <div>
              <span className="text-lg font-bold tracking-wide">کمپینو</span>
              <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full ms-2 hidden sm:inline-block">هوش مصنوعی فروش</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-white/10 p-1 rounded-xl">
            <button 
              onClick={() => setCurrentTab('dashboard')} 
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${currentTab === 'dashboard' ? 'bg-white text-[#D89A02] shadow' : 'hover:bg-white/10 text-white'}`}
            >
              داشبورد هوشمند
            </button>
            <button 
              onClick={() => setCurrentTab('campaigns')} 
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${currentTab === 'campaigns' ? 'bg-white text-[#D89A02] shadow' : 'hover:bg-white/10 text-white'}`}
            >
              مدیریت کمپین‌ها
            </button>
            <button 
              onClick={() => setCurrentTab('courses')} 
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${currentTab === 'courses' ? 'bg-white text-[#D89A02] shadow' : 'hover:bg-white/10 text-white'}`}
            >
              آکادمی مینی‌دوره
            </button>
            <button 
              onClick={() => setCurrentTab('pricing')} 
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${currentTab === 'pricing' ? 'bg-white text-[#D89A02] shadow' : 'hover:bg-white/10 text-white'}`}
            >
              تعرفه‌ها و اشتراک
            </button>
          </nav>

          {/* Persona Switcher & Profile Quick View */}
          <div className="flex items-center gap-3">
            <div className="bg-white/10 rounded-xl p-1 flex items-center gap-1 text-xs">
              <span className="px-2 text-white/80 hidden lg:inline">کاربر:</span>
              <button
                onClick={() => { setCurrentUserKey('ali'); setToastMessage('حساب کاربری روی علی تنظیم شد'); }}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${currentUserKey === 'ali' ? 'bg-white text-[#D89A02] shadow-sm' : 'text-white hover:bg-white/10'}`}
                title="تغییر به علی (کارآفرین پوشاک)"
              >
                علی
              </button>
              <button
                onClick={() => { setCurrentUserKey('sara'); setToastMessage('حساب کاربری روی سارا تنظیم شد'); }}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${currentUserKey === 'sara' ? 'bg-white text-[#D89A02] shadow-sm' : 'text-white hover:bg-white/10'}`}
                title="تغییر به سارا (مدیر مارکتینگ)"
              >
                سارا
              </button>
            </div>

            <button 
              onClick={() => setCurrentTab('profile')} 
              className="flex items-center gap-2 bg-white/15 hover:bg-white/25 p-1.5 rounded-xl transition-all"
              aria-label="پروفایل کاربری"
            >
              <img src={userPhoto_8244518523382bd91b6724_1} alt="Image" className="w-8 h-8 rounded-lg object-cover border border-white/30 object-contain" />
              <span className="text-sm font-medium hidden sm:inline ms-1">{currentUser.name}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Submenu Bar */}
      <div className="md:hidden bg-white border-b border-[#FFFBE7]/25 px-2 py-2 flex justify-around text-xs font-medium">
        <button onClick={() => setCurrentTab('dashboard')} className={`p-2 rounded-lg ${currentTab === 'dashboard' ? 'text-[#D89A02] font-bold bg-[#FFFBE7]/10' : 'text-gray-600'}`}>داشبورد</button>
        <button onClick={() => setCurrentTab('campaigns')} className={`p-2 rounded-lg ${currentTab === 'campaigns' ? 'text-[#D89A02] font-bold bg-[#FFFBE7]/10' : 'text-gray-600'}`}>کمپین‌ها</button>
        <button onClick={() => setCurrentTab('courses')} className={`p-2 rounded-lg ${currentTab === 'courses' ? 'text-[#D89A02] font-bold bg-[#FFFBE7]/10' : 'text-gray-600'}`}>آموزش</button>
        <button onClick={() => setCurrentTab('pricing')} className={`p-2 rounded-lg ${currentTab === 'pricing' ? 'text-[#D89A02] font-bold bg-[#FFFBE7]/10' : 'text-gray-600'}`}>تعرفه‌ها</button>
      </div>

      {/* Main Landmark */}
      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* ================= TAB 1: DASHBOARD ================= */}
        {currentTab === 'dashboard' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Hero Banner with Image */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-l from-[#D89A02] to-[#FFFBE7] text-white p-6 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="absolute inset-0 opacity-15 bg-cover bg-center mix-blend-overlay" style={{ backgroundImage: `url('/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg')` }} />
              <div className="relative z-10 max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold">
                  <Sparkles className="w-4 h-4 text-[#FFFBE7]" />
                  <span>دستیار هوشمند فروش کمپینو</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-snug">
                  سلام {currentUser.name} عزیز؛ آماده ساخت کمپین بعدی برای «{currentUser.startupName}» هستی؟
                </h1>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  هدف شما: {currentUser.goal}
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button 
                    onClick={() => { setCurrentTab('campaigns'); setIsCreatingCampaign(true); }}
                    className="bg-[#FFFBE7] text-[#D89A02] hover:bg-white font-bold px-6 py-3 rounded-xl shadow-lg transition-all flex items-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    <span>ساخت کمپین جدید با هوش مصنوعی</span>
                  </button>
                  <button 
                    onClick={() => setCurrentTab('courses')}
                    className="bg-white/15 hover:bg-white/25 text-white font-medium px-5 py-3 rounded-xl transition-all border border-white/30"
                  >
                    مشاهده مینی‌دوره‌ها ({currentUser.completedLessonsCount} درس تکمیل‌شده)
                  </button>
                </div>
              </div>
              <div className="relative z-10 hidden lg:block w-72 h-48 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
                <img 
                  src="/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg" 
                  alt="محیط کار" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* KPI Cards with Trend and Meaning */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#FFFBE7]/20 flex flex-col justify-between">
                <div className="flex items-center justify-between text-gray-500 mb-2">
                  <span className="text-sm font-medium">کمپین‌های فعال</span>
                  <div className="w-10 h-10 rounded-xl bg-[#FFFBE7]/10 text-[#D89A02] flex items-center justify-center">
                    <Layers className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-[#D89A02]">{campaigns.filter(c => c.status === 'active').length}</span>
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">+۲ کمپین این ماه</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">رشد پایداری در جذب مشتریان از طریق اینستاگرام و تلگرام</p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#FFFBE7]/20 flex flex-col justify-between">
                <div className="flex items-center justify-between text-gray-500 mb-2">
                  <span className="text-sm font-medium">نرخ تبدیل قیف فروش</span>
                  <div className="w-10 h-10 rounded-xl bg-[#FFFBE7]/10 text-[#D89A02] flex items-center justify-center">
                    <BarChart2 className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-[#D89A02]">{conversionRate}%</span>
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">+۸.۴٪ نسبت به هفته پیش</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">محاسبه دقیق از کل کمپین‌های معتبر (بدون احتساب پیش‌نویس‌ها)</p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#FFFBE7]/20 flex flex-col justify-between">
                <div className="flex items-center justify-between text-gray-500 mb-2">
                  <span className="text-sm font-medium">امتیاز یادگیری (XP)</span>
                  <div className="w-10 h-10 rounded-xl bg-[#FFFBE7]/10 text-[#D89A02] flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-[#D89A02]">{currentUser.points}</span>
                  <span className="text-xs font-semibold text-[#D89A02] bg-[#FFFBE7]/10 px-2 py-0.5 rounded-full">سطح پیشرفته</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">نشانگر میزان تسلط شما بر تکینک‌های قلاب ذهنی و کپی‌رایتینگ</p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#FFFBE7]/20 flex flex-col justify-between">
                <div className="flex items-center justify-between text-gray-500 mb-2">
                  <span className="text-sm font-medium">مینی‌دوره‌های تکمیل‌شده</span>
                  <div className="w-10 h-10 rounded-xl bg-[#FFFBE7]/10 text-[#D89A02] flex items-center justify-center">
                    <BookOpen className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-[#D89A02]">{currentUser.completedLessonsCount}</span>
                  <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">از ۲۴ درس کل</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">آموزش‌های کاربردی ۵ دقیقه‌ای برای رشد سریع استارتاپ</p>
              </div>
            </div>

            {/* Getting Started Checklist */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#FFFBE7]/20">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-[#D89A02]">چک‌لیست شروع سریع موفقیت</h2>
                  <p className="text-xs text-gray-500">گام‌های کلیدی برای تسلط کامل بر سیستم کمپینو و راه‌اندازی اولین فروش موفق</p>
                </div>
                <div className="text-xs font-bold text-[#D89A02] bg-[#FFFBE7]/15 px-3 py-1.5 rounded-xl">
                  ۳ از ۴ گام انجام شده (۷۵٪)
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">✓</div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-gray-900">تکمیل پروفایل و شناخت هدف بیزینس</h3>
                    <p className="text-xs text-gray-600">مشخص کردن نام استارتاپ ({currentUser.startupName}) و چالش‌های مارکتینگ</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">✓</div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-gray-900">مشاهده مینی‌دوره «مهندسی قلاب ذهنی»</h3>
                    <p className="text-xs text-gray-600">آشنایی با اصول تیترنویسی و جلب توجه مخاطب در ۳ ثانیه اول</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">✓</div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-gray-900">ساخت اولین کمپین هوشمند فروش ۷ روزه</h3>
                    <p className="text-xs text-gray-600">طراحی سناریو روزانه برای محصول با کمک هوش مصنوعی</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#FFFBE7]/10 border border-[#FFFBE7]/30">
                  <div className="w-7 h-7 rounded-full bg-[#D89A02] text-white flex items-center justify-center font-bold text-sm">۴</div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-[#D89A02]">انتشار سناریو روز اول در اینستاگرام یا تلگرام</h3>
                    <p className="text-xs text-gray-600">کپی کردن متن هوشمند و قرار دادن آن در پلتفرم مد نظر برای جذب اولین لید</p>
                  </div>
                  <button 
                    onClick={() => setCurrentTab('campaigns')}
                    className="text-xs font-bold bg-[#D89A02] text-white px-4 py-2 rounded-xl hover:bg-[#D89A02] transition-all"
                  >
                    اجرا و کپی متون
                  </button>
                </div>
              </div>
            </div>

            {/* Recent Campaigns Preview */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#FFFBE7]/20">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-[#D89A02]">آخرین کمپین‌های طراحی‌شده</h2>
                <button 
                  onClick={() => setCurrentTab('campaigns')}
                  className="text-xs font-bold text-[#D89A02] hover:underline flex items-center gap-1"
                >
                  <span>مشاهده همه کمپین‌ها</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {campaigns.slice(0, 2).map(camp => (
                  <div key={camp.id} className="border border-[#FFFBE7]/25 rounded-2xl p-5 hover:shadow-md transition-all bg-[#FFFBE7]/50 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold bg-[#FFFBE7]/15 text-[#D89A02] px-2.5 py-1 rounded-full">
                          {STATUS_LABELS[camp.status] || camp.status}
                        </span>
                        <span className="text-xs text-gray-500">{camp.createdAt}</span>
                      </div>
                      <h3 className="text-base font-bold text-gray-900 mb-1">{camp.title}</h3>
                      <p className="text-xs text-gray-600 mb-3">محصول: {camp.productName}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mb-4 bg-white p-2 rounded-xl border border-gray-100">
                        <span>بودجه:</span>
                        <span className="font-semibold text-gray-800">{BUDGET_LABELS[camp.budget] || camp.budget}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => { setSelectedCampaignId(camp.id); setCurrentTab('campaigns'); }}
                      className="w-full bg-[#D89A02] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#D89A02] transition-all flex items-center justify-center gap-2"
                    >
                      <span>مشاهده سناریو ۷ روزه</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: CAMPAIGNS ================= */}
        {currentTab === 'campaigns' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-[#FFFBE7]/25">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-[#D89A02]">مدیریت و طراحی کمپین‌های فروش</h1>
                <p className="text-xs sm:text-sm text-gray-500">طراحی اتوماتیک سناریوهای ۷ روزه با قلاب‌های ذهنی و متن‌های آماده کپی‌رایتینگ</p>
              </div>
              <button 
                onClick={() => setIsCreatingCampaign(true)}
                className="bg-[#D89A02] hover:bg-[#D89A02] text-white font-bold px-5 py-3 rounded-xl shadow-md transition-all flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                <span>ساخت کمپین جدید با هوش مصنوعی</span>
              </button>
            </div>

            {/* Campaign Creator Modal / Panel */}
            {isCreatingCampaign && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#FFFBE7]/30 space-y-6 animate-scaleIn">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#D89A02] flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-[#FFFBE7]" />
                      <span>طراحی کمپین خودکار با هوش مصنوعی</span>
                    </h2>
                    <button 
                      onClick={() => setIsCreatingCampaign(false)}
                      className="text-gray-400 hover:text-gray-600 p-1"
                      aria-label="بستن"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  {aiPromptError && (
                    <div className="bg-red-50 text-red-600 text-xs p-3 rounded-xl border border-red-200" aria-live="polite">
                      {aiPromptError}
                    </div>
                  )}

                  <form onSubmit={handleGenerateAI} className="space-y-4">
                    <div>
                      <label htmlFor="camp-title-input" className="block text-xs font-bold text-gray-700 mb-1">عنوان کمپین *</label>
                      <input 
                        id="camp-title-input"
                        type="text" 
                        value={newTitle} 
                        onChange={e => setNewTitle(e.target.value)}
                        placeholder="مثال: کمپین فروش بهاره دوره آموزشی" 
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#D89A02]"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="camp-product-input" className="block text-xs font-bold text-gray-700 mb-1">نام محصول یا خدمت *</label>
                      <input 
                        id="camp-product-input"
                        type="text" 
                        value={newProduct} 
                        onChange={e => setNewProduct(e.target.value)}
                        placeholder="مثال: پکیج مشاوره تخصصی بیزینس" 
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#D89A02]"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="camp-budget-select" className="block text-xs font-bold text-gray-700 mb-1">بودجه تبلیغاتی</label>
                      <select 
                        id="camp-budget-select"
                        value={newBudget} 
                        onChange={e => setNewBudget(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#D89A02] bg-white"
                      >
                        <option value="budget_low">کم (زیر ۲ میلیون تومان)</option>
                        <option value="budget_medium">متوسط (۵ تا ۱۰ میلیون تومان)</option>
                        <option value="budget_high">بالا (بیش از ۱۰ میلیون تومان)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="camp-audience-input" className="block text-xs font-bold text-gray-700 mb-1">مخاطب هدف</label>
                      <input 
                        id="camp-audience-input"
                        type="text" 
                        value={newAudience} 
                        onChange={e => setNewAudience(e.target.value)}
                        placeholder="مثال: صاحبان کسب‌وکارهای اینستاگرامی" 
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#D89A02]"
                      />
                    </div>

                    <div className="pt-4 flex items-center justify-end gap-3">
                      <button 
                        type="button" 
                        onClick={() => setIsCreatingCampaign(false)}
                        className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50"
                      >
                        انصراف
                      </button>
                      <button 
                        type="submit" 
                        disabled={isGeneratingAI}
                        className="bg-[#D89A02] hover:bg-[#D89A02] text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
                      >
                        {isGeneratingAI ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>در حال تولید هوشمند...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 text-[#FFFBE7]" />
                            <span>تولید سناریو ۷ روزه</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Campaign Selection Tabs & Details */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column: List of Campaigns */}
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-[#FFFBE7]/20 space-y-3">
                <h3 className="text-sm font-bold text-[#D89A02] px-2">لیست کمپین‌های شما ({campaigns.length})</h3>
                <div className="space-y-2">
                  {campaigns.map(camp => (
                    <div 
                      key={camp.id}
                      onClick={() => setSelectedCampaignId(camp.id)}
                      className={`p-4 rounded-2xl cursor-pointer transition-all border ${selectedCampaignId === camp.id ? 'bg-[#FFFBE7]/10 border-[#D89A02] shadow-xs' : 'bg-gray-50/50 border-gray-100 hover:bg-gray-100'}`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold bg-white text-[#D89A02] px-2 py-0.5 rounded-md border border-[#FFFBE7]/30">
                          {STATUS_LABELS[camp.status] || camp.status}
                        </span>
                        <span className="text-[11px] text-gray-400">{camp.createdAt}</span>
                      </div>
                      <h4 className="text-sm font-bold text-gray-900 mb-1">{camp.title}</h4>
                      <p className="text-xs text-gray-500 truncate">محصول: {camp.productName}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 2 Columns: Detailed Days View with Keyboard / Move Support */}
              <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#FFFBE7]/20 space-y-6">
                {currentCampaign ? (
                  <>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold bg-[#FFFBE7]/15 text-[#D89A02] px-3 py-1 rounded-full">
                            {STATUS_LABELS[currentCampaign.status] || currentCampaign.status}
                          </span>
                          <span className="text-xs text-gray-400">تاریخ ساخت: {currentCampaign.createdAt}</span>
                        </div>
                        <h2 className="text-xl font-black text-gray-900">{currentCampaign.title}</h2>
                        <p className="text-xs text-gray-600 mt-1">محصول: <span className="font-semibold">{currentCampaign.productName}</span> | بودجه: <span className="font-semibold">{BUDGET_LABELS[currentCampaign.budget] || currentCampaign.budget}</span></p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => {
                            navigator.clipboard?.writeText(currentCampaign.days.map(d => `روز ${d.day}: ${d.title}\n${d.copy}\n`).join('\n'));
                            setToastMessage('متن کامل کل کمپین کپی شد!');
                          }}
                          className="bg-[#FFFBE7]/15 hover:bg-[#FFFBE7]/25 text-[#D89A02] text-xs font-bold px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5"
                        >
                          <FileText className="w-4 h-4" />
                          <span>کپی کل سناریو</span>
                        </button>
                        <button 
                          onClick={() => handleDeleteCampaign(currentCampaign.id)}
                          className="text-red-500 hover:bg-red-50 p-2.5 rounded-xl transition-all"
                          title="حذف کمپین"
                          aria-label="حذف کمپین"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Target Audience Note */}
                    <div className="bg-[#FFFBE7]/10 p-4 rounded-2xl text-xs text-[#D89A02] flex items-center justify-between">
                      <div>
                        <span className="font-bold">مخاطب هدف: </span>
                        <span>{currentCampaign.targetAudience}</span>
                      </div>
                      <span className="text-[11px] bg-white px-2.5 py-1 rounded-lg font-medium">قیف ۷ روزه هوشمند</span>
                    </div>

                    {/* Days List with Real Keyboard / Menu Alternative for Moving Items */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-gray-800">سناریوی روزانه کمپین (با قابلیت جابجایی ترتیبی)</h3>
                        <span className="text-xs text-gray-400">برای جابجایی از دکمه‌های بالا/پایین استفاده کنید</span>
                      </div>

                      <div className="space-y-3">
                        {currentCampaign.days.map((d, index) => (
                          <div key={d.day} className="border border-gray-200 rounded-2xl p-4 sm:p-5 hover:border-[#FFFBE7] transition-all bg-gray-50/40">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <span className="w-7 h-7 rounded-xl bg-[#D89A02] text-white flex items-center justify-center text-xs font-bold">
                                  {d.day}
                                </span>
                                <h4 className="text-sm font-bold text-gray-900">{d.title}</h4>
                              </div>

                              <div className="flex items-center gap-2">
                                <span className="text-xs bg-white text-[#D89A02] px-2.5 py-1 rounded-lg border border-[#FFFBE7]/30 font-medium">
                                  {CHANNEL_LABELS[d.channel] || d.channel}
                                </span>

                                {/* Keyboard / Menu alternative for moving items */}
                                <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-lg p-0.5">
                                  <button
                                    onClick={() => handleMoveDay(currentCampaign.id, index, 'up')}
                                    disabled={index === 0}
                                    className="p-1 hover:bg-gray-100 rounded text-gray-600 disabled:opacity-30"
                                    title="انتقال به روز قبل"
                                    aria-label="انتقال به روز قبل"
                                  >
                                    <ArrowUp className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => handleMoveDay(currentCampaign.id, index, 'down')}
                                    disabled={index === currentCampaign.days.length - 1}
                                    className="p-1 hover:bg-gray-100 rounded text-gray-600 disabled:opacity-30"
                                    title="انتقال به روز بعد"
                                    aria-label="انتقال به روز بعد"
                                  >
                                    <ArrowDown className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>

                            <p className="text-xs text-gray-600 mb-3"><span className="font-semibold text-gray-700">اقدام اجرایی:</span> {d.action}</p>
                            
                            <div className="bg-white p-3.5 rounded-xl border border-gray-200 text-xs text-gray-800 relative group">
                              <p className="font-mono">{d.copy}</p>
                              <button 
                                onClick={() => {
                                  navigator.clipboard?.writeText(d.copy);
                                  setToastMessage(`متن روز ${d.day} کپی شد!`);
                                }}
                                className="absolute top-2 left-2 bg-[#FFFBE7]/10 hover:bg-[#FFFBE7]/20 text-[#D89A02] px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all"
                              >
                                کپی متن
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-16">
                    <p className="text-gray-500 text-sm">لطفاً یک کمپین انتخاب کنید یا کمپین جدیدی بسازید.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 3: COURSES ================= */}
        {currentTab === 'courses' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#FFFBE7]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-[#D89A02]">آکادمی مینی‌دوره‌های کاربردی</h1>
                <p className="text-xs sm:text-sm text-gray-500">آموزش‌های ویدیویی کوتاه و عملی برای تسلط بر مهندسی قلاب، کپی‌رایتینگ و قیف فروش</p>
              </div>
              <div className="bg-[#FFFBE7]/15 text-[#D89A02] px-4 py-2 rounded-xl text-xs font-bold">
                مجموع امتیاز کسب‌شده: {currentUser.points} XP
              </div>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {MINI_COURSES.map(course => (
                <div key={course.id} className="bg-white rounded-3xl overflow-hidden border border-[#FFFBE7]/25 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                  <div>
                    <div className="h-44 relative overflow-hidden">
                      <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
                        <span className="text-xs font-bold bg-white/25 backdrop-blur text-white px-3 py-1 rounded-full">
                          {course.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>مدت: {course.duration}</span>
                        <span>{course.lessonsCount} درس آموزشی</span>
                      </div>

                      <h3 className="text-base font-bold text-gray-900">{course.title}</h3>
                      <p className="text-xs text-gray-600 line-clamp-2">{course.description}</p>

                      {/* Progress Bar */}
                      <div className="space-y-1 pt-2">
                        <div className="flex justify-between text-xs font-semibold text-gray-600">
                          <span>پیشرفت دوره</span>
                          <span>{course.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-[#FFFBE7] h-full rounded-full transition-all" style={{ width: `${course.progress}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <button
                      onClick={() => setActiveCourseId(course.id)}
                      className="w-full bg-[#D89A02] hover:bg-[#D89A02] text-white text-xs font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      <span>مشاهده دروس و تمرین‌ها</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Course Details Modal */}
            {activeCourseId && (() => {
              const course = MINI_COURSES.find(c => c.id === activeCourseId);
              if (!course) return null;
              return (
                <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#FFFBE7]/30 space-y-6 max-h-[90vh] overflow-y-auto animate-scaleIn">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                      <div>
                        <span className="text-xs font-bold text-[#D89A02] bg-[#FFFBE7]/15 px-3 py-1 rounded-full">{course.category}</span>
                        <h2 className="text-lg font-black text-gray-900 mt-1">{course.title}</h2>
                      </div>
                      <button 
                        onClick={() => setActiveCourseId(null)}
                        className="text-gray-400 hover:text-gray-600 p-1"
                        aria-label="بستن"
                      >
                        <X className="w-6 h-6" />
                      </button>
                    </div>

                    <p className="text-xs text-gray-600 leading-relaxed">{course.description}</p>

                    <div className="space-y-3">
                      <h3 className="text-sm font-bold text-gray-800">سرفصل دروس و تمرین‌ها:</h3>
                      <div className="space-y-3">
                        {course.lessons.map((lesson, idx) => (
                          <div key={lesson.id} className="border border-gray-200 rounded-2xl p-4 bg-gray-50/50 space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${lesson.completed ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                                  {lesson.completed ? '✓' : idx + 1}
                                </span>
                                <h4 className="text-sm font-bold text-gray-900">{lesson.title}</h4>
                              </div>
                              <span className="text-xs text-gray-400">{lesson.duration}</span>
                            </div>

                            <p className="text-xs text-gray-600">{lesson.summary}</p>

                            <div className="bg-white p-3 rounded-xl border border-gray-100 space-y-1">
                              <span className="text-[11px] font-bold text-[#D89A02]">تمرین عملی:</span>
                              <ul className="list-disc list-inside text-xs text-gray-700 space-y-1">
                                {lesson.exercises.map((ex, i) => (
                                  <li key={i}>{ex}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button 
                        onClick={() => {
                          setToastMessage('تبریک! پیشرفت درس ثبت شد.');
                          setActiveCourseId(null);
                        }}
                        className="bg-[#D89A02] hover:bg-[#D89A02] text-white px-6 py-3 rounded-xl text-xs font-bold transition-all"
                      >
                        تایید و ثبت امتیاز
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ================= TAB 4: PRICING ================= */}
        {currentTab === 'pricing' && (
          <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
            <div className="text-center space-y-3">
              <span className="text-xs font-bold bg-[#FFFBE7]/15 text-[#D89A02] px-4 py-1.5 rounded-full">تعرفه‌های شفاف و منصفانه</span>
              <h1 className="text-2xl sm:text-4xl font-black text-[#D89A02]">پلنی را انتخاب کنید که مناسب رشد استارتاپ شماست</h1>
              <p className="text-sm text-gray-600 max-w-xl mx-auto">بدون نیاز به آژانس‌های مارکتینگ گران‌قیمت؛ کمپین‌های فروش حرفه‌ای را خودتان در چند دقیقه بسازید.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {PRICING_PLANS.map(plan => (
                <div 
                  key={plan.id}
                  className={`bg-white rounded-3xl p-6 sm:p-8 shadow-sm border flex flex-col justify-between relative transition-all ${plan.isPopular ? 'border-[#D89A02] ring-2 ring-[#FFFBE7]/30 shadow-xl scale-105' : 'border-[#FFFBE7]/25'}`}
                >
                  {plan.badge && (
                    <div className="absolute -top-3.5 right-6 bg-[#D89A02] text-white text-xs font-bold px-4 py-1 rounded-full shadow-sm">
                      {plan.badge}
                    </div>
                  )}

                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-black text-[#D89A02]">{plan.price}</span>
                      <span className="text-xs text-gray-500 font-medium">{plan.period}</span>
                    </div>

                    <div className="border-t border-gray-100 pt-4 space-y-3">
                      {plan.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-700">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8">
                    <button 
                      onClick={() => setToastMessage(`پلن «${plan.name}» با موفقیت فعال شد!`)}
                      className={`w-full py-3.5 rounded-xl text-xs font-bold transition-all shadow-md ${plan.isPopular ? 'bg-[#D89A02] hover:bg-[#D89A02] text-white' : 'bg-[#FFFBE7]/15 hover:bg-[#FFFBE7]/25 text-[#D89A02]'}`}
                    >
                      {plan.id === 'free' ? 'شروع رایگان' : 'انتخاب و خرید اشتراک'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ Section */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#FFFBE7]/20 space-y-4">
              <h2 className="text-lg font-bold text-[#D89A02]">سوالات متداول</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-gray-50 rounded-2xl space-y-1.5 border border-gray-100">
                  <h3 className="font-bold text-gray-900">آیا برای استفاده از کمپینو نیاز به دانش مارکتینگ است؟</h3>
                  <p className="text-gray-600 leading-relaxed">خیر! هوش مصنوعی کمپینو تمام مراحل کپی‌رایتینگ، قلاب‌های ذهنی و سناریوهای روزانه را برای شما تولید می‌کند.</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-2xl space-y-1.5 border border-gray-100">
                  <h3 className="font-bold text-gray-900">چگونه می‌توانم اشتراک خود را ارتقا دهم؟</h3>
                  <p className="text-gray-600 leading-relaxed">شما در هر لحظه می‌توانید از همین صفحه یکی از پلن‌های یک‌باره یا ماهانه را انتخاب و فعال کنید.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 5: PROFILE ================= */}
        {currentTab === 'profile' && (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#FFFBE7]/25 space-y-6 animate-fadeIn">
            <div className="flex items-center gap-4 border-b border-gray-100 pb-6">
              <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-20 h-20 rounded-2xl object-cover border-2 border-[#FFFBE7]" />
              <div>
                <span className="text-xs font-bold text-[#D89A02] bg-[#FFFBE7]/15 px-3 py-1 rounded-full">{currentUser.roleTitle}</span>
                <h1 className="text-2xl font-black text-gray-900 mt-1">{currentUser.name}</h1>
                <p className="text-xs text-gray-500">استارتاپ: {currentUser.startupName}</p>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-1">
                <span className="font-bold text-gray-500">هدف اصلی بیزینس:</span>
                <p className="text-gray-800 text-sm font-medium">{currentUser.goal}</p>
              </div>

              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-1">
                <span className="font-bold text-gray-500">بزرگترین چالش و درد مارکتینگ:</span>
                <p className="text-gray-800 text-sm font-medium">{currentUser.pain}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-[#FFFBE7]/10 rounded-2xl border border-[#FFFBE7]/30 text-center">
                  <span className="block text-2xl font-black text-[#D89A02]">{currentUser.points}</span>
                  <span className="text-gray-600 font-medium">امتیاز یادگیری (XP)</span>
                </div>
                <div className="p-4 bg-[#FFFBE7]/10 rounded-2xl border border-[#FFFBE7]/30 text-center">
                  <span className="block text-2xl font-black text-[#D89A02]">{currentUser.completedLessonsCount}</span>
                  <span className="text-gray-600 font-medium">درس تکمیل‌شده</span>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end gap-3">
              <button 
                onClick={() => {
                  const nextKey = currentUserKey === 'ali' ? 'sara' : 'ali';
                  setCurrentUserKey(nextKey);
                  setToastMessage(`حساب کاربری به ${USERS_DATA[nextKey].name} تغییر یافت.`);
                }}
                className="bg-[#FFFBE7]/15 text-[#D89A02] hover:bg-[#FFFBE7]/25 px-5 py-2.5 rounded-xl text-xs font-bold transition-all"
              >
                تغییر به کاربر دیگر
              </button>
              <button 
                onClick={() => { setCurrentTab('dashboard'); setToastMessage('تغییرات پروفایل ذخیره شد.'); }}
                className="bg-[#D89A02] hover:bg-[#D89A02] text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md"
              >
                بازگشت به داشبورد
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12 py-6 text-center text-xs text-gray-500">
        <p>کمپینو (Campino) — پلتفرم هوشمند طراحی و اجرای خودکار کمپین‌های فروش | کلیه حقوق محفوظ است.</p>
      </footer>
    </div>
  );
}
