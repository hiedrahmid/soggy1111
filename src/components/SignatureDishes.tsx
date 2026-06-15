import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Utensils, Award, Clock, Users, ArrowRightLeft } from 'lucide-react';
import { Dish } from '../types';

interface SignatureDishesProps {
  onOrderClick: (dish: Dish) => void;
}

export default function SignatureDishes({ onOrderClick }: SignatureDishesProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const dishes: Dish[] = [
    {
      id: 'lamb-mandi',
      name: 'مندي لحم بلدي فاخر',
      description: 'نصف كيلو من لحم الخروف العراقي الطازج المطهو بعناية تحت الأرض والمبهر بخلطتنا الفريدة، يُقدم ساخناً فوق جبل من أرز البسمتي الفاخر المزين بالمكسرات.',
      price: '19,500',
      image: '/src/assets/images/lamb_mandi_1781521011024.jpg',
      category: 'lamb',
      badge: 'الأكثر مبيعاً 🔥',
      servingSize: 'يكفي 1 - 2 شخص',
      preparationTime: 'جاهز للتوصيل السريع',
    },
    {
      id: 'chicken-mandi',
      name: 'مندي دجاج شواية ذهبي',
      description: 'نصف دجاجة طازجة متبلة بالليمون والبهارات التقليدية، مشوية حتى القرمشة ثم مدخنة فوق أرز المندي الأصيل، تُقدم مع الصلصة الحارة الحامضة.',
      price: '8,500',
      image: '/src/assets/images/chicken_mandi_1781521027610.jpg',
      category: 'chicken',
      badge: 'العرض الأقوى 💥',
      servingSize: 'يكفي شخص واحد',
      preparationTime: 'جاهز للتوصيل السريع',
    },
    {
      id: 'family-feast',
      name: 'مندي الصينية العائلي الفاخر',
      description: 'صينية ديوانية ضخمة تحتوي على كتف خروف كامل مع دجاجتين مشويتين على الفحم، تتربع فوق رصيف هائل من الرز البسمتي المدخن بالمكسرات والزبيب والسلاطة الحارة.',
      price: '65,000',
      image: '/src/assets/images/family_mandi_1781521064219.jpg',
      category: 'family',
      badge: 'جمعة عوائل وديوانيات 🎉',
      servingSize: 'يكفي 5 - 6 أشخاص',
      preparationTime: 'يتطلب حجز مسبق بساعة',
    },
    {
      id: 'vip-mushakal',
      name: 'وجبة ديوان المدينة الخاصة (كتف خروف)',
      description: 'كتف خروف عراقي كامل مطهو تحت الأرض لمدة 5 ساعات على جمر حطب السمر، يقدم مع أرز المندي الفاخر، صوص الدقوس، شوربة اللحم الساخنة وسلطة خضروات طازجة.',
      price: '45,000',
      image: '/src/assets/images/mandi_hero_1781520996438.jpg',
      category: 'specials',
      badge: 'مذاق شيوخ 👑',
      servingSize: 'يكفي 3 - 4 أشخاص',
      preparationTime: 'يتطلب حجز مسبق بـ 30 دقيقة',
    },
  ];

  const categories = [
    { id: 'all', name: 'كل الوجبات' },
    { id: 'lamb', name: 'مندي لحوم بلدية' },
    { id: 'chicken', name: 'مندي دجاج طازج' },
    { id: 'family', name: 'الصواني العائلية' },
    { id: 'specials', name: 'وجبات ديوان المدينة' },
  ];

  const filteredDishes = activeCategory === 'all' 
    ? dishes 
    : dishes.filter(dish => dish.category === activeCategory);

  return (
    <section id="dishes" className="py-20 md:py-28 bg-[#fdfdfa] border-t border-b border-[#3B2417]/10 text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs text-gold-600 font-sans font-bold tracking-widest uppercase block">
            قائمتنا المميّزة وطعامنا الشهي
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-[#3B2417]">
            أطباقنا الرئيسية الفاخرة
          </h2>
          <div className="w-16 h-[2px] bg-gold-500 mx-auto mt-2" />
          <p className="text-gray-600 text-xs sm:text-sm max-w-xl mx-auto pt-2 font-sans">
            تمتع بتجربة نكهات المندي الأصلي المطهو على جمر حطب السمر العراقي الطازج يومياً. انقر على أي طبق لتفاصيل الطلب.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-none font-sans font-bold text-xs transition-all duration-300 cursor-pointer border ${
                activeCategory === cat.id
                  ? 'bg-[#3B2417] text-white border-[#3B2417]'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-[#3B2417]/40'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Dishes Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 justify-items-center"
        >
          <AnimatePresence mode="popLayout">
            {filteredDishes.map((dish) => (
              <motion.div
                layout
                key={dish.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-sm rounded-none bg-white border border-[#3B2417]/10 hover:border-gold-500 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group p-2.5"
              >
                {/* Dish Card Image Container */}
                <div className="relative h-48 overflow-hidden bg-gray-50 border border-gray-100">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  
                  {dish.badge && (
                    <span className="absolute top-2.5 right-2.5 bg-[#3B2417] text-white font-sans font-bold text-[9px] px-2 py-0.5 rounded-none shadow-sm">
                      {dish.badge}
                    </span>
                  )}

                  {/* Serving info chip top left */}
                  <span className="absolute top-2.5 left-2.5 bg-black/60 text-white font-semibold text-[9px] px-2 py-0.5 rounded-none backdrop-blur-sm flex items-center gap-1">
                    <Users className="w-3 h-3 text-gold-400" />
                    <span>{dish.servingSize}</span>
                  </span>
                </div>

                {/* Card Body */}
                <div className="pt-4 flex-1 flex flex-col text-right justify-between">
                  <div className="space-y-2">
                    {/* Price and Category Header inside Card */}
                    <div className="flex justify-between items-center text-xs flex-row-reverse border-b border-[#3B2417]/10 pb-2">
                      <div className="text-[#3B2417] font-serif font-black text-lg flex items-center gap-0.5">
                        <span className="text-[10px] font-sans font-semibold text-gray-550">د.ع</span>
                        <span className="tracking-wide text-gold-600">{dish.price}</span>
                      </div>
                      <span className="text-gray-500 font-sans font-bold bg-[#F5E6C8]/40 px-2 py-0.5 text-[9px]">
                        {dish.category === 'lamb' ? 'لحم بلدي' : dish.category === 'chicken' ? 'دجاج طازج' : dish.category === 'family' ? 'صانية عائلية' : 'وجبة خاصة'}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-serif font-bold text-[#3B2417] group-hover:text-gold-600 transition-colors pt-1">
                      {dish.name}
                    </h3>
                    
                    <p className="text-gray-600 text-xs leading-relaxed line-clamp-3">
                      {dish.description}
                    </p>
                  </div>

                  {/* Card Actions Footer */}
                  <div className="pt-4 border-t border-[#3B2417]/10 mt-4 flex items-center justify-between flex-row-reverse">
                    <button
                      onClick={() => onOrderClick(dish)}
                      className="flex items-center gap-1.5 px-4.5 py-2 bg-[#3B2417] hover:bg-gold-500 text-white hover:text-[#3B2417] font-sans font-bold text-[11px] rounded-none cursor-pointer transition-colors"
                    >
                      <span>حجز واطلب الآن</span>
                    </button>
                    
                    <span className="text-[10px] text-gray-500 font-sans font-semibold flex items-center gap-1">
                      <Clock className="w-3 h-3 text-gold-600" />
                      <span>{dish.preparationTime}</span>
                    </span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom trust advice */}
        <div className="mt-12 text-center bg-[#F5E6C8]/30 border border-[#3B2417]/10 rounded-none p-4 max-w-2xl mx-auto">
          <span className="text-xs text-[#3B2417] font-sans font-bold">
            💡 ملاحظة لزبائننا: جميع اللحوم المستخدمة بلدية 100% ويتم ذبحها في مسالخ البصرة المرخصة صباح كل يوم تحت إشراف بيطري كامل.
          </span>
        </div>

      </div>
    </section>
  );
}
