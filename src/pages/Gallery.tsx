import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { Button, Badge, GalleryCard } from '../components/ui';
import { Play, Image as ImageIcon, Video, Filter } from 'lucide-react';
import { Breadcrumbs } from '../components/ProfessionalUtilities';

interface GalleryProps {
  onNavigate?: (page: string, params?: any) => void;
}

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const cardVariants: any = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const modalVariants: any = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { type: "spring", stiffness: 300, damping: 25 }
  },
  exit: { 
    opacity: 0, 
    scale: 0.95,
    transition: { duration: 0.2 }
  }
};

export default function Gallery({ onNavigate }: GalleryProps = {}) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories = ['All', 'Healthcare', 'Agriculture', 'Education'];

  const filteredItems = activeFilter === 'All' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  const mockVideos = [
    {
      id: "v-1",
      title: "Tehsil Shawal Ambulance high-altitude trial run",
      duration: "3:42",
      thumbnail: "/images/shawal-ambulance.jpg",
      category: "Healthcare"
    },
    {
      id: "v-2",
      title: "Miranshah main primary school computer lab restoration",
      duration: "5:10",
      thumbnail: "/images/digital-education-hub.jpeg",
      category: "Education"
    },
    {
      id: "v-3",
      title: "Olive tree grafting demo workshop in Makeen",
      duration: "8:15",
     thumbnail: "/images/olive-saplings.jpeg",
      category: "Agriculture"
    }
  ];

  return (
    <div className="space-y-3 sm:space-y-4 pb-16 overflow-hidden" id="gallery-page">
      {/* Compact Page Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center pt-2 sm:pt-3 space-y-1" id="gallery-header">
        <Breadcrumbs currentPage="gallery" onNavigate={onNavigate} />
        <motion.div 
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-1"
        >
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Waziristan Operations Media Gallery
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-normal">
            Explore photo and video documentation captured during our emergency transits, crop workshops, and scholarship distributions.
          </p>
        </motion.div>
      </div>

      {/* Categories / Filter tabs */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3" id="photo-gallery">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600" />
            <h3 className="text-base sm:text-lg font-extrabold text-slate-950">Photo Gallery</h3>
          </div>
          
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {categories.map((cat) => (
              <motion.button
                key={`gal-cat-${cat}`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveFilter(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/10'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Photo Grid with Layout Staggers and upgraded GalleryCard */}
        <motion.div 
          layout
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          key={activeFilter}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredItems.map((item) => (
            <GalleryCard 
              key={`gal-item-${item.id}`}
              id={item.id}
              title={item.title}
              image={item.image}
              category={item.category}
              onClick={() => setSelectedImage(item.image)}
            />
          ))}
        </motion.div>
      </section>

      {/* Video Gallery Section */}
      <section className="bg-slate-50 py-16 border-y border-slate-200" id="video-gallery">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center gap-2 border-b border-slate-200/60 pb-5">
            <Video className="h-5 w-5 text-emerald-600" />
            <h3 className="text-lg font-extrabold text-slate-950">Video Log Archives</h3>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {mockVideos.map((vid) => (
              <motion.div 
                key={`gal-vid-${vid.id}`}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-md group hover:border-emerald-200 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden relative">
                    <img 
                      src={vid.thumbnail} 
                      alt={vid.title} 
                      className="h-full w-full object-cover transition-transform duration-750 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    {/* Play Button Overlay with Interactive Pulse-Scale */}
                    <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center transition-colors group-hover:bg-slate-950/50">
                      <motion.div 
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                        className="h-12 w-12 rounded-full bg-white text-slate-900 shadow-lg flex items-center justify-center cursor-pointer"
                      >
                        <Play className="h-5 w-5 fill-slate-900 translate-x-0.5" />
                      </motion.div>
                    </div>
                    {/* Duration tag */}
                    <span className="absolute bottom-2.5 right-2.5 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-mono px-2 py-0.5 rounded-lg font-bold">
                      {vid.duration}
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <span className="text-[9px] font-black uppercase tracking-widest text-emerald-600">
                      {vid.category}
                    </span>
                    <h4 className="text-sm font-extrabold text-slate-900 leading-snug line-clamp-2">
                      {vid.title}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-medium">
                      Press to simulate play in VS Code.
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal (Premium AnimatePresence Modal Overlay) */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/92 flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div 
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl bg-slate-900 shadow-2xl p-2 border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage} 
                alt="Expanded view" 
                className="max-w-full max-h-[75vh] object-contain mx-auto rounded-xl shadow-inner"
                referrerPolicy="no-referrer"
              />
              <div className="pt-3.5 pb-1.5 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Click anywhere outside to close this photo preview.
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Developers asset update invitation */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-900 text-white rounded-3xl p-8 text-center space-y-4 shadow-2xl border border-slate-800"
        >
          <h4 className="text-sm font-extrabold text-emerald-400 uppercase tracking-widest">Developer Image Directory</h4>
          <p className="text-xs text-slate-300 max-w-xl mx-auto leading-relaxed font-medium">
            All placeholder photographs are hosted on Unsplash with standard hotlink credentials. To replace them with original on-ground captures, copy your image files into <code className="bg-slate-800 text-emerald-300 font-mono px-1.5 py-0.5 rounded">assets/</code> inside VS Code and adjust path strings inside the <code className="bg-slate-800 text-emerald-300 font-mono px-1.5 py-0.5 rounded">/src/data.ts</code> file.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
