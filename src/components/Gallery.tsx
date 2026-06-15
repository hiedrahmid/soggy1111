import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, X, Image as ImageIcon, Sparkles, AlertCircle } from 'lucide-react';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'dish' | 'atmosphere' | 'preparation'>('all');

  const galleryItems: GalleryItem[] = [
    {
      id: 'g-1',
      image: '/src/assets/images/mandi_hero_1781520996438.jpg',
      title: 'لحم التيس الحنيذ الفاخر',
      category: 'dish',
    },
    {
      id: 'g-2',
      image: '/src/assets/images/lamb_mandi_1781521011024.jpg',
      title: 'تحضير تتبيلة اللحم الذهبية والبهارات',
      category: 'preparation',
    },
    {
      id: 'g-3',
      image: '/src/assets/images/chicken_mandi_1781521027610.jpg',
      title: 'مندي دجاج شواية شهي',
      category: 'dish',
    },
    {
      id: 'g-4',
      image: '/src/assets/images/restaurant_atmosphere_1781521044167.jpg',
      title: 'الجلسة العربية الفاخرة المريحة',
      category: 'atmosphere',
    },
    {
      id: 'g-5',
      image: '/src/assets/images/family_mandi_1781521064219.jpg',
      title: 'صيوان الديوانية والمناسبات الكبير',
      category: 'dish',
    },
  ];

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  const getFilterName = (filter: string) => {
    switch (filter) {
      case 'dish': return 'أطباق فاخرة';
      case 'atmosphere': return 'جلسات المطعم';
      case 'preparation': return 'التحضير والطبخ';
      default: return 'عرض الكل';
    }
  };

  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#fdfdfa] border-b border-[#3B2417]/10 text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs text-gold-600 font-sans font-bold tracking-widest uppercase block">
            جولة بصرية في ديوان المدينة
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-[#3B2417]">
            معرض أطباقنا وأجوائنا
          </h2>
          <div className="w-16 h-[2px] bg-gold-500 mx-auto mt-2" />
          <p className="text-gray-600 text-xs sm:text-sm max-w-xl mx-auto pt-2 font-sans">
            تمتع بمشاهدة صور حية وعفوية لأطباق المندي التي يحضرها شيفاتنا يومياً، بالإضافة إلى مجالسنا العربية الرحبة بالبصرة.
          </p>
        </div>

        {/* Filters Row */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {(['all', 'dish', 'atmosphere', 'preparation'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-none font-sans font-bold text-xs cursor-pointer border transition-all ${
                activeFilter === filter
                  ? 'bg-[#3B2417] text-white border-[#3B2417]'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-[#3B2417]/40'
              }`}
            >
              {getFilterName(filter)}
            </button>
          ))}
        </div>

        {/* Masonry or Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedItem(item)}
                className={`relative rounded-none overflow-hidden bg-white p-2.5 shadow-sm hover:shadow-md border border-[#3B2417]/10 hover:border-gold-500 group cursor-zoom-in h-80 ${
                  idx === 0 ? 'sm:col-span-2 sm:h-80 lg:col-span-2' : ''
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gold glass effect overlay */}
                <div className="absolute inset-x-2.5 bottom-2.5 top-2.5 bg-gradient-to-t from-black/80 via-[#3B2417]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-right" />
                
                {/* Floating Content default visible on bottom list but full on hover */}
                <div className="absolute bottom-2.5 right-2.5 left-2.5 p-5 bg-gradient-to-t from-black/95 via-black/45 to-transparent flex items-center justify-between flex-row-reverse text-white">
                  <div>
                    <span className="text-[10px] text-gold-400 font-sans font-bold uppercase bg-gold-500/10 border border-gold-500/20 px-2 py-0.5 rounded-none">
                      {item.category === 'dish' ? 'طبق رئيسي' : item.category === 'atmosphere' ? 'الأجواء' : 'كواليس المطبخ'}
                    </span>
                    <h3 className="text-sm sm:text-base font-serif font-bold text-white mt-1 group-hover:text-[#F5E6C8] transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  <div className="w-8 h-8 rounded-none bg-gold-500 text-[#3B2417] flex items-center justify-center shadow-md transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox / Img Modal */}
        <AnimatePresence>
          {selectedItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedItem(null)}
                className="fixed inset-0"
              />
              
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="relative max-w-4xl w-full max-h-[85vh] overflow-hidden rounded-none bg-black border border-white/10 shadow-2xl"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 left-4 z-10 p-2 rounded-none bg-black/60 text-white hover:bg-gold-500 hover:text-[#3B2417] transition-all cursor-pointer border border-white/10"
                  aria-label="إغلاق المعرض"
                >
                  <X className="w-5 h-5" />
                </button>

                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full max-h-[75vh] object-contain mx-auto"
                  referrerPolicy="no-referrer"
                />

                <div className="p-5 bg-[#3B2417] text-right border-t border-white/15 flex justify-between items-center flex-row-reverse text-[#F5E6C8]">
                  <h3 className="text-base sm:text-lg font-serif font-bold">{selectedItem.title}</h3>
                  <span className="text-xs font-sans font-bold text-gold-400 bg-black/30 px-3 py-1.5 rounded-none border border-gold-500/20">
                    {selectedItem.category === 'dish' ? 'من قائمة المأكولات' : selectedItem.category === 'atmosphere' ? 'مجالسنا العربية' : 'كواليس طبخنا'}
                  </span>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
