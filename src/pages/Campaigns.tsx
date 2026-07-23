import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  ArrowRight, 
  Calendar, 
  MapPin, 
  Clock, 
  Mail, 
  Send, 
  Megaphone, 
  Flame, 
  Sparkles, 
  CheckCircle2, 
  ShieldAlert, 
  Users 
} from 'lucide-react';
import { 
  FOUNDATION_INFO, 
  CAMPAIGNS, 
  EMERGENCY_APPEAL, 
  UPCOMING_EVENTS, 
  DAILY_UPDATES 
} from '../data';
import { Button, Input, Badge, Alert, Card } from '../components/ui';
import { Breadcrumbs } from '../components/ProfessionalUtilities';

interface CampaignsProps {
  onNavigate?: (page: string, params?: any) => void;
}

export default function Campaigns({ onNavigate }: CampaignsProps = {}) {
  const [email, setEmail] = useState('');
  const [newsSuccess, setNewsSuccess] = useState(false);
  const [newsLoading, setNewsLoading] = useState(false);
  const [eventRegId, setEventRegId] = useState<string | null>(null);
  const [eventRegName, setEventRegName] = useState('');
  const [eventRegSuccess, setEventRegSuccess] = useState(false);

  // Newsletter Submit
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setNewsLoading(true);
    setTimeout(() => {
      setNewsLoading(false);
      setNewsSuccess(true);
      setEmail('');
    }, 1200);
  };

  // Event Registration Submit
  const handleEventRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventRegName) return;
    setEventRegSuccess(true);
    setTimeout(() => {
      setEventRegSuccess(false);
      setEventRegId(null);
      setEventRegName('');
    }, 3000);
  };

  return (
    <div className="space-y-3 sm:space-y-4 pb-16 overflow-hidden" id="campaigns-page">
      {/* Compact Page Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-2 sm:pt-3 space-y-1" id="campaigns-header">
        <Breadcrumbs currentPage="campaigns" onNavigate={onNavigate} />
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Campaigns, Events & News
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-normal">
          Stay updated with our on-ground emergency efforts, sustainable local campaigns, community gatherings, and real-time field reports in Waziristan.
        </p>
      </div>

      {/* 1. EMERGENCY APPEAL */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" id="emergency-appeal-block">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative rounded-2xl bg-gradient-to-br from-red-700 via-red-600 to-amber-700 p-4 sm:p-5 md:p-6 lg:p-7 text-white overflow-hidden shadow-lg shadow-red-900/15 border border-red-500/20"
        >
          {/* Animated red flare effect */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Appeal Details */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-red-900/40 border border-white/20 px-3 py-1 text-xs font-black tracking-wider uppercase text-amber-300">
                <Flame className="h-4 w-4 text-amber-300 animate-bounce" />
                {EMERGENCY_APPEAL.urgency}
              </div>
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
                {EMERGENCY_APPEAL.title}
              </h3>
              <p className="text-red-100 text-sm md:text-base leading-relaxed">
                {EMERGENCY_APPEAL.desc}
              </p>
              
              {/* Progress bar info */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs font-bold text-red-100">
                  <span>Emergency Fund Raised: ${EMERGENCY_APPEAL.raised.toLocaleString()}</span>
                  <span>Goal: ${EMERGENCY_APPEAL.goal.toLocaleString()}</span>
                </div>
                <div className="h-3 w-full bg-red-900/50 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(EMERGENCY_APPEAL.raised / EMERGENCY_APPEAL.goal) * 100}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-amber-400 to-amber-300 rounded-full"
                  />
                </div>
                <p className="text-[11px] text-amber-200 font-extrabold tracking-wide uppercase">
                  {((EMERGENCY_APPEAL.raised / EMERGENCY_APPEAL.goal) * 100).toFixed(0)}% Funded — We need ${ (EMERGENCY_APPEAL.goal - EMERGENCY_APPEAL.raised).toLocaleString() } more to meet winter reserve requirements
                </p>
              </div>
            </div>

            {/* Right Column: Secure Action Block */}
            <div className="lg:col-span-5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 p-6 md:p-8 space-y-6 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="block text-xs uppercase font-extrabold tracking-widest text-amber-300">Fast Bank Donation</span>
                <h4 className="text-lg font-bold">Waziristan Welfare Foundation</h4>
                <div className="space-y-3.5 text-xs pt-1">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-red-100">Bank:</span>
                    <span className="font-bold">{FOUNDATION_INFO.bankDetails.bankName}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-red-100">Account No:</span>
                    <span className="font-mono font-bold select-all">{FOUNDATION_INFO.bankDetails.accountNo}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-red-100">IBAN:</span>
                    <span className="font-mono font-bold select-all text-[11px] text-right truncate max-w-[210px]">{FOUNDATION_INFO.bankDetails.iban}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-red-100">Branch:</span>
                    <span className="font-bold">{FOUNDATION_INFO.bankDetails.branch}</span>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <Alert variant="emergency" icon={<ShieldAlert className="h-4.5 w-4.5 text-amber-300 shrink-0" />}>
                  <p className="text-[10px] leading-snug text-white">
                    Our free ambulance operations run 100% on public fuel subsidies. No fees are ever charged.
                  </p>
                </Alert>
              </div>
            </div>

          </div>
        </motion.div>
      </section>

      {/* 2. LATEST CAMPAIGNS (Olive, Medical, Digital Classrooms) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10" id="active-campaigns-section">
        <div className="text-center md:text-left max-w-2xl space-y-2">
          <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">Our Key Targeted Drives</span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">Latest Active Campaigns</h3>
          <p className="text-sm text-slate-500">
            Support targeted projects designed to boost local food safety, restore vital clinic services, and supply computer assets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CAMPAIGNS.map((camp) => {
            const pct = Math.min(100, (camp.raised / camp.goal) * 100);
            return (
              <Card 
                key={`camp-${camp.id}`}
                image={camp.image}
                imageAlt={camp.title}
                imageTag={(
                  <div className={`px-2.5 py-1.5 rounded-xl shadow-lg font-black text-[10px] text-white shrink-0 tracking-wider ${
                    camp.urgency === 'Critical' ? 'bg-red-600' :
                    camp.urgency === 'High' ? 'bg-amber-600' : 'bg-emerald-600'
                  }`}>
                    {camp.urgency} URGENCY
                  </div>
                )}
                glowColor="emerald"
                className="h-full"
              >
                <div className="space-y-4 flex flex-col justify-between h-full">
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{camp.category} Sector</span>
                    <h4 className="text-base font-extrabold text-slate-900 leading-snug line-clamp-2">
                      {camp.title}
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium line-clamp-3">
                      {camp.desc}
                    </p>
                  </div>

                  {/* Progress Indicator */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <div className="flex justify-between text-xs font-bold text-slate-600">
                      <span>Raised: ${camp.raised.toLocaleString()}</span>
                      <span>Goal: ${camp.goal.toLocaleString()}</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-600 rounded-full" 
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold">
                      <span className="text-emerald-700 font-extrabold">{pct.toFixed(0)}% Completed</span>
                      <span>ID: {camp.id}</span>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 3. UPCOMING EVENTS (Medical camp, Olive farm workshop) */}
      <section className="bg-slate-50 py-16 border-y border-slate-200" id="upcoming-events-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">Mark Your Calendars</span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">Upcoming Events</h3>
            <p className="text-sm text-slate-500">
              Join or volunteer at our regional mobile medical clinics and physical agriculture workshops in Waziristan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {UPCOMING_EVENTS.map((ev) => (
              <motion.div 
                key={`event-${ev.id}`}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-emerald-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2 text-emerald-700 text-xs font-black">
                      <Calendar className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                      {ev.date}
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs font-bold">
                      <Clock className="h-4 w-4 text-slate-400 shrink-0" />
                      {ev.time}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-base font-extrabold text-slate-900">{ev.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">{ev.desc}</p>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-600 text-xs font-semibold">
                    <MapPin className="h-4 w-4 text-red-500 shrink-0" />
                    <span className="truncate">{ev.location}</span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between gap-4">
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-100/50 px-2.5 py-1 rounded-lg font-bold">
                    {ev.slots} FREE SLOTS AVAILABLE
                  </span>
                  <Button 
                    variant="primary" 
                    size="sm"
                    className="text-xs font-bold px-4 py-2"
                    onClick={() => setEventRegId(ev.id)}
                  >
                    Register Slot
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Registration Modal Dialog */}
      <AnimatePresence>
        {eventRegId && (
          <div key="event-modal-backdrop" className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div 
              key={`event-modal-content-${eventRegId}`}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl relative space-y-4"
            >
              <h4 className="text-lg font-black text-slate-900">Reserve Your Seat</h4>
              <p className="text-xs text-slate-500">
                You are registering for: <span className="font-extrabold text-slate-800">{UPCOMING_EVENTS.find(e => e.id === eventRegId)?.title}</span>
              </p>

              {eventRegSuccess ? (
                <Alert variant="success" icon={<CheckCircle2 className="h-5 w-5 text-emerald-600" />}>
                  <p className="text-xs font-bold text-emerald-800">Registration Successful! Your ticket slot has been confirmed. A confirmation alert was sent.</p>
                </Alert>
              ) : (
                <form onSubmit={handleEventRegister} className="space-y-3.5">
                  <Input 
                    label="Your Name" 
                    placeholder="Enter your name" 
                    required 
                    value={eventRegName}
                    onChange={(e: any) => setEventRegName(e.target.value)}
                  />
                  <Input 
                    label="Contact Phone / WhatsApp" 
                    placeholder="e.g. +92 300 1234567" 
                    required 
                    type="tel"
                  />
                  <div className="flex gap-3 pt-2">
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="w-full text-xs font-bold"
                      onClick={() => setEventRegId(null)}
                    >
                      Cancel
                    </Button>
                    <Button 
                      type="submit" 
                      className="w-full text-xs font-bold bg-emerald-600 hover:bg-emerald-700"
                    >
                      Confirm Seat
                    </Button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. LATEST NEWS (Logs and micro-updates) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10" id="latest-news-section">
        <div className="text-center md:text-left max-w-2xl space-y-2">
          <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">Ground Activities</span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">Latest Verified News</h3>
          <p className="text-sm text-slate-500">
            Chronological, audited press reports about our direct humanitarian impact activities, distribution camps, and critical transits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DAILY_UPDATES.slice(0, 3).map((upd) => (
            <div 
              key={`camp-upd-${upd.id}`}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between group hover:border-emerald-200 hover:shadow-md transition-all duration-200"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                  <img 
                    src={upd.image} 
                    alt={upd.title} 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded">
                    {upd.serviceType}
                  </span>
                </div>
                
                <div className="p-5 space-y-3.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-bold">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-emerald-600" />
                      {upd.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                      {upd.location}
                    </span>
                  </div>
                  
                  <h4 className="text-sm font-bold text-slate-950 group-hover:text-emerald-600 transition-colors line-clamp-2">
                    {upd.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium line-clamp-3">
                    {upd.shortDesc}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-between">
                <span>Verification ID: {upd.id}</span>
                <span className="text-emerald-600">AUDIT CLEAR</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. NEWSLETTER (Subscription) */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl bg-slate-900 text-white p-8 md:p-12 relative overflow-hidden shadow-xl border border-slate-800 text-center space-y-6"
        >
          {/* Subtle green decoration */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-600/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="max-w-xl mx-auto space-y-3">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Mail className="h-5.5 w-5.5" />
            </div>
            <h3 className="text-xl md:text-2xl font-black text-white">Subscribe to Our Newsletter</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Receive audited quarterly reports, success stories, and urgent emergency relief notifications directly in your inbox. No spam, ever.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            {newsSuccess ? (
              <motion.div 
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl text-xs font-bold flex items-center gap-2 justify-center"
              >
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                Thank you! You are now subscribed to WWF quarterly dispatches.
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  required 
                  disabled={newsLoading}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs bg-slate-800 border border-slate-700 focus:border-emerald-500 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none transition-all"
                />
                <button
                  type="submit"
                  disabled={newsLoading}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl px-5 py-3 text-xs shrink-0 flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
                >
                  {newsLoading ? 'Subscribing...' : 'Subscribe'}
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
            <p className="text-[10px] text-slate-500 mt-3 font-semibold">
              By subscribing, you agree to receive digital dispatches. Opt-out anytime with 1-click.
            </p>
          </div>
        </motion.div>
      </section>

    </div>
  );
}
