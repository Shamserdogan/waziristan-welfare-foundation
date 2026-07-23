import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Tractor, BookOpen, ShieldAlert, CheckCircle, ChevronRight, MapPin, Heart, Award } from 'lucide-react';
import { SERVICES_CONTENT, AMBULANCE_SERVICES } from '../data';
import { Button, Badge, Card, AmbulanceCard } from '../components/ui';
import { Breadcrumbs } from '../components/ProfessionalUtilities';

interface ServicesProps {
  initialSection?: string;
  onNavigate: (page: string, params?: any) => void;
}

const tabContentVariants: any = {
  initial: { opacity: 0, y: 15, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: -15, filter: "blur(4px)", transition: { duration: 0.25, ease: "easeIn" } }
};

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    }
  }
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Services({ initialSection = 'all', onNavigate }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<'healthcare' | 'ambulance' | 'agriculture' | 'education'>('healthcare');

  useEffect(() => {
    if (initialSection && initialSection !== 'all') {
      if (['healthcare', 'ambulance', 'agriculture', 'education'].includes(initialSection)) {
        setActiveTab(initialSection as any);
      }
    }
  }, [initialSection]);

  const tabs = [
    { id: 'healthcare', label: 'Healthcare Assistance', icon: Activity },
    { id: 'ambulance', label: 'Ambulance Network', icon: ShieldAlert },
    { id: 'agriculture', label: 'Agriculture Development', icon: Tractor },
    { id: 'education', label: 'Education Support', icon: BookOpen },
  ];

  return (
    <div className="pb-16 space-y-3 sm:space-y-4 overflow-hidden" id="services-page">
      {/* Compact Page Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-2 sm:pt-3 space-y-1" id="services-header">
        <Breadcrumbs currentPage="services" currentParams={{ section: activeTab }} onNavigate={onNavigate} />
        <motion.div 
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-1"
        >
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Humanitarian Services Network
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-normal">
            Discover how we utilize public funds to operate free healthcare transits, rehabilitate crop yields, and open higher learning scholarships across Waziristan.
          </p>
        </motion.div>
      </div>

      {/* Main Tab Controller */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-2.5" id="services-explorer">
        {/* Responsive Horizontal Tab list */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={`serv-tab-${tab.id}`}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex flex-col sm:flex-row items-center justify-center gap-2 p-2.5 sm:p-3 rounded-xl border text-center sm:text-left transition-all cursor-pointer shadow-2xs ${
                  isActive 
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/15 font-black' 
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 font-bold'
                }`}
              >
                <IconComponent className={`h-4 w-4 sm:h-5 sm:w-5 shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span className="text-xs sm:text-sm whitespace-nowrap">{tab.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Tab Panel Content with Smooth Animation Tab Swaps */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 md:p-8 shadow-sm" id="services-tab-panel">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={tabContentVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              
              {/* Healthcare Tab Content */}
              {activeTab === 'healthcare' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-7 space-y-5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600 border border-red-100">
                        <Activity className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">{SERVICES_CONTENT.healthcare.title}</h3>
                      <p className="text-emerald-700 font-extrabold text-sm">{SERVICES_CONTENT.healthcare.tagline}</p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{SERVICES_CONTENT.healthcare.description}</p>
                      
                      {/* Ambulance Shortcut Banner */}
                      <motion.div 
                        whileHover={{ scale: 1.01 }}
                        className="bg-amber-50/70 rounded-2xl p-5 border border-amber-200/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs"
                      >
                        <div>
                          <h4 className="text-sm font-black text-slate-900">Looking for active Ambulance Details?</h4>
                          <p className="text-xs text-slate-500 font-medium">We operate 3 active units with 24/7 mountain support logs.</p>
                        </div>
                        <Button
                          variant="gradient"
                          size="sm"
                          glow={true}
                          onClick={() => setActiveTab('ambulance')}
                          className="text-xs py-2 px-4 shrink-0 font-extrabold"
                        >
                          View Ambulance Logs
                        </Button>
                      </motion.div>
                    </div>

                    <div className="lg:col-span-5 relative">
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95, filter: "blur(5px)" }}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        transition={{ duration: 0.6 }}
                        className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-50 shadow-md border border-slate-200 group"
                      >
                     <img 
  src="/images/free-medical-camp-1.jpeg" 
  alt="Waziristan Welfare Foundation Healthcare Camp"
  className="h-full w-full object-cover transition-transform duration-750 ease-out group-hover:scale-105"
  referrerPolicy="no-referrer"
/>
                      </motion.div>
                    </div>
                  </div>

                  {/* Specific Sub Projects */}
                  <div className="border-t border-slate-200 pt-8 space-y-6">
                    <h4 className="text-xs sm:text-sm font-black text-slate-400 uppercase tracking-widest">Healthcare Projects Portfolio</h4>
                    <motion.div 
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    >
                      {SERVICES_CONTENT.healthcare.projects.map((proj, i) => (
                        <Card 
                          key={`hc-proj-${i}`} 
                          title={proj.title}
                          glowColor="none"
                          className="bg-slate-50 border-slate-200"
                        >
                          <div className="space-y-3">
                            <CheckCircle className="h-5 w-5 text-red-500" />
                            <p className="text-xs text-slate-500 leading-relaxed font-semibold">{proj.desc}</p>
                          </div>
                        </Card>
                      ))}
                    </motion.div>
                  </div>
                </div>
              )}

              {/* Ambulance Tab Content */}
              {activeTab === 'ambulance' && (
                <div className="space-y-10">
                  <div className="space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 border border-amber-100">
                      <ShieldAlert className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">Ambulance Service Network</h3>
                    <p className="text-emerald-700 font-extrabold text-sm">
                      Connecting remote border-mountain towns to critical regional healthcare centers.
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed font-medium">
                      Our fleet consists of specially optimized, rugged 4x4 vehicles capable of navigating steep, unpaved mountainous trails in Shawal, Sararogha, and Makeen. Operating in shifts, our dedicated local drivers are equipped with satellite phones and basic trauma support kits.
                    </p>
                  </div>

                  {/* Three Ambulance Service List using upgraded AmbulanceCard */}
                  <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4"
                  >
                    {AMBULANCE_SERVICES.map((amb) => (
                      <AmbulanceCard 
                        key={`serv-amb-${amb.id}`}
                        id={amb.id}
                        name={amb.name}
                        location={amb.location}
                        shortDesc={amb.shortDesc}
                        status={amb.status}
                        totalSaved={amb.stats.totalPatientsSaved}
                        activeZone={amb.serviceArea.join(', ')}
                        onNavigate={() => {
                          if (amb.id === 'shawal') onNavigate('ambulance-shawal');
                          else if (amb.id === 'makeen') onNavigate('ambulance-makeen');
                          else onNavigate('ambulance-sararogha');
                        }}
                      />
                    ))}
                  </motion.div>
                </div>
              )}

              {/* Agriculture Tab Content */}
              {activeTab === 'agriculture' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-7 space-y-5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                        <Tractor className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">{SERVICES_CONTENT.agriculture.title}</h3>
                      <p className="text-emerald-700 font-extrabold text-sm">{SERVICES_CONTENT.agriculture.tagline}</p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{SERVICES_CONTENT.agriculture.description}</p>

                      <div className="bg-emerald-50/40 rounded-2xl p-4 border border-emerald-200/40 flex items-center gap-3.5 shadow-xs">
                        <Award className="h-5 w-5 text-emerald-600 shrink-0" />
                        <p className="text-xs text-slate-500 leading-relaxed font-medium">
                          Our plantation program distributes wild olive grafting toolkits and superior pine nuts cultivation guides to maximize financial autonomy.
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-5 relative">
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95, filter: "blur(5px)" }}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        transition={{ duration: 0.6 }}
                        className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-50 shadow-md border border-slate-200 group"
                      >
                      <img 
  src="/images/olive-saplings.jpeg" 
  alt="Waziristan Welfare Foundation Agriculture Development"
  className="h-full w-full object-cover transition-transform duration-750 ease-out group-hover:scale-105"
  referrerPolicy="no-referrer"
/>
                      </motion.div>
                    </div>
                  </div>

                  {/* Specific Sub Projects */}
                  <div className="border-t border-slate-200 pt-8 space-y-6">
                    <h4 className="text-xs sm:text-sm font-black text-slate-400 uppercase tracking-widest">Agriculture Projects Portfolio</h4>
                    <motion.div 
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    >
                      {SERVICES_CONTENT.agriculture.projects.map((proj, i) => (
                        <Card 
                          key={`ag-proj-${i}`} 
                          title={proj.title}
                          glowColor="none"
                          className="bg-slate-50 border-slate-200"
                        >
                          <div className="space-y-3">
                            <CheckCircle className="h-5 w-5 text-emerald-600" />
                            <p className="text-xs text-slate-500 leading-relaxed font-semibold">{proj.desc}</p>
                          </div>
                        </Card>
                      ))}
                    </motion.div>
                  </div>
                </div>
              )}

              {/* Education Tab Content */}
              {activeTab === 'education' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-7 space-y-5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">{SERVICES_CONTENT.education.title}</h3>
                      <p className="text-emerald-700 font-extrabold text-sm">{SERVICES_CONTENT.education.tagline}</p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{SERVICES_CONTENT.education.description}</p>
                      
                      <div className="bg-blue-50/40 rounded-2xl p-4 border border-blue-100/30 text-xs text-slate-600 flex items-center gap-3.5 shadow-xs">
                        <Heart className="h-5 w-5 text-blue-600 shrink-0" />
                        <span className="font-medium">Providing financial stipends and uniform distributions to 300+ primary kids from orphan and lower-income families.</span>
                      </div>
                    </div>

                    <div className="lg:col-span-5 relative">
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95, filter: "blur(5px)" }}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        transition={{ duration: 0.6 }}
                        className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-50 shadow-md border border-slate-200 group"
                      >
                        <img 
  src="/images/educational-event-2.jpeg" 
  alt="Waziristan Welfare Foundation Education Programs"
  className="h-full w-full object-cover transition-transform duration-750 ease-out group-hover:scale-105"
  referrerPolicy="no-referrer"
