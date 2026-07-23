import React, { useState, useEffect, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingSkeleton from './components/LoadingSkeleton';

// Premium Utilities Suite
import { 
  CursorInteraction, 
  ModernLoadingScreen, 
  StickyControls, 
  LegalModal, 
  CookieConsent, 
  Breadcrumbs 
} from './components/ProfessionalUtilities';

import ErrorBoundary from './components/ErrorBoundary';
import SEO from './components/SEO';

// Code Splitting / Lazy Loading Pages
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Donate = lazy(() => import('./pages/Donate'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const Campaigns = lazy(() => import('./pages/Campaigns'));
const Impact = lazy(() => import('./pages/Impact'));
const Community = lazy(() => import('./pages/Community'));
const NotFound = lazy(() => import('./pages/NotFound'));
const WalnutPlantation = lazy(() => import('./pages/WalnutPlantation'));

// Code Splitting / Lazy Loading Ambulance Sub-Modules
const AmbulanceServices = lazy(() => import('./pages/services/ambulance/AmbulanceServices'));
const SararoghaAmbulance = lazy(() => import('./pages/services/ambulance/Sararogha/SararoghaAmbulance'));
const ShawalAmbulance = lazy(() => import('./pages/services/ambulance/Shawal/ShawalAmbulance'));
const MakeenAmbulance = lazy(() => import('./pages/services/ambulance/Makeen/MakeenAmbulance'));

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [currentParams, setCurrentParams] = useState<any>(undefined);
  const [activeLegal, setActiveLegal] = useState<'privacy' | 'terms' | null>(null);

  // Dynamic Routing Handler
  const handleNavigate = (page: string, params?: any) => {
    setCurrentPage(page);
    setCurrentParams(page === 'home' ? undefined : params);
    
    // Automatically reset scroll to top on every navigation
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Render current view
  const renderView = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'about':
        return <About onNavigate={handleNavigate} />;
      case 'services':
        return (
          <Services 
            initialSection={currentParams?.section || 'all'} 
            onNavigate={handleNavigate} 
          />
        );
      case 'ambulance-services':
        return <AmbulanceServices onNavigate={handleNavigate} />;
      case 'ambulance-sararogha':
        return <SararoghaAmbulance onNavigate={handleNavigate} />;
      case 'ambulance-shawal':
        return <ShawalAmbulance onNavigate={handleNavigate} />;
      case 'ambulance-makeen':
        return <MakeenAmbulance onNavigate={handleNavigate} />;
      case 'ambulance-detail': {
        const id = currentParams?.id || 'sararogha';
        if (id === 'shawal') return <ShawalAmbulance onNavigate={handleNavigate} />;
        if (id === 'makeen') return <MakeenAmbulance onNavigate={handleNavigate} />;
        return <SararoghaAmbulance onNavigate={handleNavigate} />;
      }
      case 'donate':
        return <Donate />;
      case 'gallery':
        return <Gallery />;
      case 'contact':
        return <Contact />;
      case 'campaigns':
        return <Campaigns />;
      case 'impact':
        return <Impact />;
      case 'community':
        return <Community />;
      case 'projects-walnut-plantation':
        return <WalnutPlantation onNavigate={handleNavigate} />;
      default:
        // Render 404 page if no valid route matches (solves the 404 requirement)
        return <NotFound onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/30 dark:bg-slate-900 flex flex-col justify-between selection:bg-emerald-500 selection:text-white text-slate-800 dark:text-slate-100 transition-colors">
      
      {/* Dynamic SEO, Meta Tags & Schema.org Manager */}
      <SEO currentPage={currentPage} currentParams={currentParams} />

      {/* Hardware Accelerated cursor follower (disabled on touchscreens) */}
      <CursorInteraction />

      {/* Premium initial entrance loader */}
      <ModernLoadingScreen />

      {/* Dynamic Header with Language & Dark Mode */}
      <Navbar 
        currentPage={currentPage} 
        currentParams={currentParams}
        onNavigate={handleNavigate} 
      />

      {/* Main Content Area with motion transitions & Accessibility skip target */}
      <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentPage}-${currentParams ? JSON.stringify(currentParams) : 'none'}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <ErrorBoundary>
              <Suspense fallback={<LoadingSkeleton variant="page" />}>
                {renderView()}
              </Suspense>
            </ErrorBoundary>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent Footer with legal anchors */}
      <Footer 
        onNavigate={handleNavigate} 
        onOpenLegal={(type) => setActiveLegal(type)}
      />

      {/* Sticky controls (Floating Back-to-Top with progress circle & Donate badge) */}
      <StickyControls onNavigate={handleNavigate} />

      {/* Cookie consent framework banner */}
      <CookieConsent onOpenLegal={(type) => setActiveLegal(type)} />

      {/* Legal disclosures modal overlay */}
      <AnimatePresence>
        {activeLegal && (
          <LegalModal 
            key={`legal-modal-${activeLegal}`}
            type={activeLegal} 
            onClose={() => setActiveLegal(null)} 
          />
        )}
      </AnimatePresence>
      
    </div>
  );
}
