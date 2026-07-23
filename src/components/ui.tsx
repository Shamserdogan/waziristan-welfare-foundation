import { ReactNode, ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { motion } from 'motion/react';
import OptimizedImage from './OptimizedImage';
import { 
  Heart, 
  ArrowRight, 
  Phone, 
  ShieldCheck, 
  Activity, 
  MapPin, 
  Calendar, 
  Tractor, 
  BookOpen, 
  ShieldAlert, 
  Image as ImageIcon, 
  Play, 
  ExternalLink 
} from 'lucide-react';

// ==========================================
// 1. PREMIUM BUTTONS (Button)
// ==========================================
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost' | 'gradient' | 'emergency';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
  lift?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  animateGlow?: boolean;
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: any;
  [key: string]: any;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  glow = false,
  lift = true,
  icon,
  iconPosition = 'left',
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  
  // Base classes with optimal mathematical spacing (horizontal = 2x vertical)
  const baseClasses = "relative inline-flex items-center justify-center font-bold tracking-wide transition-all duration-300 ease-out rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 disabled:opacity-50 disabled:cursor-not-allowed select-none cursor-pointer";
  
  const sizeClasses = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base"
  };

  const variantClasses = {
    primary: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/10",
    secondary: "bg-slate-900 hover:bg-slate-800 text-white shadow-md shadow-slate-950/10",
    outline: "bg-white/40 border border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-slate-300 backdrop-blur-md",
    danger: "bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-600/10",
    ghost: "bg-transparent text-slate-700 hover:bg-slate-100",
    gradient: "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-lg shadow-emerald-500/10 border border-emerald-400/10",
    emergency: "bg-gradient-to-r from-red-500 via-amber-500 to-red-500 bg-[length:200%_auto] text-white hover:bg-right shadow-lg shadow-red-500/15 border border-red-400/20"
  };

  const glowEffects = {
    primary: "shadow-[0_0_15px_rgba(16,185,129,0.35)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]",
    secondary: "shadow-[0_0_15px_rgba(15,23,42,0.25)] hover:shadow-[0_0_25px_rgba(15,23,42,0.4)]",
    outline: "hover:shadow-[0_0_15px_rgba(0,0,0,0.05)]",
    danger: "shadow-[0_0_15px_rgba(220,38,38,0.35)] hover:shadow-[0_0_25px_rgba(220,38,38,0.5)]",
    ghost: "",
    gradient: "shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:shadow-[0_0_30px_rgba(16,185,129,0.55)]",
    emergency: "shadow-[0_0_20px_rgba(239,68,68,0.35)] hover:shadow-[0_0_30px_rgba(239,68,68,0.55)]"
  };

  const finalClasses = `
    ${baseClasses} 
    ${sizeClasses[size]} 
    ${variantClasses[variant]} 
    ${glow ? glowEffects[variant] : ''}
    ${className}
  `;

  return (
    <motion.button
      whileHover={lift && !disabled ? { y: -3, scale: 1.02 } : undefined}
      whileTap={!disabled ? { scale: 0.98 } : undefined}
      className={finalClasses}
      disabled={disabled}
      {...(props as any)}
    >
      {/* Animated subtle border for premium feel */}
      {variant === 'gradient' && (
        <span className="absolute inset-0 rounded-xl border border-white/20 pointer-events-none" />
      )}

      {icon && iconPosition === 'left' && (
        <span className="mr-2 inline-flex shrink-0">{icon}</span>
      )}
      <span className="relative z-10">{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="ml-2 inline-flex shrink-0">{icon}</span>
      )}
    </motion.button>
  );
}


// ==========================================
// 2. PREMIUM INPUTS & SELECTS
// ==========================================
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  className?: string;
  id?: string;
  [key: string]: any;
}

