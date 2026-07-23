import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_DAILY_RECORDS, DailyAmbulanceRecord } from '../recordsData';
import { ArrowLeft, Phone, Calendar, MapPin, User, ShieldAlert, PlusCircle, FileText } from 'lucide-react';
import { Button, Input, Textarea, Badge, Alert } from '../../../../components/ui';
import { Breadcrumbs } from '../../../../components/ProfessionalUtilities';

interface MakeenAmbulanceProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function MakeenAmbulance({ onNavigate }: MakeenAmbulanceProps) {
  // Local state with localStorage support for updates
  const [records, setRecords] = useState<DailyAmbulanceRecord[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Form Fields
  const [patientName, setPatientName] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [pickupLocation, setPickupLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [description, setDescription] = useState('');
  const [image] = useState('https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&q=80&w=600');

  useEffect(() => {
    const stored = localStorage.getItem('wwf_ambulance_records');
    if (stored) {
      setRecords(JSON.parse(stored));
    } else {
      setRecords(INITIAL_DAILY_RECORDS);
      localStorage.setItem('wwf_ambulance_records', JSON.stringify(INITIAL_DAILY_RECORDS));
    }
  }, []);

  const handleAddRecord = (e: FormEvent) => {
    e.preventDefault();
    if (!patientName || !pickupLocation || !destination || !description) return;

    const newRecord: DailyAmbulanceRecord = {
      id: `rec-${Date.now()}`,
      patientName,
      date,
      pickupLocation,
      destination,
      ambulanceName: "Tehsil Makeen Ambulance Service",
      description,
      image
    };

    const updated = [newRecord, ...records];
    setRecords(updated);
    localStorage.setItem('wwf_ambulance_records', JSON.stringify(updated));

    // Reset Form
    setPatientName('');
    setPickupLocation('');
    setDestination('');
    setDescription('');
    setShowAddForm(false);
    setSuccessMessage('Daily record added successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Filter records for Makeen
  const makeenRecords = records.filter(r => 
    r.ambulanceName.toLowerCase().includes('makeen')
  );

  return (
    <div className="space-y-3 sm:space-y-4 pb-16 overflow-hidden" id="makeen-ambulance-page">
      {/* Compact Page Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-2 sm:pt-3 space-y-1.5" id="makeen-hero">
        <div className="flex items-center justify-between sm:justify-center relative">
          <div className="sm:absolute sm:left-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate('ambulance-services')}
              icon={<ArrowLeft className="h-3.5 w-3.5" />}
              className="text-xs font-extrabold cursor-pointer py-1 px-2.5"
            >
              Back
            </Button>
          </div>
          <Breadcrumbs currentPage="makeen-ambulance" currentParams={{ ambulanceId: 'makeen' }} onNavigate={onNavigate} />
        </div>

        <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Tehsil Makeen Ambulance Service
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-normal">
          A high-frequency emergency fleet strategically positioned in Makeen to bridge critical transportation delays, linking local populations directly to major division medical wings.
        </p>
      </div>

      {/* Ambulance details, image, location & contact */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Image and Location */}
          <div className="lg:col-span-7 space-y-8">
            {/* Main Image */}
            <div className="aspect-[16/10] bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 shadow-md group relative">
              <img 
  src="/images/makeen-ambulance.jpeg" 
  alt="Tehsil Makeen Ambulance" 
  className="h-full w-full object-cover transition-transform duration-750 ease-out group-hover:scale-105"
  referrerPolicy="no-referrer"
/>
              <span className="absolute bottom-3 left-3 bg-slate-950/80 text-white text-xs font-mono px-3 py-1.5 rounded-lg font-bold border border-white/10">
                Vehicle ID: WWF-AMB-03
              </span>
            </div>

            {/* Service Location and Coverage area */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
              <h3 className="text-base font-bold text-slate-950 flex items-center gap-1.5">
                <MapPin className="h-5 w-5 text-emerald-600" /> Operational Service Location
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Operating directly from Makeen Town, our central unit provides seamless high-speed transits along the major road arterials, serving both local marketplaces and remote mountain residential valleys.
              </p>
              
              <div className="space-y-3 pt-2">
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Active Patrol Sectors</p>
                <div className="flex flex-wrap gap-2">
                  {["Makeen Town Center", "Ladha Mountain Outpost", "Shakai Meadows", "Kaniguram Valley", "Wana Bypass Road"].map((area, i) => (
                    <span 
                      key={`makeen-area-${i}`}
                      className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 text-slate-700 text-xs px-3 py-1.5 rounded-xl font-bold"
                    >
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Service Details & Onboard Capability */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
              <h3 className="text-base font-extrabold text-slate-950">Emergency Unit Capabilities</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Equipped with advanced primary trauma management machinery and long-transit patient comfort systems:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="space-y-1 text-xs">
                  <p className="font-extrabold text-slate-950">Mechanical Adaptation</p>
                  <p className="text-slate-500 font-medium">Enhanced chassis design with high-capacity alternator, dual air conditioning and cabin warming systems, front fog beacons, and heavy duty towing winches.</p>
                </div>
                <div className="space-y-1 text-xs">
                  <p className="font-extrabold text-slate-950">Medical Equipment</p>
                  <p className="text-slate-500 font-medium">Advanced automatic blood pressure and vital monitors, high-output medical oxygen supply lines, full trauma scoop-stretcher, automatic external defibrillator (AED).</p>
                </div>
                <div className="space-y-1 text-xs">
                  <p className="font-extrabold text-slate-950">Satellite Communication</p>
                  <p className="text-slate-500 font-medium">Intercom base station and GPS location beacon transponder mapping active routes to direct rescue logs live to base operations.</p>
                </div>
                <div className="space-y-1 text-xs">
                  <p className="font-extrabold text-slate-950">Staff Training</p>
                  <p className="text-slate-500 font-medium">Paramedic specialists trained in handling advanced cardiac life support, burn stabilization protocols, and multi-casualty triage management.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Emergency Contact Placeholder & Stats */}
          <div className="lg:col-span-5 space-y-6">
            {/* Emergency Contact Card */}
            <Alert
              variant="danger"
              title="Emergency Dispatch Desk"
              icon={<ShieldAlert className="h-5 w-5 animate-pulse shrink-0 text-red-600" />}
              className="bg-red-50 border-red-200 p-6 space-y-4 shadow-sm"
            >
              <div className="space-y-4">
                <p className="text-xs text-red-900/85 leading-relaxed font-medium">
                  To request immediate free ambulance dispatch in Makeen, Ladha, Shakai, or neighboring villages, call our dedicated line or contact the on-duty driver directly.
                </p>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-red-100">
                    <User className="h-5 w-5 text-red-600 shrink-0" />
                    <div>
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">On-Duty Coordinator</p>
                      <p className="text-xs font-black text-slate-800">Sher Ali Wazir (Chief Driver)</p>
                    </div>
                  </div>

                  <Button 
                    variant="emergency"
                    size="sm"
                    glow={true}
                    onClick={() => {
                      window.open('tel:+923009876543', '_self');
                    }}
                    icon={<Phone className="h-4 w-4" />}
                    className="w-full text-xs font-extrabold uppercase tracking-widest py-3.5"
                  >
                    Call Hotline: +92 300 9876543
                  </Button>
                </div>
              </div>
            </Alert>

            {/* Quick Stats list */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Active Performance Logs</h3>
              <div className="space-y-3.5 text-xs">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <span className="text-slate-500 font-medium">Trips Completed (Month):</span>
                  <span className="font-extrabold text-slate-900">56 Transits</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <span className="text-slate-500 font-medium">Total Lives Assisted:</span>
                  <span className="font-extrabold text-slate-900">1,450 Patients</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <span className="text-slate-500 font-medium">Avg Regional Response:</span>
                  <span className="font-extrabold text-emerald-600">15 Minutes</span>
                </div>
                <div className="flex items-center justify-between pb-1">
                  <span className="text-slate-500 font-medium">Active Operational Status:</span>
                  <Badge variant="success" pulse={true}>Available 24/7</Badge>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Daily Ambulance Records Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border-t border-slate-200 pt-12 space-y-8" id="makeen-records">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-950 flex items-center gap-2">
              <FileText className="h-5 w-5 text-emerald-600" /> Daily Ambulance Records
            </h3>
            <p className="text-xs text-slate-500">
              Logged history of medical transits and emergency runs conducted by the Makeen unit.
            </p>
          </div>

          <Button
            onClick={() => setShowAddForm(!showAddForm)}
            variant="gradient"
            glow={true}
            icon={<PlusCircle className="h-4 w-4" />}
            className="text-xs font-extrabold uppercase py-3 px-5 tracking-wider"
          >
            {showAddForm ? 'Close Record Form' : 'Update Daily Log'}
          </Button>
        </div>

        {/* Dynamic Add Form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              key="makeen-add-form"
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              className="overflow-hidden bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 max-w-2xl shadow-inner"
            >
              <form onSubmit={handleAddRecord} className="space-y-5">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-2">
                  Create New Ambulance Transit Record
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input 
                    label="Patient Name *"
                    type="text" 
                    required 
                    placeholder="e.g. Zia-ur-Rehman" 
                    value={patientName}
                    onChange={(e: any) => setPatientName(e.target.value)}
                  />
                  
                  <Input 
                    label="Transit Date *"
                    type="date" 
                    required 
                    value={date}
                    onChange={(e: any) => setDate(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input 
                    label="Pickup Location *"
                    type="text" 
                    required 
                    placeholder="e.g. Makeen Market, Makeen" 
                    value={pickupLocation}
                    onChange={(e: any) => setPickupLocation(e.target.value)}
                  />
                  
                  <Input 
                    label="Destination *"
                    type="text" 
                    required 
                    placeholder="e.g. Burn Care Center Peshawar" 
                    value={destination}
                    onChange={(e: any) => setDestination(e.target.value)}
                  />
                </div>

                <Textarea 
                  label="Description & Paramedic Notes *"
                  rows={3} 
                  required 
                  placeholder="Enter patient condition, treatment given on board and transit outcome..." 
                  value={description}
                  onChange={(e: any) => setDescription(e.target.value)}
                />

                <Button
                  type="submit"
                  variant="secondary"
                  className="w-full text-xs font-black py-3.5 uppercase tracking-widest cursor-pointer"
                >
                  Save Daily Record Entry
                </Button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {successMessage && (
          <Alert variant="success" title="Success">
            {successMessage}
          </Alert>
        )}

        {/* Records Display Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {makeenRecords.map((rec, idx) => (
            <div 
              key={`makeen-rec-${rec.id}-${idx}`} 
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col sm:flex-row group hover:border-emerald-200 hover:shadow-md transition-all duration-300"
            >
              <div className="sm:w-1/3 aspect-[4/3] sm:aspect-auto bg-slate-100 overflow-hidden relative">
                <img 
                  src={rec.image} 
                  alt={rec.patientName} 
                  className="h-full w-full object-cover transition-transform duration-750 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-5 flex-1 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="success">Makeen Fleet</Badge>
                    <span className="text-[10px] text-slate-400 font-extrabold flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" /> {rec.date}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Patient Name</h4>
                    <p className="text-sm font-black text-slate-900">{rec.patientName}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <h5 className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Pickup Location</h5>
                      <p className="font-extrabold text-slate-800 line-clamp-1">{rec.pickupLocation}</p>
                    </div>
                    <div>
                      <h5 className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Destination</h5>
                      <p className="font-extrabold text-slate-800 line-clamp-1">{rec.destination}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 font-medium">
                    {rec.description}
                  </p>
                </div>

                <div className="text-[10px] font-mono text-slate-400 border-t border-slate-100 pt-2.5 flex justify-between font-bold">
                  <span className="line-clamp-1 shrink-1 mr-1">Unit: {rec.ambulanceName}</span>
                  <span className="shrink-0">ID: {rec.id}</span>
                </div>
              </div>
            </div>
          ))}
          
          {makeenRecords.length === 0 && (
            <p className="text-sm text-slate-400 col-span-2 text-center py-10 bg-slate-50 rounded-2xl border border-dashed font-semibold">
              No recent daily ambulance records logged for Makeen.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
