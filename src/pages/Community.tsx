import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle, 
  Users, 
  Sparkles, 
  MessageSquare, 
  Award, 
  UserPlus, 
  CheckCircle2, 
  HelpCircle, 
  ShieldCheck 
} from 'lucide-react';
import { 
  SUCCESS_STORIES, 
  TESTIMONIALS, 
  FAQ_ITEMS, 
  PARTNERS, 
  SPONSORS, 
  FOUNDATION_INFO 
} from '../data';
import { Button, Input, Select, Textarea, Badge, Alert, Card } from '../components/ui';
import { Breadcrumbs } from '../components/ProfessionalUtilities';

interface CommunityProps {
  onNavigate?: (page: string, params?: any) => void;
}

export default function Community({ onNavigate }: CommunityProps = {}) {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  
  // Volunteer Form state
  const [vName, setVName] = useState('');
  const [vEmail, setVEmail] = useState('');
  const [vPhone, setVPhone] = useState('');
  const [vRole, setVRole] = useState('healthcare');
  const [vBio, setVBio] = useState('');
  
  const [vLoading, setVLoading] = useState(false);
  const [vSuccess, setVSuccess] = useState(false);

  // Form submit handler
  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vName || !vEmail || !vPhone) return;
    setVLoading(true);
    
    setTimeout(() => {
      setVLoading(false);
      setVSuccess(true);
      
      // Reset form fields
      setVName('');
      setVEmail('');
      setVPhone('');
      setVRole('healthcare');
      setVBio('');
    }, 1500);
  };

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div className="space-y-3 sm:space-y-4 pb-16 overflow-hidden" id="community-page">
      {/* Compact Page Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-2 sm:pt-3 space-y-1" id="community-header">
        <Breadcrumbs currentPage="community" onNavigate={onNavigate} />
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Community, Stories & Volunteering
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-normal">
          Witness the tangible changes our supporters enable. Read verified success journals, register as a relief volunteer, and view our partner associations.
        </p>
      </div>

      {/* 1. SUCCESS STORIES SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4" id="success-stories">
        <div className="text-center md:text-left max-w-2xl space-y-1">
          <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest flex items-center justify-center md:justify-start gap-1.5">
            <Sparkles className="h-4 w-4 text-amber-500 animate-pulse" />
            Verified Beneficiary Outcomes
          </span>
          <h3 className="text-xl md:text-2xl font-extrabold text-slate-900">Success Stories</h3>
          <p className="text-xs sm:text-sm text-slate-500">
            Real narratives of life-saving medical commutes, booming agricultural yields, and university graduations made possible by your donations.
          </p>
        </div>

        {/* Dense 3-column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {SUCCESS_STORIES.map((st) => (
            <div 
              key={`comm-story-${st.id}`}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-emerald-200 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-slate-50 relative">
                  <img 
                    src={st.image} 
                    alt={st.name} 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded">
                    {st.category}
                  </span>
                </div>
                
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-base font-extrabold text-slate-950">{st.name}</h4>
                    <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider">{st.role}</p>
                  </div>
                  
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium italic">
                    "{st.story}"
                  </p>
                </div>
              </div>

              {/* Achievement highlight box */}
              <div className="p-6 pt-0 mt-auto">
                <div className="bg-emerald-50 border border-emerald-500/10 p-3.5 rounded-xl text-xs font-bold text-emerald-800 space-y-1">
                  <span className="text-[10px] uppercase text-emerald-600 tracking-wider font-extrabold block">Impact Achievement:</span>
                  <p className="font-semibold text-emerald-950">{st.achievement}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. TESTIMONIALS SECTION (Elders, Doctors quotes) */}
      <section className="bg-slate-50 py-16 border-y border-slate-200" id="testimonials-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1.5">
              <MessageSquare className="h-4 w-4" />
              Words of Trust
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">Testimonials</h3>
            <p className="text-sm text-slate-500">
              Read how local government health professionals, tribal council elders, and students perceive our on-ground execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div 
                key={`testimonial-${idx}`}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-xs flex flex-col justify-between space-y-5"
              >
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  "{t.quote}"
                </p>
                
                <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                  <div className="h-9 w-9 rounded-full bg-emerald-50 text-emerald-700 font-black text-xs flex items-center justify-center shrink-0">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <h5 className="text-xs font-extrabold text-slate-950">{t.author}</h5>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{t.role} • {t.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VOLUNTEER REGISTRATION FORM */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8" id="volunteer-form-section">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-12">
          
          {/* Left Column: Info bar */}
          <div className="md:col-span-4 bg-slate-900 text-white p-8 md:p-10 flex flex-col justify-between space-y-8 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-950/20 pointer-events-none" />
            
            <div className="space-y-4 relative z-10">
              <Badge variant="gold" className="text-[10px]">Volunteer Recruitment</Badge>
              <h4 className="text-xl font-black">Join Waziristan Welfare Foundation</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Be the hands and feet on the ground. We actively recruit medical staff, plantation organizers, and BS university tutors to join our mobile camps.
              </p>
            </div>

            <div className="space-y-3.5 relative z-10 pt-4 border-t border-slate-800">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Audited first-aid materials provided</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Flexible hours & regional camps</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Formal volunteering certificate</span>
              </div>
            </div>
          </div>

          {/* Right Column: Active Interactive Form */}
          <div className="md:col-span-8 p-8 md:p-10 space-y-6">
            <div className="space-y-1.5">
              <h4 className="text-lg font-black text-slate-950 flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-emerald-600" />
                Volunteer Application
              </h4>
              <p className="text-xs text-slate-400 font-medium">Please submit your contact info and area of interest to join our next medical camp.</p>
            </div>

            <AnimatePresence mode="wait">
              {vSuccess ? (
                <motion.div 
                  key="v-success-msg"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4 pt-4"
                >
                  <Alert variant="success" icon={<CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />}>
                    <h5 className="font-extrabold text-sm text-emerald-900">Application Submitted Successfully!</h5>
                    <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                      Thank you for offering your skills. Dr. Shamser's team will contact you on WhatsApp or email within 3 operational days with details of our upcoming mountain camp.
                    </p>
                  </Alert>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-xs font-bold"
                    onClick={() => setVSuccess(false)}
                  >
                    Submit Another Application
                  </Button>
                </motion.div>
              ) : (
                <motion.form 
                  key="v-form-panel"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleVolunteerSubmit} 
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input 
                      label="Full Name" 
                      placeholder="Your name" 
                      required 
                      value={vName}
                      onChange={(e: any) => setVName(e.target.value)}
                    />
                    <Input 
                      label="Email Address" 
                      placeholder="Your email" 
                      type="email"
                      required 
                      value={vEmail}
                      onChange={(e: any) => setVEmail(e.target.value)}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input 
                      label="WhatsApp / Phone Number" 
                      placeholder="e.g. +92 300 1234567" 
                      required 
                      value={vPhone}
                      onChange={(e: any) => setVPhone(e.target.value)}
                    />
                    <Select 
                      label="Preferred Area of Work"
                      value={vRole}
                      onChange={(e: any) => setVRole(e.target.value)}
                    >
                      <option value="healthcare">Healthcare mobile clinics</option>
                      <option value="ambulance">Emergency first responder</option>
                      <option value="agriculture">Olive sapling distribution</option>
                      <option value="education">Bright minds BS coaching</option>
                      <option value="administrative">Digital translation & grants</option>
                    </Select>
                  </div>

                  <Textarea 
                    label="Briefly describe your skills & why you want to join" 
                    placeholder="Provide details of any prior nursing, farming, teaching, or administrative experience..." 
                    value={vBio}
                    onChange={(e: any) => setVBio(e.target.value)}
                  />

                  <div className="pt-2">
                    <Button 
                      type="submit" 
                      disabled={vLoading}
                      className="w-full text-xs font-bold py-3 bg-emerald-600 hover:bg-emerald-700"
                    >
                      {vLoading ? 'Submitting Application...' : 'Submit Application'}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 4. FAQ ACCORDION SECTION */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10" id="faq-section">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1.5">
            <HelpCircle className="h-4 w-4" />
            General FAQ
          </span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">Frequently Asked Questions</h3>
          <p className="text-sm text-slate-500">
            Find answers to common questions about our organizational standing, transparent funding allocation, and operational helpline.
          </p>
        </div>

        {/* Expandable Accordion cards */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((faq) => {
            const isOpened = openFaq === faq.id;
            return (
              <div 
                key={`comm-faq-${faq.id}`}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-5 text-left font-bold text-slate-900 hover:text-emerald-600 flex items-center justify-between gap-4 transition-colors"
                >
                  <span className="text-sm sm:text-base leading-snug">{faq.question}</span>
                  {isOpened ? (
                    <ChevronUp className="h-5 w-5 text-emerald-600 shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" />
                  )}
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpened && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-slate-100 bg-slate-50/50"
                    >
                      <p className="px-6 py-5 text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. PARTNER LOGOS & SPONSORS */}
      <section className="bg-slate-50 py-16 border-y border-slate-200" id="partners-sponsors-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Partners Subgrid */}
          <div className="space-y-6">
            <div className="text-center space-y-1">
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Our Strategic Collaborations</span>
              <h4 className="text-base font-extrabold text-slate-800">Affiliated Partner Agencies</h4>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {PARTNERS.map((part, index) => (
                <div 
                  key={`partner-${index}`}
                  className="bg-white border border-slate-200/60 p-5 rounded-2xl flex flex-col items-center justify-center text-center space-y-1.5 shadow-2xs hover:border-emerald-200 transition-colors"
                >
                  <div className="h-10 w-10 bg-emerald-50 rounded-lg text-emerald-800 flex items-center justify-center font-black text-xs">
                    {part.logoText}
                  </div>
                  <h5 className="text-xs font-extrabold text-slate-900 leading-snug">{part.name}</h5>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">{part.category} Affiliation</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-200/60 pt-10 space-y-6">
            <div className="text-center space-y-1">
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Major Philanthropist Networks</span>
              <h4 className="text-base font-extrabold text-slate-800">Our Generous Sponsors</h4>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {SPONSORS.map((spon, index) => (
                <div 
                  key={`sponsor-${index}`}
                  className="bg-white border border-slate-200/60 p-5 rounded-2xl flex flex-col items-center justify-center text-center space-y-1.5 shadow-2xs hover:border-emerald-200 transition-colors"
                >
                  <div className="h-10 w-10 bg-slate-50 text-slate-500 rounded-lg flex items-center justify-center font-black text-xs uppercase">
                    SP
                  </div>
                  <h5 className="text-xs font-extrabold text-slate-900 leading-snug">{spon.name}</h5>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">{spon.location} Donor</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
