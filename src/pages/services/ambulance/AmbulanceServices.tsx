import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_DAILY_RECORDS, DailyAmbulanceRecord } from './recordsData';
import { MapPin, Phone, ShieldAlert, Calendar, PlusCircle, Search, FileText, ChevronRight, Users, Clock } from 'lucide-react';
import { Button, Input, Select, Textarea, Badge, Alert } from '../../../components/ui';
import { Breadcrumbs } from '../../../components/ProfessionalUtilities';

interface AmbulanceServicesProps {
  onNavigate: (page: string, params?: any) => void;
  initialServiceId?: string;
}

export default function AmbulanceServices({ onNavigate }: AmbulanceServicesProps) {
  // Local state with localStorage support for seamless updates
  const [records, setRecords] = useState<DailyAmbulanceRecord[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Add Form state
  const [patientName, setPatientName] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [pickupLocation, setPickupLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [ambulanceName, setAmbulanceName] = useState('Tehsil Sararogha Ambulance Service');
  const [description, setDescription] = useState('');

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

    // Set a matching image based on ambulance selected
    let selectedImage = "https://images.unsplash.com/photo-1587151711096-23c51fcd2d9c?auto=format&fit=crop&q=80&w=600";
    if (ambulanceName.toLowerCase().includes('sararogha')) {
      selectedImage = "https://images.unsplash.com/photo-1587151711096-23c51fcd2d9c?auto=format&fit=crop&q=80&w=600";
    } else if (ambulanceName.toLowerCase().includes('shawal')) {
      selectedImage = "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=600";
    } else if (ambulanceName.toLowerCase().includes('makeen')) {
      selectedImage = "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&q=80&w=600";
    }

    const newRecord: DailyAmbulanceRecord = {
      id: `rec-${Date.now()}`,
      patientName,
      date,
      pickupLocation,
      destination,
      ambulanceName,
      description,
      image: selectedImage
    };

    const updated = [newRecord, ...records];
    setRecords(updated);
    localStorage.setItem('wwf_ambulance_records', JSON.stringify(updated));

    // Reset Form fields
    setPatientName('');
    setPickupLocation('');
    setDestination('');
    setDescription('');
    setShowAddForm(false);
    setSuccessMessage('Daily transit record logged successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Filtered records list
  const filteredRecords = records.filter(rec => {
    const matchesFilter = filter === 'all' || 
      (filter === 'sararogha' && rec.ambulanceName.toLowerCase().includes('sararogha')) ||
      (filter === 'shawal' && rec.ambulanceName.toLowerCase().includes('shawal')) ||
      (filter === 'makeen' && rec.ambulanceName.toLowerCase().includes('makeen'));

    const matchesSearch = rec.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.pickupLocation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const fleets = [
  {
  id: 'sararogha',
  name: 'Tehsil Sararogha Ambulance Service',
  pageId: 'ambulance-sararogha',
  location: 'Sararogha, South Waziristan',
  vehicle: 'WWF-AMB-01 (4x4 Cruiser)',
  driver: 'Musa Khan (+92 335 1917835)',
  shortDesc: 'Operating high-terrain response units to cross steep mountains and unpaved valley tracks in South Waziristan.',
  trips: 42,
  saved: 1120,
  image: "/images/sararogha-ambulance.jpg",
  badge: "South Waziristan Fleet"
},
    {
  id: 'shawal',
  name: 'Tehsil Shawal Ambulance Service',
  pageId: 'ambulance-shawal',
  location: 'Shawal Valley, North/South Waziristan Border',
  vehicle: 'WWF-AMB-02 (Snow-Ready 4x4)',
  driver: 'Zahid Wazir (+92 300 9876542)',
  shortDesc: 'Designed for high-altitude pine forests and harsh winter blizzards. Equipped with thermal rescue units.',
  trips: 31,
  saved: 840,
  image: "/images/shawal-ambulance.jpeg",
  badge: "High-Altitude Snow Ready"
},
    {
  id: 'makeen',
  name: 'Tehsil Makeen Ambulance Service',
  pageId: 'ambulance-makeen',
  location: 'Makeen, South Waziristan',
  vehicle: 'WWF-AMB-03 (Advanced Cardiac Unit)',
  driver: 'Sher Ali Wazir (+92 300 9876543)',
  shortDesc: 'A high-frequency fleet centered near the main markets, facilitating rapid long-range transits to specialized DHQs.',
  trips: 56,
  saved: 1450,
  image: "/images/makeen-ambulance.jpeg",
  badge: "Advanced Cardiac Unit"
}
  ];

  return (
    <div className="space-y-3 sm:space-y-4 pb-16 overflow-hidden" id="ambulance-main-module">
      {/* Compact Page Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-2 sm:pt-3 space-y-1.5" id="ambulance-hero">
        <Breadcrumbs currentPage="ambulance-services" onNavigate={onNavigate} />
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Ambulance Services
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl mx-auto leading-normal">
          Waziristan Welfare Foundation operates a specialized 24/7 mountain rescue fleet across three Tehsils. Hover and click on any region to browse live driver logs, terrain specifications, and daily patient logs.
        </p>

        {/* Quick Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-2.5 max-w-4xl mx-auto pt-1">
          <div className="bg-white dark:bg-slate-800 py-1.5 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-center space-y-0 shadow-2xs">
            <span className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">3</span>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Active Units</p>
          </div>
          <div className="bg-white dark:bg-slate-800 py-1.5 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-center space-y-0 shadow-2xs">
            <span className="text-lg sm:text-xl font-black text-emerald-600 dark:text-emerald-400">3,410+</span>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Lives Assisted</p>
          </div>
          <div className="bg-white dark:bg-slate-800 py-1.5 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-center space-y-0 shadow-2xs">
            <span className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">129</span>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Monthly Transits</p>
          </div>
          <div className="bg-white dark:bg-slate-800 py-1.5 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-center space-y-0 shadow-2xs">
            <span className="text-lg sm:text-xl font-black text-amber-600 dark:text-amber-400">~19m</span>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Average Dispatch</p>
          </div>
        </div>
      </div>

      {/* Fleet Overview Directory */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8" id="ambulance-directory">
        <div className="space-y-1.5">
          <h3 className="text-lg font-bold text-slate-950">Select Regional Service Unit</h3>
          <p className="text-xs text-slate-500">Each service area supports specific local dispatch desks, ambulances, and paramedic teams.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {fleets.map((fleet) => (
            <motion.div
              key={`amb-fleet-${fleet.id}`}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-md flex flex-col justify-between hover:border-emerald-200 hover:shadow-xl transition-all group duration-300"
            >
              <div>
                {/* Image */}
                <div className="aspect-[16/10] bg-slate-50 overflow-hidden relative">
                  <img 
                    src={fleet.image} 
                    alt={fleet.name} 
                    className="h-full w-full object-cover transition-transform duration-750 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 z-10">
                    <Badge variant="success">{fleet.badge}</Badge>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-xs text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg border border-white/10">
                    {fleet.vehicle}
                  </div>
                </div>

                {/* Info block */}
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-base font-extrabold text-slate-950 group-hover:text-emerald-700 transition-colors">
                      {fleet.name}
                    </h4>
                    <p className="text-xs text-slate-400 font-bold flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                      Base: {fleet.location}
                    </p>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    {fleet.shortDesc}
                  </p>

                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1.5 text-xs">
                    <span className="block font-bold text-slate-400 text-[9px] uppercase tracking-wider">Emergency Dispatch Desk:</span>
                    <a href={`tel:${fleet.driver.split('(')[1].replace(')', '')}`} className="font-black text-slate-800 hover:text-red-600 flex items-center gap-1 transition-colors">
                      <Phone className="h-3.5 w-3.5 text-red-500 animate-pulse" /> {fleet.driver}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <Button
                  onClick={() => onNavigate(fleet.pageId)}
                  variant="outline"
                  size="sm"
                  className="w-full text-xs font-bold uppercase tracking-wider py-3 cursor-pointer"
                  icon={<ChevronRight className="h-4 w-4" />}
                  iconPosition="right"
                >
                  View Service details & logs
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Daily Records Dashboard Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border-t border-slate-200 pt-12 space-y-8" id="daily-records-dashboard">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="text-lg font-bold text-slate-950 flex items-center gap-2">
              <FileText className="h-5 w-5 text-emerald-600" /> Daily Ambulance Records Feed
            </h3>
            <p className="text-xs text-slate-500">
              Historical ledger of every free medical dispatch. The structure is built cleanly for easy daily logging.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={() => setShowAddForm(!showAddForm)}
              variant="gradient"
              glow={true}
              icon={<PlusCircle className="h-4 w-4" />}
              className="text-xs py-3 px-5 font-extrabold uppercase tracking-wider"
            >
              {showAddForm ? 'Close Entry Console' : 'Add Daily Log Entry'}
            </Button>
          </div>
        </div>

        {/* Dynamic Log Form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              key="ambulance-add-form"
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              className="overflow-hidden bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 shadow-inner"
            >
              <form onSubmit={handleAddRecord} className="space-y-6 max-w-4xl">
                <div className="border-b border-slate-200 pb-3">
                  <h4 className="text-sm font-black text-slate-900">Log New Medical Dispatch Run</h4>
                  <p className="text-xs text-slate-500 font-medium">Complete all parameters to record an active ambulance response.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Input 
                    label="Patient Full Name *"
                    type="text" 
                    required 
                    placeholder="e.g. Rehmatullah Khan" 
                    value={patientName}
                    onChange={(e: any) => setPatientName(e.target.value)}
                  />
                  
                  <Input 
                    label="Date of Dispatch *"
                    type="date" 
                    required 
                    value={date}
                    onChange={(e: any) => setDate(e.target.value)}
                  />

                  <Select 
                    label="Assigned Ambulance Unit *"
                    value={ambulanceName}
                    onChange={(e: any) => setAmbulanceName(e.target.value)}
                  >
                    <option value="Tehsil Sararogha Ambulance Service">Tehsil Sararogha Ambulance Service (WWF-AMB-01)</option>
                    <option value="Tehsil Shawal Ambulance Service">Tehsil Shawal Ambulance Service (WWF-AMB-02)</option>
                    <option value="Tehsil Makeen Ambulance Service">Tehsil Makeen Ambulance Service (WWF-AMB-03)</option>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input 
                    label="Pickup Location *"
                    type="text" 
                    required 
                    placeholder="e.g. Village Spinkai, Sararogha" 
                    value={pickupLocation}
                    onChange={(e: any) => setPickupLocation(e.target.value)}
                  />
                  
                  <Input 
                    label="Destination Medical Center *"
                    type="text" 
                    required 
                    placeholder="e.g. DHQ Hospital Tank" 
                    value={destination}
                    onChange={(e: any) => setDestination(e.target.value)}
                  />
                </div>

                <Textarea 
                  label="Transit Details & Medical Outcome *"
                  rows={3} 
                  required 
                  placeholder="Describe patient emergency state, on-board oxygen/trauma support administered, and hand-over status at destination hospital..." 
                  value={description}
                  onChange={(e: any) => setDescription(e.target.value)}
                />

                <div className="flex justify-end gap-3 pt-2">
                  <Button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    variant="outline"
                    className="text-xs font-semibold py-2.5 px-5"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="secondary"
                    className="text-xs font-black py-2.5 px-6 uppercase tracking-wider"
                  >
                    Commit Dispatch Entry
                  </Button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {successMessage && (
          <Alert variant="success" title="Success">
            {successMessage}
          </Alert>
        )}

        {/* Filters and Search toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between bg-slate-50 border border-slate-200 rounded-2xl p-4">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Fleets' },
              { id: 'sararogha', label: 'Sararogha' },
              { id: 'shawal', label: 'Shawal' },
              { id: 'makeen', label: 'Makeen' }
            ].map((tab) => (
              <button
                key={`amb-tab-${tab.id}`}
                onClick={() => setFilter(tab.id)}
                className={`text-xs px-3.5 py-1.5 rounded-lg font-black transition-all cursor-pointer border ${
                  filter === tab.id 
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm shadow-slate-900/10' 
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative max-w-xs w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search patient, location..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white rounded-xl border border-slate-200 pl-9 pr-4 py-2 text-xs focus:border-emerald-500 focus:outline-none text-slate-800 placeholder:text-slate-400 font-medium"
            />
          </div>
        </div>

        {/* Records Display Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredRecords.map((rec, idx) => {
            const isSararogha = rec.ambulanceName.toLowerCase().includes('sararogha');
            const isShawal = rec.ambulanceName.toLowerCase().includes('shawal');
            const fleetLabel = isSararogha ? 'Sararogha Fleet' : isShawal ? 'Shawal Fleet' : 'Makeen Fleet';
            const badgeVariant = isSararogha ? 'danger' : isShawal ? 'warning' : 'success';
            
            return (
              <div 
                key={`amb-rec-${rec.id}-${idx}`} 
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col sm:flex-row group hover:border-emerald-200 hover:shadow-md transition-all duration-300"
              >
                <div className="sm:w-1/3 aspect-[4/3] sm:aspect-auto bg-slate-50 overflow-hidden relative">
                  <img 
                    src={rec.image} 
                    alt={rec.patientName} 
                    className="h-full w-full object-cover transition-transform duration-750 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="p-6 flex-1 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant={badgeVariant}>{fleetLabel}</Badge>
                      <span className="text-[10px] text-slate-400 font-extrabold flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" /> {rec.date}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Patient Name</h4>
                      <p className="text-sm font-black text-slate-900">{rec.patientName}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <h5 className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Pickup</h5>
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

                  <div className="text-[10px] font-mono text-slate-400 border-t border-slate-100 pt-3 flex justify-between font-bold">
                    <span>ID: {rec.id}</span>
                    <span>Unit: {rec.ambulanceName.split(' ')[1]}</span>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredRecords.length === 0 && (
            <p className="text-sm text-slate-400 lg:col-span-2 text-center py-12 bg-slate-50 rounded-2xl border border-dashed font-semibold">
              No matching daily ambulance records found.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
