import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from 'recharts';
import { 
  Award, 
  FileText, 
  Calendar, 
  TrendingUp, 
  Download, 
  CheckCircle, 
  History, 
  ShieldCheck, 
  Activity, 
  Tractor, 
  BookOpen, 
  Heart 
} from 'lucide-react';
import { 
  TIMELINE_EVENTS, 
  AWARDS_RECOGNITION, 
  REPORTS_DOWNLOADS, 
  FOUNDATION_INFO 
} from '../data';
import { Alert, Badge, Button, Card } from '../components/ui';
import { Breadcrumbs } from '../components/ProfessionalUtilities';

interface ImpactProps {
  onNavigate?: (page: string, params?: any) => void;
}

// 1. Dashboard Chart Datasets
const patientCommuteData = [
  { month: 'Jan', sararogha: 22, shawal: 12, makeen: 35 },
  { month: 'Feb', sararogha: 25, shawal: 15, makeen: 38 },
  { month: 'Mar', sararogha: 31, shawal: 18, makeen: 42 },
  { month: 'Apr', sararogha: 28, shawal: 22, makeen: 45 },
  { month: 'May', sararogha: 35, shawal: 25, makeen: 51 },
  { month: 'Jun', sararogha: 42, shawal: 31, makeen: 56 },
  { month: 'Jul', sararogha: 45, shawal: 34, makeen: 60 }
];

const annualImpactStats = [
  { year: '2021', scholarships: 8, olivesDistributed: 1500, patientsSaved: 680 },
  { year: '2022', scholarships: 12, olivesDistributed: 4200, patientsSaved: 1250 },
  { year: '2023', scholarships: 15, olivesDistributed: 7500, patientsSaved: 1980 },
  { year: '2024', scholarships: 20, olivesDistributed: 11000, patientsSaved: 2740 },
  { year: '2025', scholarships: 25, olivesDistributed: 15000, patientsSaved: 3410 }
];

