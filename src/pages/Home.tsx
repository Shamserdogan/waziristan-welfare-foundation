import { useMemo } from 'react';
import { motion } from 'motion/react';
import AnimatedCounter from '../components/AnimatedCounter';
import { Heart, Activity, Tractor, BookOpen, ShieldAlert, ArrowRight, Calendar, MapPin, Sparkles, Phone, ShieldCheck, Award, CheckCircle2, Leaf, TrendingUp, Users, Mail } from 'lucide-react';
import { FOUNDATION_INFO, AMBULANCE_SERVICES, DAILY_UPDATES } from '../data';
import { useApp } from '../context/AppContext';

interface HomeProps {
  onNavigate: (page: string, params?: any) => void;
}

// Staggered layout variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const fadeUpVariants: any = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
  },
};

const fadeLeftVariants: any = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
  },
};

const fadeRightVariants: any = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
  },
};

const imageRevealVariants: any = {
  hidden: { filter: "blur(10px)", scale: 1.06, opacity: 0 },
  visible: {
    filter: "blur(0px)",
    scale: 1,
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function Home({ onNavigate }: HomeProps) {
  const { language } = useApp();
  
  const featuredProjectText = {
    en: {
      flag: "FLAGSHIP INITIATIVE",
      title: "10,000 Walnut Tree Plantation Initiative",
      desc: "Waziristan Welfare Foundation has launched a massive agricultural project on leased farm plots. We are nurturing 10,000 premium walnut seeds into healthy saplings, which will be distributed completely free of cost to impoverished families, local farmers, and rural schools.",
      statSeeds: "Seeds Sown",
      statFamilies: "Target Families",
      statArea: "Nursery Area",
      progressLabel: "Active Nursery Development Progress",
      progressDesc: "70% Sown & Growing",
      btnReadMore: "Explore Initiative",
      btnSponsor: "Sponsor Tree"
    },
    ur: {
      flag: "نمایاں فلیگ شپ منصوبہ",
      title: "10,000 اخروٹ کے درخت لگانے کی مہم",
      desc: "وزیرستان ویلفیئر فاؤنڈیشن نے کرائے کی زرعی اراضی پر ایک شاندار منصوبہ شروع کیا ہے۔ ہم نرسری میں 10,000 اخروٹ کے بیجوں کی پرورش کر رہے ہیں جن کے صحت مند پودے تیار کر کے غریب خاندانوں، مقامی کسانوں اور اسکولوں میں بالکل مفت تقسیم کیے جائیں گے۔",
      statSeeds: "بوئے گئے بیج",
      statFamilies: "مستفید خاندان",
      statArea: "نرسری کا رقبہ",
      progressLabel: "نرسری کی ترقیاتی پیش رفت",
      progressDesc: "70% بوائی اور نگہداشت",
      btnReadMore: "تفصیلات دیکھیں",
      btnSponsor: "درخت اسپانسر کریں"
    }
  }[language === 'ur' ? 'ur' : 'en'];

  const particles = useMemo(() => {
    return Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      size: Math.random() * 5 + 3,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 5,
      duration: Math.random() * 12 + 12,
      yTravel: Math.random() * -120 - 40,
      xTravel: Math.random() * 40 - 20,
    }));
  }, []);

  return (
    <div className="space-y-16 pb-20 overflow-hidden" id="home-page">
      {/* 1. Hero Section */}
      <section className="relative min-h-[60vh] sm:min-h-[65vh] lg:min-h-[70vh] flex items-start overflow-hidden bg-slate-950 text-white pt-2.5 pb-10 sm:pt-4 sm:pb-12 lg:pt-5 lg:pb-14" id="home-hero">
        
        {/* Animated Humanitarian Background & Gradients */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div
            initial={{ scale: 1.15, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.2, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
  src="/images/hero-pic.jpeg"
  alt="Waziristan Welfare Mission"
  className="h-full w-full object-cover object-center brightness-[0.22] contrast-[1.05]"
  referrerPolicy="no-referrer"
/>
          </motion.div>
          {/* Solid deep slate & emerald gradients for optimal text contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-transparent z-1" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/40 to-slate-950 z-1" />
          <div className="absolute top-1/4 right-1/4 w-[450px] h-[450px] bg-emerald-500/8 rounded-full blur-[140px] pointer-events-none z-1 animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute bottom-10 left-1/3 w-[350px] h-[350px] bg-amber-500/8 rounded-full blur-[120px] pointer-events-none z-1 animate-pulse" style={{ animationDuration: '12s' }} />
        </div>

        {/* Floating Particles Layer */}
        <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
          {particles.map((p) => (
            <motion.div
              key={`home-particle-${p.id}`}
              className="absolute rounded-full bg-emerald-300/30 backdrop-blur-xs"
              style={{
                width: p.size,
                height: p.size,
                left: `${p.left}%`,
                top: `${p.top}%`,
              }}
              animate={{
                y: [0, p.yTravel],
                x: [0, p.xTravel],
                opacity: [0, 0.75, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 items-start gap-8 lg:gap-12 lg:grid-cols-12">
            
            {/* Left Content Column */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-3.5 sm:space-y-4 lg:col-span-7 flex flex-col items-start lg:pt-0"
            >
              {/* Badges Header Row */}
              <motion.div variants={fadeUpVariants} className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {/* Emergency Banner Alert */}
                <div
                  className="inline-flex items-center gap-2 rounded-full bg-red-500/10 border border-red-500/30 px-3.5 py-1 text-[11px] font-bold text-red-400 tracking-wide backdrop-blur-md shadow-lg shadow-red-500/5 hover:bg-red-500/20 transition-all cursor-pointer group"
                  onClick={() => {
                    const el = document.getElementById('ambulance-highlight');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                  <span className="font-bold uppercase tracking-wider text-[9px] text-red-200">Emergency Dispatch</span>
                  <span className="text-white/20 select-none">|</span>
                  <span className="flex items-center gap-1 group-hover:text-white transition-colors">
                    Need 4x4 rescue? Dispatch logs <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>

                {/* Gold/Emerald Trust Tag */}
                <div 
                  className="inline-flex items-center gap-1.5 text-emerald-400 text-xs font-bold uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full"
                >
                  <Sparkles className="h-3.5 w-3.5 animate-pulse text-amber-400" />
                  Humanitarian Aid
                </div>
              </motion.div>
              
              <motion.h1 
                variants={fadeUpVariants}
                className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl leading-tight text-left"
              >
                Serving Humanity, <br />
                <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent font-black">
                  Empowering Waziristan
                </span>
              </motion.h1>
              
              <motion.p 
                variants={fadeUpVariants}
                className="text-slate-300 text-sm sm:text-base lg:text-base max-w-xl leading-relaxed text-left font-normal"
              >
                {FOUNDATION_INFO.subTagline} Operatively focused on emergency ambulance transits, sustainable olive and plantation farms, and higher education assistance in North and South Waziristan.
              </motion.p>

              {/* Call-to-Action Buttons */}
              <motion.div 
                variants={fadeUpVariants}
                className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1 w-full justify-start"
              >
                <motion.button
                  whileHover={{ 
                    y: -3, 
                    scale: 1.02, 
                    boxShadow: "0 12px 30px -5px rgba(16, 185, 129, 0.45)" 
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('donate')}
                  className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4.5 py-2.5 text-xs sm:text-sm font-black text-white hover:from-emerald-600 hover:to-teal-600 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10"
                  id="hero-donate-btn"
                >
                  <Heart className="h-4 w-4 fill-white/10 shrink-0" />
                  Donate Now
                </motion.button>
                
                <motion.button
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('services', { section: 'all' })}
                  className="rounded-xl bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 px-4.5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all cursor-pointer flex items-center justify-center gap-1.5 group"
                  id="hero-services-btn"
                >
                  Our Services
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
                </motion.button>

                <motion.button
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('services', { section: 'ambulance' })}
                  className="rounded-xl bg-slate-900/60 hover:bg-slate-900/80 border border-amber-500/30 hover:border-amber-400 px-4.5 py-2.5 text-xs sm:text-sm font-bold text-amber-400 transition-all cursor-pointer flex items-center justify-center gap-2 backdrop-blur-md"
                  id="hero-ambulance-btn"
                >
                  <Phone className="h-4 w-4 text-amber-400 animate-bounce shrink-0" />
                  Ambulance Services
                </motion.button>

                <motion.button
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('contact')}
                  className="rounded-xl bg-slate-900/60 hover:bg-slate-900/80 border border-teal-500/30 hover:border-teal-400 px-4.5 py-2.5 text-xs sm:text-sm font-bold text-teal-300 transition-all cursor-pointer flex items-center justify-center gap-2 backdrop-blur-md"
                  id="hero-contact-btn"
                >
                  <Mail className="h-4 w-4 text-teal-300 shrink-0" />
                  Contact Us
                </motion.button>
              </motion.div>

              {/* Trust Badges Section */}
              <motion.div 
                variants={fadeUpVariants}
                className="pt-3.5 border-t border-white/10 flex flex-wrap gap-x-5 gap-y-2 items-center w-full justify-start"
              >
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Trust Indicators:</span>
                <div className="flex flex-wrap gap-2.5">
                  <motion.div 
                    whileHover={{ y: -2, scale: 1.04 }}
                    className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-300 font-medium backdrop-blur-md"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    100% Transparency
                  </motion.div>
                  <motion.div 
                    whileHover={{ y: -2, scale: 1.04 }}
                    className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-300 font-medium backdrop-blur-md"
                  >
                    <Award className="h-3.5 w-3.5 text-amber-400" />
                    PDMA Pakistan Registered
                  </motion.div>
                  <motion.div 
                    whileHover={{ y: -2, scale: 1.04 }}
                    className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-300 font-medium backdrop-blur-md"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    Audit Verified Aid
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Graphical Image Block with Hover Reveal, Floating Badges & Glass Cards */}
            <motion.div 
              variants={fadeLeftVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-5 relative flex justify-center items-start h-full pt-4 lg:pt-0 lg:-mt-2" 
              id="hero-media-showcase"
            >
              <div className="relative w-full max-w-[420px] lg:max-w-none">
                
                {/* Glowing light source effects behind visual elements */}
                <div className="absolute -top-6 -right-6 w-36 h-36 bg-emerald-500/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-amber-500/10 rounded-full blur-3xl" />

                {/* Overlapping Glass Card: Patients Transported */}
                <motion.div 
                  initial={{ opacity: 0, x: -30, y: -10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="absolute -top-6 -left-4 sm:-left-6 z-20 backdrop-blur-lg bg-slate-900/80 border border-white/15 p-3.5 sm:p-4 rounded-xl shadow-2xl flex items-center gap-3.5 max-w-[220px] sm:max-w-[240px]"
                  whileHover={{ y: -4, borderColor: "rgba(16, 185, 129, 0.4)" }}
                >
                  <div className="h-10 w-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <Activity className="h-5 w-5 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Lives Saved</h4>
                    <p className="text-xl font-black text-white">
                      <AnimatedCounter value={3410} formatter={(val) => `${val.toLocaleString()}+`} />
                    </p>
                    <p className="text-[9px] text-slate-400">Emergency Transports</p>
                  </div>
                </motion.div>

                {/* Overlapping Glass Card: Free Welfare Assistance */}
                <motion.div 
                  initial={{ opacity: 0, x: 30, y: 20 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ delay: 1, duration: 0.6 }}
                  className="absolute -bottom-8 -right-4 z-20 backdrop-blur-lg bg-slate-900/80 border border-white/15 p-4 rounded-xl shadow-2xl flex items-center gap-3.5 max-w-[240px]"
                  whileHover={{ y: -4, borderColor: "rgba(245, 158, 11, 0.4)" }}
                >
                  <div className="h-10 w-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                    <Heart className="h-5 w-5 fill-amber-400/20" />
                  </div>
                  <div>
                    <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Welfare Impact</h4>
                    <p className="text-xl font-black text-white">
                      <AnimatedCounter value={100} formatter={(val) => `${val}%`} />
                    </p>
                    <p className="text-[9px] text-slate-400">Free Humanitarian Aid</p>
                  </div>
                </motion.div>

                {/* Overlapping Glass Card: Active Fleet */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                  className="absolute -bottom-10 left-6 z-20 backdrop-blur-lg bg-slate-900/80 border border-white/15 p-3 px-4 rounded-xl shadow-2xl flex items-center gap-3 max-w-[190px]"
                  whileHover={{ y: -4, borderColor: "rgba(59, 130, 246, 0.4)" }}
                >
                  <div className="h-8 w-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                    <ShieldAlert className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Active Fleet</h4>
                    <p className="text-sm font-black text-white">
                      <AnimatedCounter value={3} formatter={(val) => `${val} Active 4x4s`} />
                    </p>
                  </div>
                </motion.div>

                {/* Primary NGO Image Frame with beautiful drop shadow and mask */}
                <motion.div 
                  variants={imageRevealVariants}
                  className="aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-2xl border border-white/10 backdrop-blur-md bg-slate-900/40 p-2 relative group"
                >
                  <div className="h-full w-full overflow-hidden rounded-xl">
                    <img
  src="/images/hero-pic.jpeg"
  alt="Waziristan Welfare Foundation Anti Drug Awareness Campaign"
  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
  referrerPolicy="no-referrer"
/>
                  </div>
                  {/* Subtle hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-350 pointer-events-none"></div>
                </motion.div>

              </div>
            </motion.div>

          </div>
        </div>

        {/* Floating Scroll Indicator */}
        <div 
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer z-20 hover:opacity-100 transition-opacity opacity-70"
          onClick={() => {
            const el = document.getElementById('about-overview');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold">Scroll to Explore</span>
          <motion.div 
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-white/30 flex justify-center p-1"
          >
            <motion.div className="w-1 h-1 bg-emerald-400 rounded-full" />
          </motion.div>
        </div>

      </section>

      {/* 2. About Foundation Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" id="about-overview">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="rounded-2xl bg-slate-900 text-white p-8 md:p-12 lg:p-16 relative overflow-hidden shadow-2xl border border-slate-800"
        >
          {/* Subtle green decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-emerald-400 text-xs font-bold uppercase tracking-wider">Waziristan Welfare Foundation</span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white">Who We Are & What Drives Us</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                We are a non-governmental, non-profit organization established to provide humanitarian assistance and social upliftment. Deeply rooted in the local communities, we implement direct physical aid interventions across critical livelihood nodes.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-1 text-sm font-bold text-emerald-400 hover:text-emerald-300 transition-all group"
                >
                  Read full history & leadership 
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Core Mission, Vision, Goals with Hover Lift */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-slate-800/60 rounded-xl p-5 border border-slate-800 shadow-sm transition-all duration-300"
              >
                <h4 className="text-base font-bold text-emerald-400 mb-2">Our Mission</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  To secure lives and livelihoods by maintaining reliable emergency ambulance facilities, facilitating sustainable agricultural yields, and opening paths to premium higher education.
                </p>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-slate-800/60 rounded-xl p-5 border border-slate-800 shadow-sm transition-all duration-300"
              >
                <h4 className="text-base font-bold text-emerald-400 mb-2">Our Vision</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  A self-reliant, healthy, and educated Waziristan where emergency healthcare is accessible to all, and native farmers thrive using advanced regional resources.
                </p>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-slate-800/60 rounded-xl p-5 border border-slate-800 shadow-sm transition-all duration-300"
              >
                <h4 className="text-base font-bold text-emerald-400 mb-2">Our Key Goals</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Provide free medical transits for remote mountain patients, plant 50,000 fruit saplings, and sponsor 100+ students from low-income homes annually.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. Our Work / Sectors Section (Staggered Scroll Reveal) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10" id="sectors-section">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto space-y-2"
        >
          <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">Our Direct Actions</span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">Three Vital Pillars of Empowerment</h3>
          <p className="text-sm text-slate-500">
            Waziristan Welfare Foundation has specialized operational programs to maximize real, localized on-ground outcomes.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Healthcare Card */}
          <motion.div 
            variants={fadeUpVariants}
            whileHover={{ y: -6 }}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between group"
          >
            <div>
              <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
              <img 
  src="/images/free-medical-camp-1.jpeg" 
  alt="Waziristan Welfare Foundation Healthcare Camp" 
  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
  referrerPolicy="no-referrer"
/>
                <div className="absolute top-3 left-3 bg-red-500 text-white p-2 rounded-lg shadow-sm">
                  <Activity className="h-5 w-5" />
                </div>
              </div>
              <div className="p-6 space-y-2">
                <h4 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">Emergency & Basic Healthcare</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Operating local medical camps and facilitating emergency ambulance rescue transports 24 hours a day, absolutely free.
                </p>
              </div>
            </div>
            <div className="p-6 pt-0">
              <button 
                onClick={() => onNavigate('services', { section: 'healthcare' })}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-50 border border-slate-200 py-2.5 text-xs font-bold text-slate-800 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all cursor-pointer"
              >
                Learn More Projects <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </motion.div>

          {/* Agriculture Card */}
          <motion.div 
            variants={fadeUpVariants}
            whileHover={{ y: -6 }}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between group"
          >
            <div>
              <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                <img 
  src="/images/olive-saplings.jpeg" 
  alt="Waziristan Welfare Foundation Agriculture Development"
  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
  referrerPolicy="no-referrer"
/>
                <div className="absolute top-3 left-3 bg-emerald-600 text-white p-2 rounded-lg shadow-sm">
                  <Tractor className="h-5 w-5" />
                </div>
              </div>
              <div className="p-6 space-y-2">
                <h4 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">Agriculture & Livelihood</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Empowering local farmers by distributing saplings (olives, peaches), water canal repair, and deploying solar energy pumps.
                </p>
              </div>
            </div>
            <div className="p-6 pt-0">
              <button 
                onClick={() => onNavigate('services', { section: 'agriculture' })}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-50 border border-slate-200 py-2.5 text-xs font-bold text-slate-800 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all cursor-pointer"
              >
                Learn More Projects <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div 
            variants={fadeUpVariants}
            whileHover={{ y: -6 }}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between group"
          >
            <div>
              <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
             <img 
  src="/images/Education-Projects.jpg" 
  alt="Waziristan Welfare Foundation Education Projects"
  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
  referrerPolicy="no-referrer"
/>
                <div className="absolute top-3 left-3 bg-blue-600 text-white p-2 rounded-lg shadow-sm">
                  <BookOpen className="h-5 w-5" />
                </div>
              </div>
              <div className="p-6 space-y-2">
                <h4 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">Education Support Program</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Providing full scholarships, stationery kits, computer lab furniture, and renovating damaged school infrastructures.
                </p>
              </div>
            </div>
            <div className="p-6 pt-0">
              <button 
                onClick={() => onNavigate('services', { section: 'education' })}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-50 border border-slate-200 py-2.5 text-xs font-bold text-slate-800 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all cursor-pointer"
              >
                Learn More Projects <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </motion.div>

        </motion.div>
      </section>

      {/* Flagship Featured Project: 10,000 Walnut Tree Plantation Initiative */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" id="featured-project-spotlight">
        <div className="relative rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 md:p-12 shadow-md">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Image Column */}
            <div className="lg:col-span-5 relative group">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-150 dark:border-slate-800 relative shadow-sm">
              <img
  src="/images/olive-saplings.jpeg"
  alt="Waziristan Welfare Foundation Plantation Nursery"
  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
  referrerPolicy="no-referrer"
/>
                
                {/* Overlay Badge */}
                <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white px-3.5 py-1.5 rounded-xl border border-white/10 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>10,000 {language === 'ur' ? 'بیج' : 'Seeds'}</span>
                </div>
              </div>

              {/* Float Card: 12 Acres */}
              <div className="absolute -bottom-5 -right-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-2xl shadow-lg flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/30">
                  <Tractor className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h5 className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                    {language === 'ur' ? 'نرسری رقبہ' : 'Nursery Area'}
                  </h5>
                  <p className="text-xs font-black text-slate-800 dark:text-white">
                    12 {language === 'ur' ? 'ایکڑ' : 'Acres'}
                  </p>
                </div>
              </div>
            </div>

            {/* Description & Action Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-emerald-600 dark:text-emerald-400 text-xs font-black uppercase tracking-widest block">
                  {featuredProjectText.flag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-tight">
                  {featuredProjectText.title}
                </h3>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {featuredProjectText.desc}
              </p>

              {/* Stats Counters */}
              <div className="grid grid-cols-3 gap-4 border-y border-slate-100 dark:border-slate-800/80 py-5">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {featuredProjectText.statSeeds}
                  </p>
                  <p className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                    <AnimatedCounter value={10000} formatter={(v) => v.toLocaleString()} />
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {featuredProjectText.statFamilies}
                  </p>
                  <p className="text-xl font-black text-amber-500">
                    <AnimatedCounter value={800} formatter={(v) => `${v}+`} />
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {featuredProjectText.statArea}
                  </p>
                  <p className="text-xl font-black text-slate-800 dark:text-white">
                    12 {language === 'ur' ? 'ایکڑ' : 'Acres'}
                  </p>
                </div>
              </div>

              {/* Progress Slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                  <span>{featuredProjectText.progressLabel}</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{featuredProjectText.progressDesc}</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-50 rounded-full w-[70%]" />
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => onNavigate('projects-walnut-plantation')}
                  className="rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 px-6 py-3.5 text-xs font-black hover:bg-slate-800 dark:hover:bg-white transition-all flex items-center gap-1.5"
                >
                  <span>{featuredProjectText.btnReadMore}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onNavigate('donate')}
                  className="rounded-xl border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 hover:bg-emerald-500/10 px-6 py-3.5 text-xs font-black transition-all flex items-center gap-1.5"
                >
                  <Heart className="h-4 w-4 fill-emerald-600/10" />
                  <span>{featuredProjectText.btnSponsor}</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 4. Ambulance Services Highlight Section */}
      <section className="bg-slate-50 py-16 border-y border-slate-200" id="ambulance-highlight">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div className="space-y-2">
              <span className="text-red-600 text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-600 inline-block animate-ping"></span>
                Emergency Rescue Network
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">Emergency Ambulance Services Across Waziristan</h3>
              <p className="text-sm text-slate-500 max-w-2xl">
                Operated free-of-charge under the WWF Emergency Response Team. We operate three active 4x4 terrain ambulances covering critical border regions.
              </p>
            </div>
            <button
              onClick={() => onNavigate('services', { section: 'ambulance' })}
              className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 hover:text-emerald-800 shrink-0 group"
            >
              View Service Map & Stats 
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {AMBULANCE_SERVICES.map((amb) => (
              <motion.div 
                key={`home-amb-${amb.id}`}
                variants={fadeUpVariants}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-200"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase bg-slate-100 px-2.5 py-1 rounded">
                      {amb.location}
                    </span>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      amb.status === 'Available' ? 'bg-emerald-50 text-emerald-700' :
                      amb.status === 'On Call' ? 'bg-amber-50 text-amber-700' : 'bg-slate-50 text-slate-700'
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${
                        amb.status === 'Available' ? 'bg-emerald-600' :
                        amb.status === 'On Call' ? 'bg-amber-500' : 'bg-slate-400'
                      }`}></span>
                      {amb.status}
                    </span>
                  </div>

                  <h4 className="text-base font-extrabold text-slate-900">{amb.name}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{amb.shortDesc}</p>

                  <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200/50">
                    <div>
                      <p className="text-[10px] text-slate-400 font-medium uppercase">Active Zone</p>
                      <p className="text-xs font-bold text-slate-700 truncate">{amb.serviceArea[0]}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-medium uppercase">Total Transports</p>
                      <p className="text-xs font-bold text-slate-700">
                        <AnimatedCounter value={amb.stats.totalPatientsSaved} formatter={(val) => `${val} saved`} />
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    onClick={() => {
                      if (amb.id === 'shawal') onNavigate('ambulance-shawal');
                      else if (amb.id === 'makeen') onNavigate('ambulance-makeen');
                      else onNavigate('ambulance-sararogha');
                    }}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-50 py-3 text-xs font-bold text-emerald-700 hover:bg-emerald-600 hover:text-white transition-all cursor-pointer"
                  >
                    View Operational Log & Contact <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. Daily Activity / Impact Updates Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10" id="daily-activity-log">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-2xl mx-auto space-y-2"
        >
          <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">Real-time Impact Logs</span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">Daily Humanitarian Updates</h3>
          <p className="text-sm text-slate-500">
            A chronological record of our daily healthcare commutes, school distribution logs, and on-ground activities.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {DAILY_UPDATES.map((update) => (
            <motion.div 
              key={`home-update-${update.id}`}
              variants={fadeUpVariants}
              whileHover={{ y: -6 }}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between group"
            >
              <div>
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden relative">
                  <img 
                    src={update.image} 
                    alt={update.title} 
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded shadow-sm">
                    {update.serviceType}
                  </span>
                </div>

                <div className="p-5 space-y-3.5">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-emerald-600" />
                      {update.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                      {update.location}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-950 leading-snug line-clamp-2">
                    {update.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {update.shortDesc}
                  </p>

                  {/* Route information if ambulance service */}
                  {update.serviceType === 'Ambulance' && (
                    <div className="bg-amber-50/50 border border-amber-500/15 rounded-lg p-2.5 space-y-1.5 text-[11px]">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-amber-900">Commute Route:</span>
                        <span className="text-slate-500 font-mono text-[9px] bg-slate-100 px-1.5 rounded">{update.ambulanceUsed}</span>
                      </div>
                      <div className="text-slate-700 flex items-center gap-1">
                        <span className="font-medium">From:</span> {update.fromLocation}
                      </div>
                      <div className="text-slate-700 flex items-center gap-1">
                        <span className="font-medium">To:</span> {update.toLocation}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-slate-400">
                <span>Verification ID: {update.id}</span>
                <button 
                  onClick={() => onNavigate('gallery')}
                  className="text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 cursor-pointer"
                >
                  View in Gallery →
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center pt-2"
        >
          <motion.button
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 text-white px-6 py-3.5 text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Request Urgent Patient Transport
          </motion.button>
        </motion.div>
      </section>

      {/* 6. Quick Donation Block */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 md:p-12 text-center space-y-6 shadow-sm"
        >
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-md"
          >
            <Heart className="h-6 w-6 fill-white/10" />
          </motion.div>
          <div className="max-w-2xl mx-auto space-y-2">
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900">Your Donation Saves Lives</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We work purely on voluntary public donations. 100% of your contributions go straight into purchase of medicines, fuel for ambulances, olive saplings, and primary school textbooks.
            </p>
          </div>
          <div className="flex justify-center gap-4">
            <motion.button
              whileHover={{ 
                y: -3, 
                scale: 1.02, 
                boxShadow: "0 10px 25px -5px rgba(16, 185, 129, 0.4)" 
              }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('donate')}
              className="rounded-xl bg-emerald-600 px-6 py-3.5 text-xs font-black text-white hover:bg-emerald-700 transition-all shadow-md cursor-pointer"
            >
              See Bank Account Details
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
