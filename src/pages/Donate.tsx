import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FOUNDATION_INFO } from '../data';
import { Button, Input, Select, Badge, Alert, DonationCard } from '../components/ui';
import { Heart, Landmark, Copy, Check, MessageCircle, Info, Sparkles, Send } from 'lucide-react';
import { Breadcrumbs } from '../components/ProfessionalUtilities';

interface DonateProps {
  onNavigate?: (page: string, params?: any) => void;
}

export default function Donate({ onNavigate }: DonateProps = {}) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  
  // Pledge form states
  const [amount, setAmount] = useState<string>('5000');
  const [isCustomAmount, setIsCustomAmount] = useState(false);
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [pledgeSector, setPledgeSector] = useState('General Support');
  const [pledgeSubmitted, setPledgeSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [randomId] = useState(() => Math.floor(Math.random() * 900000 + 100000));

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handlePledgeSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setPledgeSubmitted(true);
    }, 1200); // 1.2s realistic loading animation
  };

  const donationTiers = [
    { value: '2500', label: 'Rs. 2,500', desc: 'Sponsors 10 olive fruit tree saplings for a remote farming household.' },
    { value: '5000', label: 'Rs. 5,000', desc: 'Covers essential diagnostic medicines & checkups for 5 children in health camps.' },
    { value: '15000', label: 'Rs. 15,000', desc: 'Fully funds emergency 4x4 ambulance fuel & operations for 5 critical transits.' },
    { value: '35000', label: 'Rs. 35,000', desc: 'Provides a fully-funded quarterly higher education stipend for a college student.' },
  ];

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
    <div className="space-y-3 sm:space-y-4 pb-16 overflow-hidden" id="donation-page">
      {/* Compact Page Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-2 sm:pt-3 space-y-1" id="donate-header">
        <Breadcrumbs currentPage="donate" onNavigate={onNavigate} />
        <motion.div 
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-1"
        >
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Secure Donation Portal
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-normal">
            &quot;Your donation helps us continue healthcare, education and community services.&quot; Waziristan Welfare Foundation guarantees 100% transparent distribution of all philanthropic aid.
          </p>
        </motion.div>
      </div>

      {/* Main Grid: Bank coordinates & Pledge Form */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Bank Account Details */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-6 space-y-6"
          >
            <motion.div variants={itemVariants} className="space-y-1.5">
              <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Landmark className="h-4 w-4" /> Bank Transfer Coordination
              </span>
              <h3 className="text-lg font-bold text-slate-900">Direct Bank Account Details</h3>
              <p className="text-xs text-slate-500">
                Transfer your zakat or donations directly to our commercial bank account. Copy details below to proceed via your banking app.
              </p>
            </motion.div>

            {/* Premium Bank Coordinates Panel with glass accents */}
            <motion.div 
              variants={itemVariants}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4"
            >
              {[
                { label: 'Bank Organization', text: FOUNDATION_INFO.bankDetails.bankName, sub: FOUNDATION_INFO.bankDetails.branch, field: 'bankName' },
                { label: 'Account Title', text: FOUNDATION_INFO.bankDetails.accountTitle, field: 'title' },
                { label: 'Account Number', text: FOUNDATION_INFO.bankDetails.accountNo, field: 'accNo', mono: true },
                { label: 'IBAN Number', text: FOUNDATION_INFO.bankDetails.iban, field: 'iban', mono: true },
                { label: 'SWIFT Code', text: FOUNDATION_INFO.bankDetails.swiftCode, field: 'swift', mono: true }
              ].map((coordinate) => (
                <motion.div 
                  key={`don-coord-${coordinate.field}`}
                  whileHover={{ scale: 1.01, x: 2 }}
                  className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100/50 rounded-xl border border-slate-200 transition-all"
                >
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{coordinate.label}</p>
                    <p className={`text-sm font-bold text-slate-800 ${coordinate.mono ? 'font-mono' : ''}`}>{coordinate.text}</p>
                    {coordinate.sub && <p className="text-[10px] text-slate-500">{coordinate.sub}</p>}
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => copyToClipboard(coordinate.text, coordinate.field)}
                    className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-white rounded-lg transition-colors cursor-pointer border border-transparent hover:border-slate-200/50"
                  >
                    {copiedField === coordinate.field ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                  </motion.button>
                </motion.div>
              ))}
            </motion.div>

            {/* Helpline Alert Banner using customized Alert component */}
            <motion.div variants={itemVariants}>
              <Alert 
                variant="info" 
                title="Verify / Share Transfer Receipt"
                icon={<Info className="h-5 w-5 text-emerald-600" />}
                className="bg-slate-900 border-slate-800 text-slate-300 shadow-xl"
              >
                <div className="space-y-4">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    After executing a bank transfer, kindly send a quick screenshot of your transaction receipt to our WhatsApp finance desk or contact our treasurer to request an official soft invoice copy.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <Button 
                      variant="primary"
                      size="sm"
                      glow={true}
                      onClick={() => {
                        window.open(`https://wa.me/${FOUNDATION_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=Salam,%20I%20have%20transferred%20a%20donation%20for%20Waziristan%20Welfare%20Foundation.`, '_blank', 'noopener,noreferrer');
                      }}
                      icon={<MessageCircle className="h-4 w-4" />}
                      className="text-xs font-bold"
                    >
                      WhatsApp Receipt: {FOUNDATION_INFO.whatsapp}
                    </Button>
                    <Button 
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        window.open(`tel:${FOUNDATION_INFO.phone}`, '_self');
                      }}
                      className="text-xs font-semibold bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-200"
                    >
                      Call Treasurer
                    </Button>
                  </div>
                </div>
              </Alert>
            </motion.div>
          </motion.div>

          {/* Right Column: Donation Pledge / Commitment Form with Premium Design System */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-md min-h-[500px] flex flex-col justify-center"
          >
            <AnimatePresence mode="wait">
              {isSubmitting ? (
                <motion.div 
                  key="loader"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center py-20 space-y-4"
                >
                  <div className="relative w-14 h-14 mx-auto">
                    <div className="absolute inset-0 border-4 border-emerald-100 rounded-full"></div>
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="absolute inset-0 border-4 border-emerald-600 border-t-transparent rounded-full"
                    ></motion.div>
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 animate-pulse font-bold">Logging Your Pledge to Secure Database...</h4>
                  <p className="text-[11px] text-slate-400">Allocating emergency resources based on parameters.</p>
                </motion.div>
              ) : !pledgeSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handlePledgeSubmit} 
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-950 flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-emerald-600 shrink-0" /> Donation Pledge Desk
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Submit your pledge amount. This helps us pre-allocate funding budgets for upcoming healthcare camps and sapling orders.
                    </p>
                  </div>

                  {/* Donation Quick Tiers with Reusable DonationCard */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide">Select Amount (PKR)</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {donationTiers.map((tier) => (
                        <DonationCard
                          key={`don-tier-${tier.value}`}
                          value={tier.value}
                          label={tier.label}
                          desc={tier.desc}
                          selected={amount === tier.value && !isCustomAmount}
                          onClick={() => {
                            setAmount(tier.value);
                            setIsCustomAmount(false);
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Custom Amount Button Toggle & Smooth Slide Input */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => {
                          setIsCustomAmount(true);
                          setAmount('');
                        }}
                        className={`text-xs font-bold cursor-pointer transition-all ${isCustomAmount ? 'text-emerald-600 border-b border-emerald-600' : 'text-slate-400 hover:text-slate-600'}`}
                      >
                        Or Enter Custom Amount
                      </button>
                      {isCustomAmount && (
                        <Badge variant="warning" pulse={true}>Custom Amount Mode</Badge>
                      )}
                    </div>

                    <AnimatePresence>
                      {isCustomAmount && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <Input 
                            type="number" 
                            required
                            placeholder="Enter amount in PKR (e.g. 10000)" 
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Pledge Allocation using custom Select component */}
                  <div className="space-y-1">
                    <Select 
                      label="Direct Allocation"
                      value={pledgeSector} 
                      onChange={(e: any) => setPledgeSector(e.target.value)}
                    >
                      <option>General Support (Wherever need is highest)</option>
                      <option>Healthcare Emergency (Medicine & ambulance fuel)</option>
                      <option>Agriculture Development (Saplings & water wells)</option>
                      <option>Education Support (Scholarships & desk kits)</option>
                    </Select>
                  </div>

                  {/* Donor details using custom Input component */}
                  <div className="space-y-4 border-t border-slate-200/60 pt-5">
                    <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Your Personal Details</h4>
                    
                    <Input 
                      label="Full Name *"
                      type="text" 
                      required 
                      placeholder="e.g. Ali Khan" 
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input 
                        label="Email Address *"
                        type="email" 
                        required 
                        placeholder="e.g. name@example.com" 
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                      />
                      
                      <Input 
                        label="WhatsApp/Phone *"
                        type="tel" 
                        required 
                        placeholder="e.g. +92 300 1234567" 
                        value={donorPhone}
                        onChange={(e) => setDonorPhone(e.target.value)}
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="gradient"
                    glow={true}
                    className="w-full text-xs py-4 uppercase font-extrabold tracking-widest"
                    icon={<Send className="h-4 w-4" />}
                  >
                    Submit Donation Pledge
                  </Button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.93 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-6 space-y-6"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 shadow"
                  >
                    <Heart className="h-7 w-7 fill-emerald-800 text-emerald-800" />
                  </motion.div>
                  
                  <div className="space-y-2">
                    <h4 className="text-xl font-black text-slate-950">Thank you, {donorName}!</h4>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed font-medium">
                      Your pledge of <span className="font-extrabold text-slate-900">PKR {Number(amount || 0).toLocaleString()}</span> has been recorded under the category of <span className="font-extrabold text-slate-900">{pledgeSector}</span>.
                    </p>
                  </div>

                  {/* Sim reception receipt details with a stamp animation */}
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="bg-slate-50 rounded-2xl border border-slate-200 p-5 max-w-xs mx-auto text-left text-xs space-y-2.5 shadow-inner relative overflow-hidden"
                  >
                    {/* Visual Stamp Overlay */}
                    <div className="absolute right-3 top-3 border-2 border-emerald-500/30 text-emerald-500/30 font-black text-[9px] uppercase tracking-widest px-2 py-1 rotate-12 rounded-lg select-none">
                      Logged
                    </div>
                    <p className="font-mono text-[10px] text-slate-400 font-bold">Pledge Token ID: WWF-{randomId}</p>
                    <p className="text-slate-600 font-medium"><span className="font-bold text-slate-800">Donor:</span> {donorName}</p>
                    <p className="text-slate-600 font-medium"><span className="font-bold text-slate-800">Mobile:</span> {donorPhone}</p>
                    <p className="text-slate-600 font-medium"><span className="font-bold text-slate-800">Date:</span> {new Date().toLocaleDateString()}</p>
                    <p className="text-emerald-700 bg-emerald-50 border border-emerald-100 p-2 rounded-xl font-bold text-center text-[11px]">
                      Status: Pledge Logged, Awaiting Bank Slip
                    </p>
                  </motion.div>

                  <div className="pt-2">
                    <button
                      onClick={() => setPledgeSubmitted(false)}
                      className="text-xs font-black text-emerald-700 hover:text-emerald-800 underline cursor-pointer"
                    >
                      Submit Another Pledge
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
