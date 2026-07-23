import { Heart, Phone, Mail, MapPin, ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import { FOUNDATION_INFO } from '../data';
import { useApp } from '../context/AppContext';

interface FooterProps {
  onNavigate: (page: string, params?: any) => void;
  onOpenLegal?: (type: 'privacy' | 'terms') => void;
}

export default function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const { language, theme, t } = useApp();

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 border-t border-slate-800 transition-colors" id="main-footer">
      {/* Upper call-to-action bar */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white py-10 px-4">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6 px-4">
          <div>
            <h3 className="text-xl md:text-2xl font-bold tracking-tight">
              {language === 'ur' ? 'وزیرستان کے لیے مثبت تبدیلی لانے کے لیے تیار ہیں؟' : 'Ready to make an impact for Waziristan?'}
            </h3>
            <p className="text-sm text-emerald-100 mt-1 max-w-xl">
              {language === 'ur' 
                ? 'آپ کے عطیات براہ راست ہنگامی 4x4 ایمبولینس سروس، زرعی ترقی اور غریب طلبہ کے تعلیمی وظائف پر خرچ ہوتے ہیں۔' 
                : 'Your financial donations directly support emergency 24/7 ambulance transfers, rural farmer training, and local student education grants.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <button
              onClick={() => onNavigate('donate')}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-emerald-800 hover:bg-emerald-50 transition-colors shadow-lg"
            >
              <Heart className="h-4.5 w-4.5 fill-emerald-800" />
              {t('nav.donate')}
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-xl bg-transparent border border-emerald-200/40 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              {language === 'ur' ? 'رضاکار بنیں' : 'Become a Volunteer'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: About WWF */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <Heart className="h-5 w-5 fill-white/10" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white tracking-wide uppercase">
                  {language === 'ur' ? 'وزیرستان ویلفیئر' : 'Waziristan Welfare'}
                </h4>
                <p className="text-[10px] font-bold tracking-[0.1em] text-emerald-500 uppercase">
                  {language === 'ur' ? 'فاؤنڈیشن' : 'Foundation'}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {language === 'ur'
                ? 'ایک وقف فلاحی پلیٹ فارم جو شمالی اور جنوبی وزیرستان کے لوگوں کی فلاح و بہبود، مفت ایمبولینس سروس، جدید زیتون کی زراعت اور وظائف کے لیے کام کرتا ہے۔'
                : 'A dedicated humanitarian platform providing life-saving healthcare solutions, modern agricultural development advice, and educational scholarship tools to empower the local population of Waziristan, Pakistan.'}
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-emerald-500 pb-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                {language === 'ur' ? 'مکمل شفافیت اور آڈٹ' : 'Transparency Guaranteed'}
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">{t('footer.quickLinks')}</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-emerald-400 transition-colors flex items-center gap-1 group text-left">
                  <ArrowRight className="h-3 w-3 text-emerald-600 transition-transform group-hover:translate-x-1" />
                  {t('nav.home')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-emerald-400 transition-colors flex items-center gap-1 group text-left">
                  <ArrowRight className="h-3 w-3 text-emerald-600 transition-transform group-hover:translate-x-1" />
                  {t('nav.about')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('campaigns')} className="hover:text-emerald-400 transition-colors flex items-center gap-1 group text-left font-semibold text-emerald-400">
                  <ArrowRight className="h-3 w-3 text-emerald-400 transition-transform group-hover:translate-x-1" />
                  {t('nav.campaigns')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('impact')} className="hover:text-emerald-400 transition-colors flex items-center gap-1 group text-left">
                  <ArrowRight className="h-3 w-3 text-emerald-600 transition-transform group-hover:translate-x-1" />
                  {t('nav.impact')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('community')} className="hover:text-emerald-400 transition-colors flex items-center gap-1 group text-left">
                  <ArrowRight className="h-3 w-3 text-emerald-600 transition-transform group-hover:translate-x-1" />
                  {t('nav.community')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('gallery')} className="hover:text-emerald-400 transition-colors flex items-center gap-1 group text-left">
                  <ArrowRight className="h-3 w-3 text-emerald-600 transition-transform group-hover:translate-x-1" />
                  {t('nav.gallery')}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Services Pages */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">
              {language === 'ur' ? 'شعبہ جات اور زونز' : 'Sectors & Networks'}
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => onNavigate('services', { section: 'healthcare' })} className="hover:text-emerald-400 transition-colors text-left block">
                  {language === 'ur' ? 'طبی خدمات' : 'Healthcare Services'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('ambulance-services')} className="hover:text-emerald-400 transition-colors text-left font-bold text-emerald-500 block">
                  {language === 'ur' ? 'ایمبولینس بیڑا (سرکاری)' : 'Ambulance Network (Main)'}
                </button>
              </li>
              <li className="pl-3 border-l border-emerald-800/60 space-y-2">
                <button onClick={() => onNavigate('sararogha-ambulance')} className="block hover:text-emerald-400 text-xs transition-colors text-left text-slate-400">
                  • {language === 'ur' ? 'سراروگہ کمانڈ' : 'Sararogha Service'}
                </button>
                <button onClick={() => onNavigate('shawal-ambulance')} className="block hover:text-emerald-400 text-xs transition-colors text-left text-slate-400">
                  • {language === 'ur' ? 'شوال ویلی روٹ' : 'Shawal Valley Rescue'}
                </button>
                <button onClick={() => onNavigate('makeen-ambulance')} className="block hover:text-emerald-400 text-xs transition-colors text-left text-slate-400">
                  • {language === 'ur' ? 'مکین ایمرجنسی' : 'Makeen Transit'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services', { section: 'agriculture' })} className="hover:text-emerald-400 transition-colors text-left block">
                  {language === 'ur' ? 'زراعت اور زیتون' : 'Agriculture Development'}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services', { section: 'education' })} className="hover:text-emerald-400 transition-colors text-left block">
                  {language === 'ur' ? 'تعلیم اور وظائف' : 'Education & Scholarship'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Office */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">
              {language === 'ur' ? 'دفتر اور رابطہ' : 'Contact Office'}
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-slate-400 text-xs leading-relaxed">{FOUNDATION_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                <a href={`tel:${FOUNDATION_INFO.phone}`} className="hover:text-white transition-colors">{FOUNDATION_INFO.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                <a href={`mailto:${FOUNDATION_INFO.email}`} className="hover:text-white transition-colors text-xs">{FOUNDATION_INFO.email}</a>
              </li>
            </ul>
            <div className="pt-2">
              <p className="text-xs font-bold text-white mb-2 uppercase tracking-wide">
                {language === 'ur' ? 'واٹس ایپ ہیلپ لائن' : 'Helpline WhatsApp'}
              </p>
              <a 
                href={`https://wa.me/${FOUNDATION_INFO.whatsapp.replace(/[^0-9]/g, '')}`} 
                target="_blank" 
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600/10 border border-emerald-500/20 px-3.5 py-2 text-xs font-bold text-emerald-400 hover:bg-emerald-600/25 transition-colors"
              >
                <span>💬 {language === 'ur' ? 'چیٹ کریں' : 'Chat on WhatsApp'}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom audit & compliant legal options */}
        <div className="mt-16 pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500">
          <div className="space-y-1 text-center md:text-left">
            <p>© {currentYear} {FOUNDATION_INFO.name}. {t('footer.allRights')}</p>
            <p className="text-slate-600 max-w-lg">
              {t('footer.rightsDesc')}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-xs font-bold uppercase tracking-wider text-slate-400 shrink-0">
            {onOpenLegal && (
              <>
                <button 
                  onClick={() => onOpenLegal('privacy')} 
                  className="hover:text-emerald-500 transition-colors flex items-center gap-1"
                >
                  <FileText className="h-3.5 w-3.5" />
                  {t('footer.privacyPolicy')}
                </button>
                <span className="text-slate-800">|</span>
                <button 
                  onClick={() => onOpenLegal('terms')} 
                  className="hover:text-emerald-500 transition-colors flex items-center gap-1"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {t('footer.termsOfService')}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