export default function Impact({ onNavigate }: ImpactProps = {}) {
  const [activeTab, setActiveTab] = useState<'healthcare' | 'agriculture' | 'education'>('healthcare');
  const [downloadId, setDownloadId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  // Simulated PDF Downloader
  const triggerDownload = (reportId: string, title: string) => {
    setDownloadId(reportId);
    setDownloadProgress(0);
    setDownloadSuccess(null);
    
    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDownloadId(null);
            setDownloadSuccess(title);
            setTimeout(() => setDownloadSuccess(null), 3000);
          }, 400);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  return (
    <div className="space-y-3 sm:space-y-4 pb-16 overflow-hidden" id="impact-page">
      {/* Compact Page Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-2 sm:pt-3 space-y-1" id="impact-header">
        <Breadcrumbs currentPage="impact" onNavigate={onNavigate} />
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Impact Dashboard & Compliance
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-normal">
          We hold ourselves to strict standards of financial accountability. View live data charts of on-ground deliveries, historical achievements, and download compliance audit reports.
        </p>
      </div>

      {/* 1. IMPACT DASHBOARD SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4" id="interactive-dashboard">
        
        {/* Metric Overview cards (No nested cards, clean whitespace grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-2xs space-y-1 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Patients Transported</span>
              <Activity className="h-5 w-5 text-red-500 shrink-0" />
            </div>
            <p className="text-3xl font-black text-slate-900">3,410+</p>
            <p className="text-xs text-slate-500">24/7 free 4x4 mountain rescue transits</p>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs space-y-2 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Olive Trees Distributed</span>
              <Tractor className="h-5 w-5 text-emerald-600 shrink-0" />
            </div>
            <p className="text-3xl font-black text-slate-900">15,000+</p>
            <p className="text-xs text-slate-500">Cultivated across North & South valleys</p>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs space-y-2 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Scholarships Awarded</span>
              <BookOpen className="h-5 w-5 text-blue-600 shrink-0" />
            </div>
            <p className="text-3xl font-black text-slate-900">25 BS Degrees</p>
            <p className="text-xs text-slate-500">Fully funded higher-education scholarship grants</p>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs space-y-2 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Audit Integrity</span>
              <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
            </div>
            <p className="text-3xl font-black text-emerald-700">100%</p>
            <p className="text-xs text-slate-500">Strict local council audit & compliance record</p>
          </div>
        </div>

        {/* Dashboard Visualization Container */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-emerald-600" />
                Operational Impact Trends
              </h3>
              <p className="text-xs text-slate-500 font-medium">Select a focus area to toggle real-time database projections.</p>
            </div>
            
            {/* Interactive Tabs */}
            <div className="flex gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-200/50 self-start">
              <button
                onClick={() => setActiveTab('healthcare')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  activeTab === 'healthcare' 
                    ? 'bg-emerald-600 text-white shadow-xs' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Healthcare (Ambulance logs)
              </button>
              <button
                onClick={() => setActiveTab('agriculture')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  activeTab === 'agriculture' 
                    ? 'bg-emerald-600 text-white shadow-xs' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Agriculture (Olives)
              </button>
              <button
                onClick={() => setActiveTab('education')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  activeTab === 'education' 
                    ? 'bg-emerald-600 text-white shadow-xs' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Education (Scholarships)
              </button>
            </div>
          </div>

          {/* Render Active Chart inside Responsive Container */}
          <div className="w-full h-[320px] pt-2">
            {activeTab === 'healthcare' && (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={patientCommuteData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSararogha" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorShawal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorMakeen" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
                  <Legend verticalAlign="top" height={36} iconType="circle" />
                  <Area type="monotone" name="Tehsil Sararogha" dataKey="sararogha" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSararogha)" />
                  <Area type="monotone" name="Tehsil Shawal" dataKey="shawal" stroke="#f59e0b" strokeWidth={2.5} fillOpacity={1} fill="url(#colorShawal)" />
                  <Area type="monotone" name="Tehsil Makeen" dataKey="makeen" stroke="#3b82f6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorMakeen)" />
                </AreaChart>
              </ResponsiveContainer>
            )}

            {activeTab === 'agriculture' && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={annualImpactStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                  <Legend verticalAlign="top" height={36} iconType="circle" />
                  <Bar name="Olive saplings planted" dataKey="olivesDistributed" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            )}

            {activeTab === 'education' && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={annualImpactStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                  <Legend verticalAlign="top" height={36} iconType="circle" />
                  <Bar name="BS University Scholarship Grants" dataKey="scholarships" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
          
          <Alert variant="info" icon={<ShieldCheck className="h-4.5 w-4.5 text-emerald-600 shrink-0" />}>
            <p className="text-xs font-semibold leading-relaxed text-slate-700">
              Database Sync Status: <span className="text-emerald-700 font-extrabold uppercase">Audited July 2026</span>. All visual counters match official physical receipts submitted to the District Welfare Coordination Office in North and South Waziristan.
            </p>
          </Alert>
        </div>
      </section>

      {/* 2. TIMELINE SECTION (History and milestones) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10" id="historical-timeline">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1.5">
            <History className="h-4 w-4" />
            Historical Progress
          </span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">Our Timeline of Resiliency</h3>
          <p className="text-sm text-slate-500">
            A retrospective review of how Waziristan Welfare Foundation grew from a single response ambulance to a comprehensive tribal welfare coalition.
          </p>
        </div>

        {/* Vertical Stepper Timeline */}
        <div className="relative max-w-3xl mx-auto pl-6 sm:pl-8 border-l border-slate-200 py-4 space-y-10">
          {TIMELINE_EVENTS.map((evt, index) => (
            <motion.div 
              key={`impact-timeline-${index}`}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative space-y-1.5"
            >
              {/* Timeline bubble */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-6 w-6 rounded-full bg-white border-2 border-emerald-600 flex items-center justify-center z-10 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
              </div>
              
              <div className="flex items-center gap-2.5">
                <span className="text-sm font-black text-emerald-700 bg-emerald-50 border border-emerald-100/50 px-2.5 py-0.5 rounded-lg">
                  {evt.year}
                </span>
                <h4 className="text-base font-extrabold text-slate-900">{evt.title}</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                {evt.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. AWARDS & RECOGNITION */}
      <section className="bg-slate-50 py-16 border-y border-slate-200" id="awards-recognition">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">Official Standing</span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">Awards & Recognition</h3>
            <p className="text-sm text-slate-500">
              Acknowledged by local authorities and national agrarian agencies for fast rescue times, crop integrity, and transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {AWARDS_RECOGNITION.map((awd, idx) => (
              <motion.div 
                key={`impact-award-${idx}`}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-200 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <Award className="h-5.5 w-5.5" />
                  </div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">{awd.year} — {awd.issuer}</span>
                  <h4 className="text-base font-extrabold text-slate-950 leading-snug">{awd.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">{awd.desc}</p>
                </div>
                <div className="pt-2 border-t border-slate-50 text-[10px] text-emerald-600 font-extrabold tracking-wider uppercase">
                  VERIFIED PDMA REGISTERED STATUS
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ANNUAL REPORTS & DOWNLOADS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10" id="documents-downloads">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-emerald-600 text-xs font-bold uppercase tracking-widest">Compliance Documents</span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900">Downloads & Reports</h3>
          <p className="text-sm text-slate-500">
            Access our fully audited financial ledger logs, agricultural manuals, first-aid procedures, and public brochures.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REPORTS_DOWNLOADS.map((doc) => (
            <div 
              key={`impact-doc-${doc.id}`}
              className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] bg-slate-100 border border-slate-200 text-slate-500 font-extrabold uppercase px-2 py-0.5 rounded">
                    {doc.category}
                  </span>
                  <Badge variant="outline" className="text-[9px] px-2 py-0.5 font-mono">{doc.fileType}</Badge>
                </div>
                
                <h4 className="text-sm font-bold text-slate-950 leading-snug line-clamp-2">
                  {doc.title}
                </h4>
                
                <p className="text-[11px] text-slate-400 font-bold">
                  File Size: {doc.fileSize} • {doc.downloads.toLocaleString()} Downloads
                </p>
              </div>

              <div className="pt-2">
                {downloadId === doc.id ? (
                  <div className="space-y-2 pt-1">
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${downloadProgress}%` }} />
                    </div>
                    <span className="block text-[10px] text-slate-400 font-bold text-center">Simulating Download: {downloadProgress}%</span>
                  </div>
                ) : (
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="w-full text-xs font-bold flex items-center justify-center gap-1.5 bg-slate-50 hover:bg-emerald-600 hover:text-white"
                    onClick={() => triggerDownload(doc.id, doc.title)}
                    icon={<Download className="h-3.5 w-3.5" />}
                  >
                    Download Doc
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Global Download Success Trigger Notification Banner */}
        <AnimatePresence>
          {downloadSuccess && (
            <motion.div 
              key={`download-alert-${downloadSuccess}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="max-w-md mx-auto pt-2"
            >
              <Alert variant="success" icon={<CheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />}>
                <p className="text-xs font-bold text-emerald-800">
                  Downloaded successfully: <span className="font-black text-slate-900">"{downloadSuccess}"</span>. Local file save triggered.
                </p>
              </Alert>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

    </div>
  );
}