export function Input({
  label,
  error,
  icon,
  className = '',
  id,
  ...props
}: InputProps) {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label htmlFor={id} className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide">
          {label}
        </label>
      )}
      <div className="relative rounded-xl overflow-hidden shadow-xs">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            {icon}
          </div>
        )}
        <input
          id={id}
          className={`
            w-full text-sm bg-white border border-slate-200 hover:border-slate-300 rounded-xl px-4 py-3 
            ${icon ? 'pl-11' : ''} 
            focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 
            transition-all duration-200 text-slate-900 placeholder:text-slate-400 font-medium
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/10' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <motion.p 
          initial={{ opacity: 0, y: -2 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px] font-bold text-red-500 mt-1"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
  id?: string;
  [key: string]: any;
}

export function Select({
  label,
  error,
  icon,
  children,
  className = '',
  id,
  ...props
}: SelectProps) {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label htmlFor={id} className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide">
          {label}
        </label>
      )}
      <div className="relative rounded-xl overflow-hidden shadow-xs">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            {icon}
          </div>
        )}
        <select
          id={id}
          className={`
            w-full text-sm bg-white border border-slate-200 hover:border-slate-300 rounded-xl px-4 py-3 pr-8
            ${icon ? 'pl-11' : ''} 
            focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 
            transition-all duration-200 text-slate-900 font-medium appearance-none
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/10' : ''}
            ${className}
          `}
          {...props}
        >
          {children}
        </select>
        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && (
        <motion.p 
          initial={{ opacity: 0, y: -2 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px] font-bold text-red-500 mt-1"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  className?: string;
  id?: string;
  [key: string]: any;
}

export function Textarea({
  label,
  error,
  className = '',
  id,
  ...props
}: TextareaProps) {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label htmlFor={id} className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide">
          {label}
        </label>
      )}
      <div className="relative rounded-xl overflow-hidden shadow-xs">
        <textarea
          id={id}
          className={`
            w-full text-sm bg-white border border-slate-200 hover:border-slate-300 rounded-xl px-4 py-3 min-h-[100px]
            focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 
            transition-all duration-200 text-slate-900 placeholder:text-slate-400 font-medium
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/10' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <motion.p 
          initial={{ opacity: 0, y: -2 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px] font-bold text-red-500 mt-1"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}


// ==========================================
// 3. PREMIUM BADGES (Badge)
// ==========================================
interface BadgeProps {
  children: ReactNode;
  variant?: 'success' | 'danger' | 'warning' | 'info' | 'gold' | 'outline';
  pulse?: boolean;
  className?: string;
}

export function Badge({
  children,
  variant = 'success',
  pulse = false,
  className = ''
}: BadgeProps) {
  
  const variantStyles = {
    success: "bg-emerald-500/10 border-emerald-500/20 text-emerald-700",
    danger: "bg-red-500/10 border-red-500/20 text-red-700",
    warning: "bg-amber-500/10 border-amber-500/20 text-amber-700",
    info: "bg-blue-500/10 border-blue-500/20 text-blue-700",
    gold: "bg-amber-400/10 border-amber-400/30 text-amber-600 font-black tracking-widest",
    outline: "bg-white/50 border-slate-200 text-slate-600 hover:border-slate-300 backdrop-blur-xs"
  };

  const pulseColors = {
    success: "bg-emerald-500",
    danger: "bg-red-500",
    warning: "bg-amber-500",
    info: "bg-blue-500",
    gold: "bg-amber-400",
    outline: "bg-slate-400"
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold leading-none select-none ${variantStyles[variant]} ${className}`}>
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${pulseColors[variant]}`}></span>
          <span className={`relative inline-flex rounded-full h-2 w-2 ${pulseColors[variant]}`}></span>
        </span>
      )}
      <span className="uppercase text-[10px] tracking-wider">{children}</span>
    </span>
  );
}


// ==========================================
// 4. ALERTS & BANNER ALERTS (Alert)
// ==========================================
interface AlertProps {
  title?: string;
  children: ReactNode;
  variant?: 'info' | 'success' | 'warning' | 'danger' | 'emergency';
  icon?: ReactNode;
  className?: string;
}

