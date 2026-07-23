import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUp, 
  Heart, 
  Check, 
  Copy, 
  Share2, 
  X, 
  ShieldCheck, 
  Lock, 
  Scale, 
  Info,
  ExternalLink,
  Facebook,
  Twitter,
  Linkedin
} from 'lucide-react';
import { useApp } from '../context/AppContext';

/* -------------------------------------------------------------
   1. CURSOR INTERACTION COMPONENT (Hardware accelerated)
   ------------------------------------------------------------- */
export function CursorInteraction() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Check if device is mobile or touch-enabled
    const checkDevice = () => {
      const mobile = window.matchMedia('(max-width: 1024px)').matches || 
                     ('ontouchstart' in window) || 
                     (navigator.maxTouchPoints > 0);
      setIsMobile(mobile);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);

    if (isMobile) return () => window.removeEventListener('resize', checkDevice);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      // Elevate effect on clickable interactive elements
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('button') || 
                            target.closest('a') || 
                            target.closest('[role="button"]') ||
                            target.closest('input') ||
                            target.closest('select');
      setIsHovering(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Primary ring cursor */}
      <div 
        className={`pointer-events-none fixed z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-500/40 bg-transparent transition-all duration-300 ease-out ${
          isHovering ? 'h-10 w-10 bg-emerald-500/10 scale-125 border-emerald-500' : 'h-6 w-6'
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
      {/* Central focus dot */}
      <div 
        className="pointer-events-none fixed z-[9999] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-600 transition-transform duration-100 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
    </>
  );
}


/* -------------------------------------------------------------
   2. MODERN LOADING SCREEN (Entrance animation)
   ------------------------------------------------------------- */
export function ModernLoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const { t } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1600); // Wait for animations to resolve nicely
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          key="loading-screen-motion"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-slate-900 text-white"
        >
          <div className="text-center space-y-6 px-4">
            {/* Pulsing visual seal */}
            <div className="relative flex justify-center">
              <motion.div 
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                className="h-20 w-20 rounded-3xl bg-emerald-600 shadow-xl shadow-emerald-500/20 flex items-center justify-center"
              >
                <Heart className="h-10 w-10 text-white fill-white/10" />
              </motion.div>
              {/* Ripple circles */}
              <div className="absolute inset-0 h-20 w-20 rounded-3xl border border-emerald-500/30 animate-ping opacity-75" />
            </div>

            <div className="space-y-2">
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-xl sm:text-2xl font-black tracking-wider uppercase"
              >
                WAZIRISTAN
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ delay: 0.5 }}
                className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-emerald-400"
              >
                Welfare Foundation
              </motion.p>
            </div>

            {/* Micro loading bar */}
            <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden mx-auto">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
                className="h-full bg-emerald-500"
              />
            </div>

            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 0.6 }}
              className="block text-[9px] uppercase font-bold tracking-widest text-slate-400"
            >
              Loading Secure Humanitarian Dispatches
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


/* -------------------------------------------------------------
   3. STICKY DONATE BUTTON & BACK TO TOP BUTTON
   ------------------------------------------------------------- */
interface StickyControlProps {
  onNavigate: (page: string) => void;
}

export function StickyControls({ onNavigate }: StickyControlProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { t, language } = useApp();

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      
      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }
      
      setShowScrollTop(currentScroll > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end" id="sticky-utilities">
      <AnimatePresence>
        {/* Sticky Donate Button */}
        <motion.button
          key="sticky-donate-btn"
          initial={{ opacity: 0, scale: 0.8, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          onClick={() => onNavigate('donate')}
          className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-red-600 text-white px-5 py-3 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 font-extrabold text-xs uppercase tracking-wider border border-white/10"
          title={t('nav.donate')}
          id="sticky-donate-action"
        >
          <Heart className="h-4 w-4 fill-white/20 animate-pulse text-white" />
          <span>{t('btn.stickyDonate')}</span>
        </motion.button>

        {/* Back To Top Action */}
        {showScrollTop && (
          <motion.button
            key="sticky-scroll-top-btn"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="relative flex items-center justify-center h-11 w-11 rounded-2xl bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 shadow-md hover:bg-slate-50 dark:hover:bg-slate-700/80 hover:scale-105 transition-all"
            aria-label={t('btn.backToTop')}
            id="back-to-top-action"
          >
            {/* Circular progress overlay */}
            <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-100 dark:text-slate-700"
                strokeWidth="2.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-emerald-500 transition-all duration-100"
                strokeDasharray={`${scrollProgress}, 100`}
                strokeWidth="2.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <ArrowUp className="h-4.5 w-4.5 stroke-[2.5]" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}


/* -------------------------------------------------------------
   4. COMPLIANT LEGAL DIALOGS (Privacy & Terms)
   ------------------------------------------------------------- */
interface LegalModalProps {
  key?: string;
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  const { language } = useApp();
  
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-[10001] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        id="legal-modal-content"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${
              type === 'privacy' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40' : 'bg-blue-50 text-blue-600 dark:bg-blue-950/40'
            }`}>
              {type === 'privacy' ? <Lock className="h-5 w-5" /> : <Scale className="h-5 w-5" />}
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white uppercase tracking-wider">
                {type === 'privacy' ? 'Privacy Policy & Data Disclosures' : 'Terms of Service & Donor Charter'}
              </h3>
              <p className="text-[10px] text-slate-400 font-bold tracking-wider">
                Waziristan Welfare Foundation — Registered NGO (PDMA KP)
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="h-8 w-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto text-sm text-slate-600 dark:text-slate-300 space-y-6 leading-relaxed">
          {type === 'privacy' ? (
            <>
              <section className="space-y-2.5">
                <span className="text-[10px] font-black tracking-widest text-emerald-500 uppercase">Section 1.0 — Public Transparency</span>
                <p>
                  The Waziristan Welfare Foundation (WWF) is fully committed to the highest standards of financial accountability, field transparency, and donor confidentiality. This disclosure policy outlines our protocols for managing emergency helpline dispatches, university sponsorship registries, and donor transactions in North and South Waziristan.
                </p>
              </section>

              <section className="space-y-2.5">
                <span className="text-[10px] font-black tracking-widest text-emerald-500 uppercase">Section 2.0 — Information and Medical Privacy</span>
                <p>
                  WWF operates emergency 4x4 mountain ambulance transport routes in Sararogha, Shawal Valley, and Makeen. Patient identity data and transit records are used exclusively for coordination with Regional Health Facilities and District Headquarter (DHQ) Hospitals. We strictly adhere to medical confidentiality protocols; patient names are anonymized in our public activity logs unless express consent is granted by family elders.
                </p>
              </section>

              <section className="space-y-2.5">
                <span className="text-[10px] font-black tracking-widest text-emerald-500 uppercase">Section 3.0 — Financial Audit Trails</span>
                <p>
                  To secure donations and comply with the Provincial Disaster Management Authority (PDMA KP) guidelines, all incoming banking wire transactions, local mobile payments, and international donor grants are documented with an internal cryptographic receipt. We do not sell, trade, or lease donor records to third-party institutions.
                </p>
              </section>

              <section className="space-y-2.5">
                <span className="text-[10px] font-black tracking-widest text-emerald-500 uppercase">Section 4.0 — Consent & Opt-Out</span>
                <p>
                  By utilizing our emergency helplines, academic scholarship portals, or agrarian olive distribution logs, you acknowledge these compliance measures. For inquiries regarding data protection or to request the deletion of a public story/gallery item, contact our focal team at <strong className="text-slate-900 dark:text-white">info@waziristanwelfare.org</strong>.
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2.5">
                <span className="text-[10px] font-black tracking-widest text-blue-500 uppercase">Section 1.0 — Terms & Conditions of Operation</span>
                <p>
                  By accessing this platform, you agree to comply with the operational conditions laid out by the Waziristan Welfare Foundation (WWF). WWF manages resources to supply fully equipped, free-of-cost ambulance rescues to patients in critical border regions of Khyber Pakhtunkhwa.
                </p>
              </section>

              <section className="space-y-2.5">
                <span className="text-[10px] font-black tracking-widest text-blue-500 uppercase">Section 2.0 — Use of Emergency Services</span>
                <p>
                  Our mountain rescue vehicles are dedicated purely to humanitarian crisis relief, trauma transits, maternity transfers, and severe patient referrals. Abuse of the helpline for commercial use, non-emergency personal transport, or false dispatches is subject to legal reports under regional civil authorities.
                </p>
              </section>

              <section className="space-y-2.5">
                <span className="text-[10px] font-black tracking-widest text-blue-500 uppercase">Section 3.0 — Scholar & Agronomy Terms</span>
                <p>
                  Recipients of the BS Software Engineering scholarships must maintain educational benchmarks of transparency. Seedlings and olive tree saplings supplied to regional farmers in South and North Waziristan must be planted inside designated agricultural regions to guarantee high-yield community sustainability.
                </p>
              </section>

              <section className="space-y-2.5">
                <span className="text-[10px] font-black tracking-widest text-blue-500 uppercase">Section 4.0 — Relief Accountability & Audits</span>
                <p>
                  The foundation maintains a transparent zero-fee operation for field activities; 100% of labeled donor funds go directly to fuel, driver compensation, medical equipment, olive transport, or university tuition fees. Complete receipts are shared with corresponding donors.
                </p>
              </section>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/30 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-700 text-white px-5 py-2.5 text-xs font-bold transition-all"
          >
            Acknowledge Disclosures
          </button>
        </div>
      </motion.div>
    </div>
  );
}


