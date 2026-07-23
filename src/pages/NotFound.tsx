import React from 'react';
import { motion } from 'motion/react';
import { AlertCircle, Home, Heart, ShieldAlert, PhoneCall, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui';

interface NotFoundProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function NotFound({ onNavigate }: NotFoundProps) {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 bg-slate-50/50" id="notfound-page">
      <div className="max-w-2xl w-full text-center space-y-10">
        
        {/* Animated Visual Accent */}
        <div className="relative flex justify-center">
          <div className="absolute top-0 w-44 h-44 bg-red-100 rounded-full blur-3xl opacity-60 animate-pulse" />
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="relative h-24 w-24 rounded-3xl bg-red-50 text-red-600 border border-red-200/50 flex items-center justify-center shadow-md shadow-red-100"
          >
            <AlertCircle className="h-12 w-12 stroke-[1.5]" />
          </motion.div>
        </div>

        {/* Dynamic Headers */}
        <div className="space-y-3">
          <span className="text-red-600 text-xs font-bold uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full border border-red-100">
            ERROR 404 — SECTION UNRESOLVED
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Page Not Found or Under Relocation
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-lg mx-auto leading-relaxed">
            The humanitarian module or news dispatch you requested is not available at this link. It might have been updated or archived for transparency compliance.
          </p>
        </div>

        {/* Primary and secondary navigation choices */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm max-w-lg mx-auto space-y-5">
          <span className="block text-xs uppercase font-extrabold tracking-widest text-slate-400">Useful Humanitarian Links</span>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 p-3 text-left rounded-xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all group font-semibold text-xs text-slate-800"
            >
              <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Home className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <span className="block font-bold">Homepage</span>
                <span className="text-[10px] text-slate-400 font-medium">Back to main overview</span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('campaigns')}
              className="flex items-center gap-3 p-3 text-left rounded-xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all group font-semibold text-xs text-slate-800"
            >
              <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Heart className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <span className="block font-bold">Campaigns & Events</span>
                <span className="text-[10px] text-slate-400 font-medium">Help families in need</span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('ambulance-services')}
              className="flex items-center gap-3 p-3 text-left rounded-xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all group font-semibold text-xs text-slate-800"
            >
              <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <ShieldAlert className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <span className="block font-bold">Ambulance Fleet</span>
                <span className="text-[10px] text-slate-400 font-medium">Free medical transport logs</span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className="flex items-center gap-3 p-3 text-left rounded-xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all group font-semibold text-xs text-slate-800"
            >
              <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <PhoneCall className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <span className="block font-bold">Active Helpline</span>
                <span className="text-[10px] text-slate-400 font-medium">Talk to field managers</span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="outline"
            className="text-xs font-bold"
            onClick={() => window.history.back()}
          >
            Go to Previous Page
          </Button>
          <Button
            variant="primary"
            className="text-xs font-bold bg-emerald-600 hover:bg-emerald-700"
            onClick={() => onNavigate('home')}
          >
            Return to Homepage
          </Button>
        </div>

      </div>
    </div>
  );
}