export function Alert({
  title,
  children,
  variant = 'info',
  icon,
  className = ''
}: AlertProps) {

  const styles = {
    info: "bg-blue-50/70 border-blue-200 text-blue-900 shadow-blue-500/5",
    success: "bg-emerald-50/70 border-emerald-200 text-emerald-900 shadow-emerald-500/5",
    warning: "bg-amber-50/70 border-amber-200 text-amber-900 shadow-amber-500/5",
    danger: "bg-red-50/70 border-red-200 text-red-900 shadow-red-500/5",
    emergency: "bg-red-500/10 border-red-500/30 text-red-400 shadow-red-500/5"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-start gap-3.5 rounded-2xl border p-5 backdrop-blur-md shadow-lg ${styles[variant]} ${className}`}
    >
      {icon && (
        <div className="h-5 w-5 shrink-0 mt-0.5 select-none">{icon}</div>
      )}
      <div className="space-y-1 flex-1">
        {title && <h5 className="font-extrabold text-sm tracking-wide">{title}</h5>}
        <div className="text-xs leading-relaxed opacity-90">{children}</div>
      </div>
    </motion.div>
  );
}


// ==========================================
// 5. PREMIUM CARDS GENERAL
// ==========================================
interface CardProps {
  children: ReactNode;
  image?: string;
  imageAlt?: string;
  imageTag?: ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  glowColor?: 'emerald' | 'amber' | 'red' | 'none';
  lift?: boolean;
  glass?: boolean;
  id?: string;
  key?: any;
}

export function Card({
  children,
  image,
  imageAlt = "Card asset",
  imageTag,
  title,
  subtitle,
  className = '',
  glowColor = 'none',
  lift = true,
  glass = false,
  id
}: CardProps) {

  const shadowGlows = {
    none: "shadow-md hover:shadow-xl",
    emerald: "shadow-md hover:shadow-[0_20px_40px_-10px_rgba(16,185,129,0.15)] hover:border-emerald-500/20",
    amber: "shadow-md hover:shadow-[0_20px_40px_-10px_rgba(245,158,11,0.15)] hover:border-amber-500/20",
    red: "shadow-md hover:shadow-[0_20px_40px_-10px_rgba(239,68,68,0.15)] hover:border-red-500/20"
  };

  const backgroundStyles = glass 
    ? "bg-slate-900/80 text-white border-white/10 backdrop-blur-lg shadow-2xl" 
    : "bg-white text-slate-800 border-slate-200";

  return (
    <motion.div
      id={id}
      whileHover={lift ? { y: -6 } : undefined}
      className={`
        rounded-2xl border overflow-hidden transition-all duration-300 group flex flex-col justify-between
        ${backgroundStyles}
        ${shadowGlows[glowColor]}
        ${className}
      `}
    >
      <div>
        {image && (
          <div className="relative">
            <OptimizedImage 
              src={image} 
              alt={imageAlt} 
              aspectRatio="aspect-[16/10]"
              className="group-hover:scale-105 transition-transform duration-750 ease-out"
            />
            {imageTag && (
              <div className="absolute top-4 left-4 z-10 shrink-0">
                {imageTag}
              </div>
            )}
            {/* Subtle hover overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </div>
        )}

        <div className="p-6 space-y-4">
          {(title || subtitle) && (
            <div className="space-y-1">
              {subtitle && <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{subtitle}</p>}
              {title && <h4 className="text-lg font-extrabold text-slate-950 group-hover:text-emerald-600 transition-colors duration-200">{title}</h4>}
            </div>
          )}
          {children}
        </div>
      </div>
    </motion.div>
  );
}


// ==========================================
// 6. REUSABLE DONATION TIER CARD
// ==========================================
interface DonationCardProps {
  value: string;
  label: string;
  desc: string;
  selected: boolean;
  onClick: () => void;
  key?: any;
}

export function DonationCard({
  value,
  label,
  desc,
  selected,
  onClick
}: DonationCardProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02, y: -3 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`
        p-5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[140px]
        ${selected
          ? 'bg-gradient-to-br from-emerald-600 to-teal-600 text-white border-emerald-500 shadow-xl shadow-emerald-600/15'
          : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300 hover:shadow-md'
        }
      `}
    >
      <div className="space-y-2 w-full">
        <div className="flex items-center justify-between">
          <span className="block text-sm font-black tracking-wide">{label}</span>
          {selected ? (
            <motion.div 
              layoutId="donation-check"
              className="h-5 w-5 rounded-full bg-white text-emerald-700 flex items-center justify-center shrink-0"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
            </motion.div>
          ) : (
            <div className="h-5 w-5 rounded-full border border-slate-200 shrink-0" />
          )}
        </div>
        <p className={`text-xs mt-2 leading-relaxed font-medium ${selected ? 'text-emerald-100' : 'text-slate-500'}`}>
          {desc}
        </p>
      </div>
      
      {selected && (
        <div className="mt-3 text-[9px] font-black tracking-wider uppercase text-emerald-200 flex items-center gap-1.5 self-end">
          Allocated <ArrowRight className="h-3 w-3" />
        </div>
      )}
    </motion.button>
  );
}


// ==========================================
// 7. REUSABLE AMBULANCE CARD
// ==========================================
interface AmbulanceCardProps {
  id: string;
  name: string;
  location: string;
  shortDesc: string;
  status: 'Available' | 'On Call' | 'Maintenance';
  totalSaved: number;
  activeZone: string;
  onNavigate: () => void;
  key?: any;
}

export function AmbulanceCard({
  id,
  name,
  location,
  shortDesc,
  status,
  totalSaved,
  activeZone,
  onNavigate
}: AmbulanceCardProps) {
  
  const statusStyles = {
    Available: { bg: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-600', pill: 'emerald' },
    'On Call': { bg: 'bg-amber-50 text-amber-700', dot: 'bg-amber-500', pill: 'warning' },
    Maintenance: { bg: 'bg-slate-50 text-slate-700', dot: 'bg-slate-400', pill: 'outline' }
  };

  return (
    <Card
      glowColor={status === 'Available' ? 'emerald' : status === 'On Call' ? 'amber' : 'none'}
      className="p-6 space-y-4"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-black tracking-wider text-slate-500 uppercase bg-slate-100 px-3 py-1 rounded-lg">
            {location}
          </span>
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${statusStyles[status].bg}`}>
            <span className={`h-2 w-2 rounded-full ${statusStyles[status].dot} animate-pulse`}></span>
            {status}
          </span>
        </div>

        <div className="space-y-1.5">
          <h4 className="text-base font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors duration-200">{name}</h4>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">{shortDesc}</p>
        </div>

        <div className="grid grid-cols-2 gap-3.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/50">
          <div>
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Active Zone</p>
            <p className="text-xs font-extrabold text-slate-700 truncate">{activeZone}</p>
          </div>
          <div>
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Saved Lives</p>
            <p className="text-xs font-extrabold text-slate-700 flex items-center gap-1">
              <Heart className="h-3 w-3 text-red-500 fill-red-500" />
              {totalSaved} Patients
            </p>
          </div>
        </div>
      </div>

      <div className="pt-6 mt-auto">
        <Button
          variant="outline"
          size="sm"
          glow={false}
          className="w-full text-emerald-700 font-extrabold hover:bg-emerald-600 hover:text-white hover:border-emerald-600 bg-emerald-50/50 border-emerald-200/50"
          onClick={onNavigate}
          icon={<ArrowRight className="h-3.5 w-3.5" />}
          iconPosition="right"
        >
          View Log & Rescue Hotline
        </Button>
      </div>
    </Card>
  );
}


