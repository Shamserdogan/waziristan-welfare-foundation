import { motion } from 'motion/react';
import { Heart, ShieldCheck, Award, Target, Eye, Users, ChevronRight } from 'lucide-react';
import { FOUNDATION_INFO, TEAM_MEMBERS } from '../data';
import { Breadcrumbs } from '../components/ProfessionalUtilities';

interface AboutProps {
  onNavigate: (page: string, params?: any) => void;
}

// Framer Motion animation configurations
const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

const imageRevealVariants: any = {
  hidden: { filter: "blur(8px)", scale: 1.05, opacity: 0 },
  visible: {
    filter: "blur(0px)",
    scale: 1,
    opacity: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function About({ onNavigate }: AboutProps) {
  return (
    <div className="space-y-3 sm:space-y-4 pb-16 overflow-hidden" id="about-page">
      {/* Compact Page Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-2 sm:pt-3 space-y-1" id="about-header">
        <Breadcrumbs currentPage="about" onNavigate={onNavigate} />
        <motion.div 
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-0.5"
        >
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            About Waziristan Welfare Foundation
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-normal">
            A reliable humanitarian non-governmental coalition working tirelessly to provide on-ground medical transits, agricultural enhancement, and educational assistance.
          </p>
        </motion.div>
      </div>

      {/* History and Inception */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-2">
              <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider">Founded with a Purpose</span>
              <h3 className="text-2xl font-bold text-slate-900">Our Origin Story</h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Waziristan Welfare Foundation (WWF) was founded in response to severe logistical challenges encountered by people residing in remote mountainous villages of North and South Waziristan, Pakistan. The absence of standard emergency transit vehicles meant patients often failed to reach hospitals in time during acute medical crises.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Dr. Shamser Erdogan Wazir, alongside a group of dedicated local professionals and community elders, started with a single ambulance service in Tehsil Sararogha. Recognizing that physical wellness is deeply tied to livelihood and digital exposure, the organization subsequently expanded its program nodes into Agriculture and Higher Education Support.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-2">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="p-4 bg-emerald-50 rounded-xl border border-emerald-100/50"
              >
                <span className="block text-xl font-bold text-emerald-800">2020</span>
                <span className="text-xs text-slate-500">Founded in Waziristan</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="p-4 bg-blue-50 rounded-xl border border-blue-100/50"
              >
                <span className="block text-xl font-bold text-blue-800">100% Free</span>
                <span className="text-xs text-slate-500">Humanitarian Aid Delivery</span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <motion.div 
              variants={imageRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 shadow-lg border border-slate-200 group"
            >
              <img 
                src="/images/free-medical-camp-2.jpeg" 
                alt="Waziristan welfare initial camp" 
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-slate-900 text-white py-16 border-y border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto space-y-2"
          >
            <span className="text-emerald-400 text-xs font-bold uppercase tracking-wider">Our Ethics</span>
            <h3 className="text-2xl font-bold">The Core Values that Guide Us</h3>
            <p className="text-xs text-slate-400">
              We hold ourselves to the highest global standards of non-profit operations and compliance.
            </p>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            <motion.div 
              variants={fadeUpVariants}
              whileHover={{ y: -5 }}
              className="p-6 bg-slate-800/50 border border-slate-800 rounded-2xl space-y-3 transition-colors duration-200 hover:border-slate-700"
            >
              <div className="h-10 w-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-white">Absolute Transparency</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Every single donation is meticulously logged and accounted for. Donation records and project balance sheets are shared transparently with local councils and patrons.
              </p>
            </motion.div>

            <motion.div 
              variants={fadeUpVariants}
              whileHover={{ y: -5 }}
              className="p-6 bg-slate-800/50 border border-slate-800 rounded-2xl space-y-3 transition-colors duration-200 hover:border-slate-700"
            >
              <div className="h-10 w-10 bg-red-500/10 text-red-400 rounded-xl flex items-center justify-center">
                <Heart className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-white">Human Dignity</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                We believe health, education, and nutrition are fundamental human rights. We serve everyone regardless of tribal hierarchy, socio-economic background, or gender.
              </p>
            </motion.div>

            <motion.div 
              variants={fadeUpVariants}
              whileHover={{ y: -5 }}
              className="p-6 bg-slate-800/50 border border-slate-800 rounded-2xl space-y-3 transition-colors duration-200 hover:border-slate-700"
            >
              <div className="h-10 w-10 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center">
                <Users className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-white">Local Partnership</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Our projects are designed and executed in close coordination with local elders, farmers, and education professionals to ensure high compatibility and long-term sustainability.
              </p>
            </motion.div>

            <motion.div 
              variants={fadeUpVariants}
              whileHover={{ y: -5 }}
              className="p-6 bg-slate-800/50 border border-slate-800 rounded-2xl space-y-3 transition-colors duration-200 hover:border-slate-700"
            >
              <div className="h-10 w-10 bg-amber-500/10 text-amber-400 rounded-xl flex items-center justify-center">
                <Award className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-white">Resilience & Dedication</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Operating in deep mountain trenches and rugged areas requires robust fleet vehicles, highly trained local staff, and persistent on-ground commitment.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Deep Mission & Vision details */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ y: -4 }}
            className="border border-slate-200 rounded-2xl p-8 space-y-4 shadow-sm hover:border-emerald-200 transition-colors bg-white"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Target className="h-6 w-6" />
            </div>
            <h4 className="text-lg font-bold text-slate-900">Our Comprehensive Mission</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              We pledge to provide reliable, efficient, and dignified emergency ambulance transport across Waziristan. In parallel, we promote organic high-yield olive farming practices to support native families, while building structural gateways for students to acquire digital literacies and secure higher education.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ y: -4 }}
            className="border border-slate-200 rounded-2xl p-8 space-y-4 shadow-sm hover:border-emerald-200 transition-colors bg-white"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Eye className="h-6 w-6" />
            </div>
            <h4 className="text-lg font-bold text-slate-900">Our Global Vision</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              To position Waziristan as an empowered, healthy, and highly capable district where no emergency patient is left stranded due to a lack of transit resources, and where sustainable natural assets (olives, pine-nuts) form the bedrock of community economic health.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Leadership & Executive Board Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10" id="about-team">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto space-y-2"
        >
          <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider">Executive Cabinet</span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">Our Leadership Team</h3>
          <p className="text-sm text-slate-500">
            A diverse group of dedicated healthcare consultants, program administrators, agronomists, and educational strategists.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div 
              key={`team-member-${idx}-${member.name}`}
              variants={fadeUpVariants}
              whileHover={{ y: -6 }}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group"
            >
              <div>
                <div className="aspect-square bg-slate-50 overflow-hidden relative">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <h4 className="text-base font-bold text-slate-950">{member.name}</h4>
                  <p className="text-xs font-bold text-emerald-600 uppercase tracking-wide">{member.role}</p>
                  <p className="text-xs text-slate-500 leading-relaxed pt-1">{member.bio}</p>
                </div>
              </div>
              
              <div className="p-5 pt-0 border-t border-slate-100">
                <a 
                  href={`https://wa.me/${FOUNDATION_INFO.whatsapp.replace(/[^0-9]/g, '')}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 group/link pt-3"
                >
                  Contact Office 
                  <ChevronRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Trust Invitation Block */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-50 rounded-2xl p-8 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-1 max-w-xl">
            <h4 className="text-base font-bold text-slate-900">Want to verify our operational history?</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              We keep comprehensive paper files of ambulance commutes and school grant details at our Miranshah headquarters. Contact us directly or schedule a visit to look at our compliance folders.
            </p>
          </div>
          <motion.button
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('contact')}
            className="rounded-xl bg-slate-950 text-white px-5 py-3 text-xs font-bold hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
          >
            Get In Touch
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}
