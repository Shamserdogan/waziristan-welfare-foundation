import { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Heart, 
  ChevronDown, 
  Phone, 
  ShieldAlert, 
  BookOpen, 
  Tractor, 
  Activity,
  Globe,
  Sun,
  Moon,
  Search
} from 'lucide-react';
import { FOUNDATION_INFO } from '../data';
import { useApp } from '../context/AppContext';

interface NavbarProps {
  currentPage: string;
  currentParams?: any;
  onNavigate: (page: string, params?: any) => void;
}

export default function Navbar({ currentPage, currentParams, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const { language, setLanguage, theme, setTheme, searchQuery, setSearchQuery, t } = useApp();

  const navItems = [
    { id: 'home', label: t('nav.home') },
    { id: 'about', label: t('nav.about') },
    { id: 'services', label: t('nav.services'), hasDropdown: true },
    { id: 'campaigns', label: t('nav.campaigns') },
    { id: 'impact', label: t('nav.impact') },
    { id: 'community', label: t('nav.community') },
    { id: 'gallery', label: t('nav.gallery') },
    { id: 'contact', label: t('nav.contact') },
  ];

  const handleNavClick = (pageId: string, params?: any) => {
    onNavigate(pageId, params);
    setIsOpen(false);
    setServicesDropdown(false);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ur' : 'en');
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md transition-colors">
      {/* Top emergency announcement bar */}
      <div className="bg-emerald-700 dark:bg-emerald-850 py-2 text-white px-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-xs font-medium md:text-sm">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 animate-ping rounded-full bg-red-400"></span>
            <span className="font-semibold tracking-wide uppercase text-[10px] bg-red-600 px-1.5 py-0.5 rounded mr-1">
              {t('emergency.title')}
            </span>
            <span className="font-medium">{t('emergency.label')}</span>
            <a href={`tel:${FOUNDATION_INFO.phone}`} className="hover:underline font-bold text-emerald-100 flex items-center gap-1">
              <Phone className="h-3.5 w-3.5 inline" /> {FOUNDATION_INFO.phone}
            </a>
          </div>
          <div className="hidden items-center gap-4 md:flex text-emerald-100 font-semibold text-xs">
            <span>{t('emergency.locations')}</span>
            <span>|</span>
            <span>{t('emergency.country')}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex cursor-pointer items-center gap-2.5 group"
          id="navbar-logo"
        >
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm shadow-emerald-600/20 transition-all duration-300">
  <img
    src="/images/logo.jpg"
    alt="Waziristan Welfare Foundation Logo"
    className="h-full w-full object-contain"
  />
</div>
          <div>
            <h1 className="text-lg font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white md:text-xl">
              {language === 'ur' ? 'وزیرستان ویلفیئر' : 'WAZIRISTAN'}
            </h1>
            <p className="text-[10px] font-bold tracking-[0.15em] text-emerald-600 dark:text-emerald-400 uppercase">
              {language === 'ur' ? 'فاؤنڈیشن' : 'Welfare Foundation'}
            </p>
          </div>
        </div>

        {/* Global Search Bar (Responsive, visually integrated) */}
        <div className="hidden md:flex items-center relative max-w-xs w-full mx-4">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
            <Search className="h-4 w-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            className="w-full pl-9 pr-4 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all"
            id="global-search-input"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold px-1.5"
            >
              Clear
            </button>
          )}
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            if (item.hasDropdown) {
              return (
                <div 
                  key={`nav-desktop-${item.id}`} 
                  className="relative"
                  onMouseEnter={() => setServicesDropdown(true)}
                  onMouseLeave={() => setServicesDropdown(false)}
                >
                  <button 
                    onClick={() => handleNavClick('services', { section: 'all' })}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold transition-colors ${
                      currentPage === 'services' 
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400' 
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                    <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${servicesDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {servicesDropdown && (
                    <div className="absolute left-0 top-full w-72 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 shadow-xl ring-1 ring-slate-900/5 animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase px-3 py-1.5">
                        {language === 'ur' ? 'اہم شعبہ جات' : 'Focus Areas & Support'}
                      </div>
                      <button
                        onClick={() => handleNavClick('services', { section: 'healthcare' })}
                        className="flex w-full items-start gap-3 rounded-lg p-2.5 text-left transition-colors hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20 group"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 group-hover:bg-red-100">
                          <Activity className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {language === 'ur' ? 'طبی منصوبے' : 'Healthcare Projects'}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {language === 'ur' ? 'طبی امداد، مفت کیمپ اور ادویات' : 'Free medical aid, clinics & camps'}
                          </p>
                        </div>
                      </button>

                      <button
                        onClick={() => handleNavClick('ambulance-services')}
                        className="flex w-full items-start gap-3 rounded-lg p-2.5 text-left transition-colors hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20 group"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 group-hover:bg-amber-100">
                          <ShieldAlert className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {language === 'ur' ? 'ایمبولینس نیٹ ورک' : 'Ambulance Network'}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {language === 'ur' ? 'سراروگہ، شوال اور مکین بیڑے' : 'Sararogha, Shawal & Makeen fleets'}
                          </p>
                        </div>
                      </button>

                      <button
                        onClick={() => handleNavClick('services', { section: 'agriculture' })}
                        className="flex w-full items-start gap-3 rounded-lg p-2.5 text-left transition-colors hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20 group"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-100">
                          <Tractor className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {language === 'ur' ? 'زرعی ترقی اور زیتون' : 'Agriculture Support'}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {language === 'ur' ? 'زیتون کے باغات، آبپاشی اور مدد' : 'Olives, irrigation & farmer help'}
                          </p>
                        </div>
                      </button>

                      <button
                        onClick={() => handleNavClick('services', { section: 'education' })}
                        className="flex w-full items-start gap-3 rounded-lg p-2.5 text-left transition-colors hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20 group"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 group-hover:bg-blue-100">
                          <BookOpen className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {language === 'ur' ? 'تعلیمی وظائف' : 'Education Support'}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {language === 'ur' ? 'یونیورسٹی اسکالرشپس اور گرانٹس' : 'Scholarships & school renovations'}
                          </p>
                        </div>
                      </button>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={`nav-desktop-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`rounded-lg px-3 py-2 text-sm font-bold transition-colors ${
                  currentPage === item.id 
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Advanced Controls & CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-amber-400" />}
          </button>

          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold uppercase tracking-wider transition-all"
            title="Switch Language"
            aria-label="Switch Language"
          >
            <Globe className="h-4.5 w-4.5 text-emerald-600" />
            <span>{language === 'en' ? 'اردو' : 'EN'}</span>
          </button>

          <button
            onClick={() => handleNavClick('donate')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-600/10 hover:bg-emerald-700 hover:shadow-lg transition-all duration-200"
            id="desktop-donate-btn"
          >
            <Heart className="h-4 w-4 fill-white/20" />
            {t('nav.donate')}
          </button>
        </div>

        {/* Mobile Menu & Utility Buttons */}
        <div className="flex lg:hidden items-center gap-2">
          {/* Mobile Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon className="h-4.5 w-4.5" /> : <Sun className="h-4.5 w-4.5 text-amber-400" />}
          </button>

          {/* Mobile Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold uppercase transition-all"
            aria-label="Switch Language"
          >
            <Globe className="h-4.5 w-4.5 text-emerald-600" />
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            id="mobile-menu-toggle"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu panel */}
      {isOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-in slide-in-from-top-4 duration-200">
          <div className="space-y-1.5 px-4 py-4 max-h-[75vh] overflow-y-auto">
            {/* Mobile Search */}
            <div className="relative mb-4">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                <Search className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('search.placeholder')}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-500 transition-all"
              />
            </div>

            {navItems.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div key={`nav-mobile-${item.id}`} className="border-l-2 border-slate-200 dark:border-slate-800 ml-4 pl-3 py-1 space-y-1">
                    <p className="text-[10px] font-black tracking-wider text-slate-400 dark:text-slate-500 uppercase px-4 py-1">
                      {language === 'ur' ? 'خدمات کے شعبے' : 'Our Focus Sectors'}
                    </p>
                    <button
                      onClick={() => handleNavClick('services', { section: 'healthcare' })}
                      className="flex w-full items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850"
                    >
                      <Activity className="h-4 w-4 text-red-500" />
                      {language === 'ur' ? 'طبی منصوبے' : 'Healthcare Projects'}
                    </button>
                    <button
                      onClick={() => handleNavClick('ambulance-services')}
                      className="flex w-full items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850"
                    >
                      <ShieldAlert className="h-4 w-4 text-amber-500" />
                      {language === 'ur' ? 'ایمبولینس سروسز' : 'Ambulance Services Network'}
                    </button>
                    <button
                      onClick={() => handleNavClick('services', { section: 'agriculture' })}
                      className="flex w-full items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850"
                    >
                      <Tractor className="h-4 w-4 text-emerald-500" />
                      {language === 'ur' ? 'زرعی ترقی' : 'Agriculture Development'}
                    </button>
                    <button
                      onClick={() => handleNavClick('services', { section: 'education' })}
                      className="flex w-full items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850"
                    >
                      <BookOpen className="h-4 w-4 text-blue-500" />
                      {language === 'ur' ? 'تعلیمی امداد' : 'Education Support'}
                    </button>
                  </div>
                );
              }

              return (
                <button
                  key={`nav-mobile-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex w-full rounded-lg px-4 py-2.5 text-base font-bold ${
                    currentPage === item.id 
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400' 
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => handleNavClick('donate')}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-center text-base font-bold text-white shadow-md hover:bg-emerald-700"
                id="mobile-donate-btn"
              >
                <Heart className="h-5 w-5 fill-white/20" />
                {t('nav.donate')}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