// ==========================================
// 8. REUSABLE SERVICE CARD
// ==========================================
interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  category: 'healthcare' | 'agriculture' | 'education';
  onNavigate: () => void;
}

export function ServiceCard({
  title,
  description,
  image,
  category,
  onNavigate
}: ServiceCardProps) {

  const tagIcons = {
    healthcare: <Activity className="h-5 w-5 text-white" />,
    agriculture: <Tractor className="h-5 w-5 text-white" />,
    education: <BookOpen className="h-5 w-5 text-white" />
  };

  const tagColors = {
    healthcare: "bg-red-500",
    agriculture: "bg-emerald-600",
    education: "bg-blue-600"
  };

  return (
    <Card
      image={image}
      imageAlt={title}
      imageTag={(
        <div className={`p-2.5 rounded-xl shadow-lg text-white shrink-0 ${tagColors[category]}`}>
          {tagIcons[category]}
        </div>
      )}
      glowColor="emerald"
      className="h-full"
    >
      <div className="space-y-4 flex flex-col justify-between h-full">
        <div className="space-y-2">
          <h4 className="text-lg font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors duration-200 leading-snug">
            {title}
          </h4>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
            {description}
          </p>
        </div>

        <div className="pt-4">
          <Button
            variant="outline"
            size="sm"
            className="w-full bg-slate-50/80 border-slate-200 hover:bg-emerald-600 hover:text-white hover:border-emerald-600"
            onClick={onNavigate}
            icon={<ArrowRight className="h-3.5 w-3.5" />}
            iconPosition="right"
          >
            Learn More Projects
          </Button>
        </div>
      </div>
    </Card>
  );
}


// ==========================================
// 9. REUSABLE GALLERY CARD
// ==========================================
interface GalleryCardProps {
  id: string;
  title: string;
  image: string;
  category: string;
  onClick: () => void;
  key?: any;
}

