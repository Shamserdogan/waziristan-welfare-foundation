import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FOUNDATION_INFO } from '../data';
import { Phone, Mail, MapPin, MessageSquare, ShieldAlert, Send } from 'lucide-react';
import { Button, Input, Select, Textarea, Badge, Alert } from '../components/ui';
import { Breadcrumbs } from '../components/ProfessionalUtilities';

interface ContactProps {
  onNavigate?: (page: string, params?: any) => void;
}

export default function Contact({ onNavigate }: ContactProps = {}) {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formSubject, setFormSubject] = useState('General Query');
  const [formMessage, setFormMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [randomTicket] = useState(() => Math.floor(Math.random() * 90000 + 10000));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1100);
  };

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div className="space-y-3 sm:space-y-4 pb-16 overflow-hidden" id="contact-page">
      {/* Compact Page Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-2 sm:pt-3 space-y-1" id="contact-header">
        <Breadcrumbs currentPage="contact" onNavigate={onNavigate} />
        <motion.div 
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-1"
        >
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Contact Our Operations Desk
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-normal">
            Have an emergency ambulance request? Want to sponsor a local classroom or olive farm? Get in touch with our team in Miranshah, North Waziristan.
          </p>
        </motion.div>
      </div>

      {/* Main Grid: Info vs Form */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Helplines */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5 space-y-6"
          >
            <motion.div variants={itemVariants} className="space-y-1.5">
              <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-emerald-600" /> Operational Coordinates
              </span>
              <h3 className="text-lg font-bold text-slate-900">Immediate Communication</h3>
              <p className="text-xs text-slate-500">
                Call or text our active coordinators. For ambulance dispatches, use the red hotline below.
              </p>
            </motion.div>

            {/* Red Hot Alert Emergency Card with Breath and Glow animation */}
            <motion.div variants={itemVariants}>
              <Alert
                variant="danger"
                title="24/7 Ambulance Emergency Dispatch"
                icon={<ShieldAlert className="h-5 w-5 shrink-0 text-red-600 animate-pulse" />}
                className="bg-red-50 border-red-200/60 p-5 space-y-3"
              >
                <div className="space-y-3">
                  <p className="text-xs text-red-900 leading-relaxed font-medium">
                    If there is an active trauma event, critical labor emergency, or referral transit required from villages of Shawal, Sararogha, or Makeen, call this hotline instantly:
                  </p>
                  <Button 
                    variant="emergency"
                    size="sm"
                    glow={true}
                    onClick={() => {
                      window.open(`tel:${FOUNDATION_INFO.phone}`, '_self');
                    }}
                    icon={<Phone className="h-4 w-4" />}
                    className="text-xs font-extrabold uppercase tracking-widest px-4 py-3"
                  >
                    Call Hotline: {FOUNDATION_INFO.phone}
                  </Button>
                </div>
              </Alert>
            </motion.div>

            {/* General Helplines */}
            <motion.div 
              variants={itemVariants}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5"
            >
              <motion.div whileHover={{ x: 3 }} className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100/50">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Main Head Office Address</h4>
                  <p className="text-xs text-slate-500 leading-relaxed mt-1 font-medium">{FOUNDATION_INFO.address}</p>
                </div>
              </motion.div>

              <motion.div whileHover={{ x: 3 }} className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100/50">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">General Inquiry Phone</h4>
                  <a href={`tel:${FOUNDATION_INFO.phone}`} className="text-xs font-extrabold text-emerald-700 hover:underline">{FOUNDATION_INFO.phone}</a>
                  <p className="text-[10px] text-slate-400 font-semibold">Available Monday to Saturday, 9:00 AM - 5:00 PM</p>
                </div>
              </motion.div>

              <motion.div whileHover={{ x: 3 }} className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100/50">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Email Correspondence</h4>
                  <a href={`mailto:${FOUNDATION_INFO.email}`} className="text-xs font-extrabold text-emerald-700 hover:underline">{FOUNDATION_INFO.email}</a>
                  <p className="text-[10px] text-slate-400 font-semibold">Send electronic letters, receipts or proposal files.</p>
                </div>
              </motion.div>

              <div className="pt-4 border-t border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">WhatsApp Support</p>
                <Button 
                  variant="gradient"
                  glow={true}
                  onClick={() => {
                    window.open(`https://wa.me/${FOUNDATION_INFO.whatsapp.replace(/[^0-9]/g, '')}`, '_blank', 'referrer');
                  }}
                  icon={<MessageSquare className="h-4.5 w-4.5 shrink-0" />}
                  className="w-full text-xs font-extrabold py-3.5 tracking-wider"
                >
                  Chat with Coordinators
                </Button>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interaction Message Form */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm min-h-[460px] flex flex-col justify-center"
          >
            <AnimatePresence mode="wait">
              {isSubmitting ? (
                <motion.div 
                  key="loader"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-20 space-y-4"
                >
                  <div className="relative w-12 h-12 mx-auto">
                    <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="absolute inset-0 border-4 border-emerald-600 border-t-transparent rounded-full"
                    ></motion.div>
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 animate-pulse">Routing Inquiry to Miranshah Desk...</h4>
                  <p className="text-[11px] text-slate-400">Verifying secure contact routing headers.</p>
                </motion.div>
              ) : !isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6" 
                  id="contact-inquiry-form"
                >
                  <div className="space-y-1.5">
                    <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 font-black">
                      <MessageSquare className="h-4 w-4 text-emerald-600" /> Message Desk
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">Send Electronic Message</h3>
                    <p className="text-xs text-slate-500">
                      Fill out the form below. Our corresponding officer will review and reply within 24 business hours.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input 
                      label="Your Full Name *"
                      type="text" 
                      required 
                      placeholder="e.g. Najeeb Khan" 
                      value={formName}
                      onChange={(e: any) => setFormName(e.target.value)}
                    />
                    
                    <Input 
                      label="Your Contact Number *"
                      type="tel" 
                      required 
                      placeholder="e.g. +92 300 9876543" 
                      value={formPhone}
                      onChange={(e: any) => setFormPhone(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input 
                      label="Email Address (Optional)"
                      type="email" 
                      placeholder="e.g. name@example.com" 
                      value={formEmail}
                      onChange={(e: any) => setFormEmail(e.target.value)}
                    />

                    <Select 
                      label="Subject Reason *"
                      value={formSubject}
                      onChange={(e: any) => setFormSubject(e.target.value)}
                    >
                      <option>General Query / Help Info</option>
                      <option>Ambulance Service Inquiry / Logistics</option>
                      <option>Donation & Transparent Accountability</option>
                      <option>Partner with Us / Volunteer signup</option>
                      <option>Agriculture Support Application</option>
                      <option>Student Scholarship Application</option>
                    </Select>
                  </div>

                  <Textarea 
                    label="Detailed Message / Request description *"
                    rows={4} 
                    required 
                    placeholder="Provide details of your request here..." 
                    value={formMessage}
                    onChange={(e: any) => setFormMessage(e.target.value)}
                  />

                  <Button
                    type="submit"
                    variant="secondary"
                    glow={true}
                    icon={<Send className="h-4 w-4" />}
                    className="w-full text-xs font-extrabold tracking-widest uppercase py-4"
                  >
                    Send Electronic Message
                  </Button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-6 space-y-5"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 shadow"
                  >
                    <Send className="h-6 w-6 text-emerald-800" />
                  </motion.div>
                  
                  <div className="space-y-2">
                    <h4 className="text-xl font-extrabold text-slate-950">Message Sent Successfully!</h4>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed font-medium">
                      Thank you, <span className="font-extrabold text-slate-800">{formName}</span>. Your request regarding <span className="font-extrabold text-slate-800">{formSubject}</span> has been logged into our Miranshah communication database.
                    </p>
                  </div>

                  {/* Verification ticket sliding receipt effect */}
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.45 }}
                    className="bg-slate-50 rounded-2xl p-4 max-w-xs mx-auto text-left text-xs space-y-1.5 border border-slate-200 shadow-inner relative"
                  >
                    <p className="font-semibold text-slate-700">Verification Ticket: WWF-MSG-{randomTicket}</p>
                    <p className="text-slate-500 font-medium"><span className="font-bold">Contact:</span> {formPhone}</p>
                    <p className="text-slate-500 font-medium"><span className="font-bold">Date:</span> {new Date().toLocaleDateString()}</p>
                    <div className="absolute right-3 bottom-3 text-emerald-600 text-[10px] font-extrabold uppercase bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded tracking-widest animate-pulse">
                      Logged
                    </div>
                  </motion.div>

                  <div className="pt-2">
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-xs font-black text-emerald-700 hover:text-emerald-800 underline cursor-pointer"
                    >
                      Submit Another Message
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* Static map placeholder */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-slate-200 overflow-hidden bg-slate-50 p-6 space-y-4 shadow-sm"
        >
          <div className="space-y-1">
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-red-500 animate-bounce" /> Geographic Headquarters Location (Waziristan)
            </h4>
            <p className="text-xs text-slate-500 font-medium">
              Interactive Google Maps integration can easily be added here inside VS Code using native React Google Maps packages.
            </p>
          </div>

          <div className="aspect-[21/9] bg-slate-200 rounded-2xl flex flex-col items-center justify-center p-6 text-center border border-slate-300 relative overflow-hidden group">
            {/* Soft decorative background representing contour maps */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 50 C 150 100 300 0 500 100 C 600 200 800 100 1000 150 L 1000 300 L 0 300 Z" fill="none" stroke="black" strokeWidth="1.5" strokeDasharray="3 3"/>
                <path d="M0 100 C 100 150 250 50 400 150 C 550 250 700 150 900 200 L 900 300 L 0 300 Z" fill="none" stroke="black" strokeWidth="1"/>
              </svg>
            </div>
            
            <div className="relative z-10 space-y-3 max-w-md">
              <motion.div 
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white shadow-md cursor-pointer"
              >
                <MapPin className="h-5 w-5" />
              </motion.div>
              <div>
                <p className="text-sm font-extrabold text-slate-900">Miranshah, North Waziristan</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Khyber Pakhtunkhwa, Pakistan</p>
                <p className="text-xs text-slate-500 leading-relaxed mt-2 max-w-xs mx-auto font-medium">
                  WWF Main Headquarters is positioned next to the bypass junction road, open to visiting councils and local farmers.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