/>
                      </motion.div>
                    </div>
                  </div>

                  {/* Specific Sub Projects */}
                  <div className="border-t border-slate-200 pt-8 space-y-6">
                    <h4 className="text-xs sm:text-sm font-black text-slate-400 uppercase tracking-widest">Education Programs Portfolio</h4>
                    <motion.div 
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    >
                      {SERVICES_CONTENT.education.projects.map((proj, i) => (
                        <Card 
                          key={`edu-proj-${i}`} 
                          title={proj.title}
                          glowColor="none"
                          className="bg-slate-50 border-slate-200"
                        >
                          <div className="space-y-3">
                            <CheckCircle className="h-5 w-5 text-blue-500" />
                            <p className="text-xs text-slate-500 leading-relaxed font-semibold">{proj.desc}</p>
                          </div>
                        </Card>
                      ))}
                    </motion.div>
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Ambulance Network map placeholder or statistics */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-slate-900 text-white p-8 md:p-12 relative overflow-hidden shadow-2xl border border-slate-800"
        >
          <div className="max-w-2xl space-y-4 relative z-10">
            <Badge variant="gold" pulse={true}>WWF Emergency Operations</Badge>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Comprehensive Emergency Coverage Network</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-medium">
              Our system tracks and maps geographic hot-spots where medical emergencies occur in Waziristan. Under VS Code, this section can easily be hooked to a persistent Google Maps API or real-time location streaming nodes.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <motion.div 
                whileHover={{ y: -2 }}
                className="bg-slate-800 rounded-2xl p-4 border border-slate-700/50"
              >
                <span className="block text-sm font-extrabold text-white">North Waziristan Zone</span>
                <span className="text-[10px] text-slate-400 font-bold mt-1 block">Shawal, Razmak, Miranshah, Dattakhel</span>
              </motion.div>
              <motion.div 
                whileHover={{ y: -2 }}
                className="bg-slate-800 rounded-2xl p-4 border border-slate-700/50"
              >
                <span className="block text-sm font-extrabold text-white">South Waziristan Zone</span>
                <span className="text-[10px] text-slate-400 font-bold mt-1 block">Sararogha, Makeen, Ladha, Kaniguram, Wana</span>
              </motion.div>
            </div>
          </div>
          {/* Decorative outline background representing grid coordinates */}
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none hidden md:block">
            <svg width="400" height="250" viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 10H390V240H10V10Z" stroke="white" strokeWidth="2" strokeDasharray="5 5"/>
              <path d="M50 50L200 150L350 80" stroke="white" strokeWidth="3"/>
              <circle cx="200" cy="150" r="12" fill="white"/>
              <circle cx="50" cy="50" r="8" fill="white"/>
              <circle cx="350" cy="80" r="8" fill="white"/>
            </svg>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