export function GalleryCard({
  id,
  title,
  image,
  category,
  onClick
}: GalleryCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      onClick={onClick}
      className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-emerald-200 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative">
        <OptimizedImage 
          src={image} 
          alt={title} 
          aspectRatio="aspect-[4/3]"
          className="group-hover:scale-105 transition-transform duration-750 ease-out"
        />
        {/* Sleek magnifying glass overlay */}
        <div className="absolute inset-0 bg-slate-950/45 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-xs">
          <motion.span 
            whileHover={{ scale: 1.08 }}
            className="bg-white text-slate-900 rounded-xl px-4 py-2.5 shadow-xl text-xs font-black flex items-center gap-1.5"
          >
            <ImageIcon className="h-4 w-4 text-emerald-600" /> View Large Photo
          </motion.span>
        </div>
      </div>
      
      <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
        <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug line-clamp-2 group-hover:text-emerald-600 transition-colors">
          {title}
        </h4>
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-[10px] font-bold text-slate-400">
          <span className="uppercase tracking-widest text-emerald-600 font-black">{category}</span>
          <span className="font-mono bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md">ID: {id}</span>
        </div>
      </div>
    </motion.div>
  );
}


// ==========================================
// 10. REUSABLE NEWS / DAILY LOG CARD
// ==========================================
interface NewsCardProps {
  id: string;
  title: string;
  date: string;
  location: string;
  serviceType: 'Healthcare' | 'Ambulance' | 'Agriculture' | 'Education';
  shortDesc: string;
  image: string;
  ambulanceUsed?: string;
  fromLocation?: string;
  toLocation?: string;
  onViewGallery: () => void;
  key?: any;
}

export function NewsCard({
  id,
  title,
  date,
  location,
  serviceType,
  shortDesc,
  image,
  ambulanceUsed,
  fromLocation,
  toLocation,
  onViewGallery
}: NewsCardProps) {
  
  const typeStyles = {
    Healthcare: "bg-red-500 text-white",
    Ambulance: "bg-amber-500 text-white",
    Agriculture: "bg-emerald-600 text-white",
    Education: "bg-blue-600 text-white"
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-md hover:shadow-2xl hover:border-emerald-200/50 transition-all duration-300 flex flex-col justify-between group"
    >
      <div>
        <div className="relative">
          <OptimizedImage 
            src={image} 
            alt={title} 
            aspectRatio="aspect-[16/10]"
            className="group-hover:scale-105 transition-transform duration-750 ease-out"
          />
          <span className={`absolute top-4 left-4 font-black uppercase text-[10px] px-3 py-1.5 rounded-xl shadow-lg backdrop-blur-md tracking-wider ${typeStyles[serviceType]}`}>
            {serviceType}
          </span>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-bold">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4.5 w-4.5 text-emerald-600" />
              {date}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4.5 w-4.5 text-emerald-600" />
              {location}
            </span>
          </div>

          <h4 className="text-sm sm:text-base font-extrabold text-slate-950 leading-snug line-clamp-2 group-hover:text-emerald-600 transition-colors duration-200">
            {title}
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed font-medium line-clamp-3">
            {shortDesc}
          </p>

          {serviceType === 'Ambulance' && (fromLocation || toLocation) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-amber-50/60 border border-amber-500/15 rounded-xl p-3.5 space-y-2 text-xs font-semibold"
            >
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-amber-950">Transport Route:</span>
                {ambulanceUsed && (
                  <span className="text-slate-500 font-mono text-[9px] bg-slate-100 border border-slate-200/50 px-2 py-0.5 rounded-md">
                    {ambulanceUsed}
                  </span>
                )}
              </div>
              <div className="text-slate-600 flex items-center gap-1">
                <span className="font-extrabold text-slate-400 uppercase text-[9px]">From:</span> {fromLocation}
              </div>
              <div className="text-slate-600 flex items-center gap-1">
                <span className="font-extrabold text-slate-400 uppercase text-[9px]">To:</span> {toLocation}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <div className="p-5 pt-0 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-400">
        <span className="font-mono bg-slate-50 px-2 py-1 rounded border border-slate-100">VERIFIED ID: {id}</span>
        <button 
          onClick={onViewGallery}
          className="text-emerald-700 hover:text-emerald-800 flex items-center gap-1.5 cursor-pointer font-extrabold"
        >
          View Media <ExternalLink className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
