import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ur';
type Theme = 'light' | 'dark';

interface AppContextType {
  language: Language;
  theme: Theme;
  searchQuery: string;
  setLanguage: (lang: Language) => void;
  setTheme: (theme: Theme) => void;
  setSearchQuery: (query: string) => void;
  t: (key: string) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Urdu and English translations dictionary for common UI strings
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Our Services',
    'nav.campaigns': 'Campaigns & Events',
    'nav.impact': 'Impact & Reports',
    'nav.community': 'Community & Stories',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact Us',
    'nav.donate': 'Donate Now',
    
    // Emergency Header
    'emergency.title': 'Emergency',
    'emergency.label': '24/7 Free Ambulance Helpline:',
    'emergency.locations': 'Locations: Sararogha • Shawal • Makeen',
    'emergency.country': 'Waziristan, Pakistan',

    // Sticky / Back To Top / Consent
    'btn.backToTop': 'Back to Top',
    'btn.stickyDonate': 'Donate',
    'cookie.consent': 'We use cookies to ensure transparency and measure the performance of our humanitarian relief logs.',
    'cookie.accept': 'Accept & Support',
    'cookie.privacy': 'Privacy Policy',

    // Search
    'search.placeholder': 'Search services, ambulance dispatches, campaigns...',
    'search.noResults': 'No dispatches or programs match your keywords.',
    
    // Quick Footer / Meta
    'footer.tagline': 'Serving Humanity, Sponsoring Self-Sufficiency across Waziristan.',
    'footer.quickLinks': 'Quick Navigation',
    'footer.legal': 'Legal Accountability',
    'footer.privacyPolicy': 'Privacy Policy & Disclosures',
    'footer.termsOfService': 'Terms of Service & Audit logs',
    'footer.allRights': 'All Rights Reserved.',
    'footer.rightsDesc': 'Official Registered non-profit coalition (PDMA KP). Dr Shamser Erdogan & Malik Khan.',
    'footer.langActive': 'Active Language',

    // Share Options
    'share.title': 'Share WWF Relief Operations',
    'share.copied': 'Campaign dispatch link copied successfully!',
    'share.button': 'Share',

    // Other Buttons
    'btn.readMore': 'Read Full Dispatch',
    'btn.viewFleet': 'View Local Ambulance Fleet',
    'btn.knowMore': 'Learn More',
    'btn.close': 'Close',
    'btn.copied': 'Copied!'
  },
  ur: {
    // Navigation
    'nav.home': 'گھر',
    'nav.about': 'ہمارے بارے میں',
    'nav.services': 'ہماری خدمات',
    'nav.campaigns': 'مہمات اور سرگرمیاں',
    'nav.impact': 'اثرات اور رپورٹس',
    'nav.community': 'برادری اور کہانیاں',
    'nav.gallery': 'تصویری گیلری',
    'nav.contact': 'ہم سے رابطہ کریں',
    'nav.donate': 'ابھی عطیہ کریں',

    // Emergency Header
    'emergency.title': 'ہنگامی حالت',
    'emergency.label': 'مفت ایمبولینس ہیلپ لائن 24/7:',
    'emergency.locations': 'مقامات: سراروگہ • شوال • مکین',
    'emergency.country': 'وزیرستان، پاکستان',

    // Sticky / Back To Top / Consent
    'btn.backToTop': 'اوپر جائیں',
    'btn.stickyDonate': 'عطیہ',
    'cookie.consent': 'ہم اپنی امدادی سرگرمیوں کی شفافیت اور کارکردگی کو جانچنے کے لیے کوکیز کا استعمال کرتے ہیں۔',
    'cookie.accept': 'قبول کریں اور تعاون کریں',
    'cookie.privacy': 'رازداری کی پالیسی',

    // Search
    'search.placeholder': 'خدمات، ایمبولینس، مہمات یا خبریں تلاش کریں...',
    'search.noResults': 'آپ کے مطلوبہ الفاظ کے مطابق کوئی معلومات نہیں ملی۔',

    // Quick Footer / Meta
    'footer.tagline': 'انسانیت کی خدمت، وزیرستان بھر میں خود انحصاری کی مہم۔',
    'footer.quickLinks': 'فوری نیویگیشن',
    'footer.legal': 'قانونی جوابدہی',
    'footer.privacyPolicy': 'رازداری کی پالیسی اور انکشافات',
    'footer.termsOfService': 'شرائط و ضوابط اور آڈٹ لاگز',
    'footer.allRights': 'جملہ حقوق محفوظ ہیں۔',
    'footer.rightsDesc': 'آفیشل رجسٹرڈ نان پرافٹ الائنس (PDMA KP)۔ ڈاکٹر شمشیر اردگان اور ملک خان۔',
    'footer.langActive': 'فعال زبان',

    // Share Options
    'share.title': 'وزیرستان ویلفیئر فاؤنڈیشن کا پیغام شیئر کریں',
    'share.copied': 'امدادی مہم کا لنک کامیابی سے کاپی ہو گیا ہے!',
    'share.button': 'شیئر کریں',

    // Other Buttons
    'btn.readMore': 'مکمل تفصیلات پڑھیں',
    'btn.viewFleet': 'مقامی ایمبولینس بیڑا دیکھیں',
    'btn.knowMore': 'مزید جانیں',
    'btn.close': 'بند کریں',
    'btn.copied': 'کاپی ہو گیا!'
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('wwf_language');
    return (saved === 'ur' || saved === 'en') ? saved : 'en';
  });

  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem('wwf_theme');
    return (saved === 'dark' || saved === 'light') ? saved : 'light';
  });

  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    // Persist Language
    localStorage.setItem('wwf_language', language);
    // Handle RTL alignment for Urdu
    if (language === 'ur') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ur';
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = 'en';
    }
  }, [language]);

  useEffect(() => {
    // Persist Theme and toggle body class
    localStorage.setItem('wwf_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const setLanguage = (lang: Language) => setLanguageState(lang);
  const setTheme = (t: Theme) => setThemeState(t);

  const t = (key: string): string => {
    const value = translations[language][key];
    if (value) return value;
    // Fallback to English, then the key itself
    return translations['en'][key] || key;
  };

  return (
    <AppContext.Provider value={{ language, theme, searchQuery, setLanguage, setTheme, setSearchQuery, t }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
