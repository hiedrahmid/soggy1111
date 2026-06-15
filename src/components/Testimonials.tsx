import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShieldCheck, ChevronRight, ChevronLeft, Quote } from 'lucide-react';
import { Testimonial } from '../types';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 'rev-1',
      name: 'الحاج جاسم محمد السعدي',
      role: 'زبون دائم',
      rating: 5,
      text: 'لحم المندي تيس بلدي صدق يذوب بالعظم، والرز مبهر بطريقة مو طبيعية نكهة السمر واضحة جداً. نظافة وترتيب الأكل يبيض الوجه كدام الضيوف بالديوانية. أنصح بمندي اللحم خيار رقم واحد بالبصرة.',
      date: 'منذ يومين',
      city: 'الجبيلة - البصرة',
    },
    {
      id: 'rev-2',
      name: 'د. سارة عبد الرضا البدر',
      role: 'مراجعة طعام محلية',
      rating: 5,
      text: 'جربنا مندي الدجاج المشوي شواية ذهبية لجمعة العائلة، صراحة التتبيلة غنية جداً بالليمون والبهارات الهادئة والجلد مقرمش ولذيذ. التوصيل لشارع الوفود جان سريع جداً والأكل حار كأنك كاعد بالمطعم.',
      date: 'منذ أسبوع',
      city: 'الطويسة - البصرة',
    },
    {
      id: 'rev-3',
      name: 'المهندس علي الحسيني',
      role: 'زبون وفي للوجبات الخاصة',
      rating: 5,
      text: 'صينية مندي التيس والمشكل تبيض الوجه بالمناسبات. شغلهم جداً مرتب وراقي، اللحم طري وجداً ترف بهالشي ما شفت برقي ونظافة مندي المدينة بغير مطعم. يستاهلون خمس نجمات بكل جدارة.',
      date: 'منذ أسبوعين',
      city: 'شارع الوفود - البصرة',
    },
    {
      id: 'rev-4',
      name: 'أم جعفر الربيعي',
      role: 'ربة منزل',
      rating: 5,
      text: 'التوصيل حيل سريع والعلب والحافظات المستخدمة نظيفة ومرتبة وتحافظ على الحرارة. مبهورة بالرز حبة طويلة خفيف عالمعدة ومو دهين زيادة، كمية اللحم زينة ومكفية وموفية والسعر مقبول حيل.',
      date: 'منذ شهر',
      city: 'حي الحسين - البصرة',
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: rating }).map((_, i) => (
      <Star key={i} className="w-4 h-4 text-gold-500 fill-gold-500" />
    ));
  };

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#faf8f2] border-t border-b border-[#3B2417]/10 text-right overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs text-gold-600 font-sans font-bold tracking-widest uppercase block">
            ثقة زبائننا الكرام تاج على رؤوسنا
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-[#3B2417]">
            ماذا يقول أهل البصرة عن مندي المدينة؟
          </h2>
          <div className="w-16 h-[2px] bg-gold-500 mx-auto mt-2" />
          <p className="text-gray-600 text-xs sm:text-sm max-w-xl mx-auto pt-2 font-sans">
            نفخر بتقييمات زبائننا التي تتجاوز الـ 4.9 نجمة عبر خرائط غوغل وتطبيقات التوصيل. شهاداتكم الدافع لتقديم الأفضل دوماً.
          </p>
        </div>

        {/* Detailed Testimonial Display Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Dashboard Aggregator Card Left */}
          <div className="lg:col-span-4 bg-white rounded-none p-8 border border-[#3B2417]/10 shadow-sm text-center space-y-6 flex flex-col items-center justify-center relative overflow-hidden">
            <span className="text-[#3B2417] bg-[#F5E6C8]/40 border-r-2 border-gold-500 text-[10px] font-sans font-bold uppercase px-3 py-1.5 inline-flex items-center gap-1.5 rounded-none">
              <ShieldCheck className="w-4 h-4 text-gold-700" />
              <span>تقييمات موثقة ومطابقة</span>
            </span>

            <div className="space-y-1">
              <span className="text-6xl font-serif font-black text-[#3B2417] block tracking-tight">4.9</span>
              <div className="flex gap-1 justify-center py-2">
                {renderStars(5)}
              </div>
              <span className="text-[10px] text-gray-500 font-sans font-bold block">بناءً على أكثر من 1,200 زبون في البصرة</span>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed font-sans">
              جميع التقييمات مستخرجة بعناية وشعور بالامتنان من صفحات التواصل الاجتماعي الرسمية الخاصة بالمطعم في العراق.
            </p>

            <div className="pt-4 border-t border-[#3B2417]/10 w-full grid grid-cols-2 gap-2 text-right">
              <div>
                <span className="text-base font-serif font-bold text-[#3B2417] block">98%</span>
                <span className="text-[9px] text-gray-550 font-sans font-bold">نسبة إعادة الطلب</span>
              </div>
              <div>
                <span className="text-base font-serif font-bold text-[#3B2417] block">15 دقيقة</span>
                <span className="text-[9px] text-gray-550 font-sans font-bold">متوسط جاهزية الوجبة</span>
              </div>
            </div>
          </div>

          {/* Testimonial Active Display Right Slider */}
          <div className="lg:col-span-8 relative">
            
            {/* Background design big quote icon */}
            <div className="absolute -top-12 -left-4 text-gold-500/10 pointer-events-none select-none">
              <Quote className="w-32 h-32 transform rotate-180" />
            </div>

            {/* Slider cards with AnimatePresence */}
            <div className="relative min-h-[285px] w-full flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-none p-6 sm:p-10 border border-[#3B2417]/10 shadow-sm text-right space-y-6 w-full relative"
                >
                  <div className="flex justify-between items-start flex-row-reverse flex-wrap gap-4">
                    
                    {/* Stars and date */}
                    <div className="space-y-1">
                      <div className="flex gap-1 justify-end">
                        {renderStars(testimonials[currentIndex].rating)}
                      </div>
                      <span className="text-[10px] text-gray-500 font-sans font-bold block">{testimonials[currentIndex].date}</span>
                    </div>

                    {/* Customer Profile Banner */}
                    <div className="flex items-center gap-3.5 flex-row-reverse text-right">
                      <div className="w-10 h-10 rounded-none bg-[#F5E6C8]/40 text-[#3B2417] flex items-center justify-center text-sm font-serif font-black border border-[#3B2417]/10">
                        {testimonials[currentIndex].name.slice(0, 2)}
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-[#3B2417] text-base">{testimonials[currentIndex].name}</h4>
                        <div className="flex items-center gap-1.5 justify-end mt-0.5">
                          <span className="inline-block w-1.5 h-1.5 bg-gold-500"></span>
                          <span className="text-[11px] text-gold-700 font-sans font-bold">{testimonials[currentIndex].city}</span>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Review Text Body */}
                  <blockquote className="text-gray-700 text-sm leading-relaxed font-sans font-medium">
                    " {testimonials[currentIndex].text} "
                  </blockquote>

                  {/* Verified purchaser tag */}
                  <div className="pt-4 border-t border-[#3B2417]/10 flex items-center justify-end gap-1 text-[11px] text-emerald-800 font-sans font-bold">
                    <span>زبون موثق ومسجل في سجل طلبات الهاتف</span>
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-start gap-2 mt-6">
              <button
                onClick={handlePrev}
                className="p-3 rounded-none bg-white hover:bg-[#3B2417] border border-[#3B2417]/10 hover:border-[#3B2417] text-[#3B2417] hover:text-white shadow-sm transition-colors cursor-pointer"
                aria-label="المراجعة السابقة"
              >
                <ChevronLeft className="w-4 h-4 text-current" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 rounded-none bg-white hover:bg-[#3B2417] border border-[#3B2417]/10 hover:border-[#3B2417] text-[#3B2417] hover:text-white shadow-sm transition-colors cursor-pointer"
                aria-label="المراجعة التالية"
              >
                <ChevronRight className="w-4 h-4 text-current" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