/* -------------------------------------------------------------
   5. COOKIE CONSENT BANNER (Fully Accessible)
   ------------------------------------------------------------- */
interface CookieConsentProps {
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export function CookieConsent({ onOpenLegal }: CookieConsentProps) {
  const [showConsent, setShowConsent] = useState(false);
  const { t } = useApp();

  useEffect(() => {
    const isAccepted = localStorage.getItem('wwf_cookie_accepted');
    if (!isAccepted) {
      // Small trigger delay for elegant display
      const timer = setTimeout(() => setShowConsent(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('wwf_cookie_accepted', 'true');
    setShowConsent(false);
  };

  return (
    <AnimatePresence>
      {showConsent && (
        <motion.div 
          key="cookie-consent-banner-key"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
          className="fixed bottom-0 left-0 right-0 z-[49] p-4 sm:p-6"
          id="cookie-consent-banner"
        >
          <div className="mx-auto max-w-4xl bg-slate-900 dark:bg-slate-950 text-white border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-5 backdrop-blur-md">
            <div className="flex items-start gap-3.5">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/20">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <span className="block text-[10px] font-black uppercase tracking-widest text-emerald-400">Compliance & Trust Framework</span>
                <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                  {t('cookie.consent')} You can audit our operational parameters or read our{' '}
                  <button 
                    onClick={() => onOpenLegal('privacy')} 
                    className="text-emerald-400 hover:underline font-bold focus:outline-none"
                  >
                    Privacy Policy
                  </button>{' '}
                  and{' '}
                  <button 
                    onClick={() => onOpenLegal('terms')} 
                    className="text-emerald-400 hover:underline font-bold focus:outline-none"
                  >
                    Terms of Service
                  </button>.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0 w-full md:w-auto justify-end">
              <button 
                onClick={() => onOpenLegal('privacy')}
                className="text-[11px] font-bold uppercase tracking-wider text-slate-400 hover:text-white px-3 py-2.5"
              >
                Audits
              </button>
              <button
                onClick={handleAccept}
                className="w-full md:w-auto rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 text-xs font-bold shadow-md shadow-emerald-500/10 transition-all duration-150"
              >
                {t('cookie.accept')}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


/* -------------------------------------------------------------
   6. BREADCRUMBS (Responsive navigation trail)
   ------------------------------------------------------------- */
interface BreadcrumbsProps {
  currentPage: string;
  currentParams?: any;
  onNavigate?: (page: string, params?: any) => void;
}

export function Breadcrumbs({ currentPage, currentParams, onNavigate }: BreadcrumbsProps) {
  const { t } = useApp();

  if (currentPage === 'home') return null;

  const getPageTitle = (page: string) => {
    switch (page) {
      case 'about': return t('nav.about');
      case 'services': return t('nav.services');
      case 'donate': return t('nav.donate');
      case 'campaigns': return t('nav.campaigns');
      case 'impact': return t('nav.impact');
      case 'community': return t('nav.community');
      case 'gallery': return t('nav.gallery');
      case 'contact': return t('nav.contact');
      case 'projects-walnut-plantation': return useApp().language === 'ur' ? '10,000 اخروٹ شجرکاری' : '10,000 Walnut Trees Initiative';
      case 'ambulance-services': return 'Ambulance Services Network';
      case 'sararogha-ambulance': return 'Sararogha Command Base';
      case 'shawal-ambulance': return 'Shawal Valley Rescue Route';
      case 'makeen-ambulance': return 'Makeen Transit Dispatch';
      default: return page.charAt(0).toUpperCase() + page.slice(1);
    }
  };

  return (
    <nav className="inline-flex items-center justify-center gap-1.5 text-[11px] sm:text-xs font-medium text-slate-400 dark:text-slate-500 mb-0.5" id="breadcrumbs-navigation" aria-label="Breadcrumb">
      <button 
        onClick={() => onNavigate && onNavigate('home')} 
        className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
      >
        {t('nav.home')}
      </button>
      
      <span className="text-slate-300 dark:text-slate-700">/</span>

      {currentParams?.ambulanceId ? (
        <>
          <button 
            onClick={() => onNavigate && onNavigate('ambulance-services')} 
            className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            Ambulance Fleet
          </button>
          <span className="text-slate-300 dark:text-slate-700">/</span>
          <span className="text-slate-700 dark:text-slate-300 font-semibold truncate max-w-[200px]">
            {currentParams.ambulanceId.toUpperCase()} Unit
          </span>
        </>
      ) : currentParams?.section && currentParams.section !== 'all' ? (
        <>
          <button 
            onClick={() => onNavigate && onNavigate('services', { section: 'all' })} 
            className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            {t('nav.services')}
          </button>
          <span className="text-slate-300 dark:text-slate-700">/</span>
          <span className="text-slate-700 dark:text-slate-300 font-semibold capitalize">
            {currentParams.section} Support
          </span>
        </>
      ) : (
        <span className="text-slate-700 dark:text-slate-300 font-semibold">
          {getPageTitle(currentPage)}
        </span>
      )}
    </nav>
  );
}


/* -------------------------------------------------------------
   7. SOCIAL SHARING DIALOG & TRIGGER BUTTON
   ------------------------------------------------------------- */
interface ShareButtonProps {
  title?: string;
  url?: string;
  className?: string;
}

export function ShareButton({ 
  title = "Waziristan Welfare Foundation — Delivering Free Ambulance and Agri Relief", 
  url = "https://waziristanwelfare.org", 
  className = "" 
}: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { t } = useApp();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const shareOptions = [
    {
      name: 'Facebook',
      icon: <Facebook className="h-5 w-5" />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      color: 'bg-[#1877F2]'
    },
    {
      name: 'Twitter / X',
      icon: <Twitter className="h-5 w-5" />,
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      color: 'bg-black'
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="h-5 w-5" />,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      color: 'bg-[#0A66C2]'
    }
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all ${className}`}
        id="social-share-trigger"
      >
        <Share2 className="h-4 w-4" />
        <span>{t('share.button')}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div key="share-modal-backdrop" className="fixed inset-0 z-[10002] flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
            <motion.div
              key="share-modal-container"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full border border-slate-200 dark:border-slate-800 p-6 shadow-2xl relative"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 h-8 w-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <Share2 className="h-5 w-5" />
                  <h4 className="font-extrabold uppercase tracking-wider text-sm">{t('share.title')}</h4>
                </div>
                
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Help amplify local news, rescue counts, and sustainable development. Sponsoring trust through digital sharing.
                </p>

                {/* Direct copy block */}
                <div className="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl">
                  <span className="flex-1 text-xs truncate font-medium text-slate-500 px-2 select-all">
                    {url}
                  </span>
                  <button
                    onClick={handleCopy}
                    className={`h-9 px-4 rounded-xl flex items-center justify-center gap-1.5 text-xs font-extrabold transition-all ${
                      copied 
                        ? 'bg-emerald-600 text-white' 
                        : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white hover:bg-slate-50'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>{t('btn.copied')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Share Networks */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {shareOptions.map((opt) => (
                    <a
                      key={`share-opt-${opt.name}`}
                      href={opt.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl border border-slate-100 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all text-slate-700 dark:text-slate-300 group"
                    >
                      <div className={`h-10 w-10 rounded-xl text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform ${opt.color}`}>
                        {opt.icon}
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider">{opt.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
