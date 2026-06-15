import { motion } from 'motion/react';
import { Award, Flame, FlameKindling, ShieldAlert, BadgeCheck, Compass } from 'lucide-react';

export default function About() {
  const interiorImage = '/src/assets/images/restaurant_atmosphere_1781521044167.jpg';

  return (
    <section id="about" className="py-20 md:py-28 bg-[#fdfdfa] overflow-hidden text-right border-b border-[#3B2417]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center flex-row-reverse">
          
          {/* Ambiance Image Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="relative">
              {/* Outer decorative borders representing premium Arabic art framing */}
              <div className="absolute inset-4 border border-gold-500/30 rounded-none -z-1 pointer-events-none transform -rotate-1" />
              
              <div className="relative rounded-none overflow-hidden border border-[#3B2417]/10 bg-white p-2 shadow-md">
                <img
                  src={interiorImage}
                  alt="الأجواء الداخلية الفاخرة لمطعم مندي المدينة بالبصرة"
                  className="w-full h-[380px] md:h-[460px] object-cover filter brightness-[1.01]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B2417]/50 to-transparent" />
                
                {/* Visual statistics badge inside the image */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 rounded-none p-4 border-r-2 border-gold-500 shadow-sm text-right">
                  <span className="text-xl font-serif font-bold text-[#3B2417] block">مفتوح عوائل وعزاب</span>
                  <p className="text-[11px] text-gray-550 mt-1 font-sans">نسعى لتوفير أعلى درجات الخصوصية والراحة التامة لجميع زبائننا الكرام.</p>
                </div>
              </div>

              {/* Decorative corner indicators instead of circles */}
              <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b border-r border-[#3B2417]/20 pointer-events-none" />
            </div>
          </motion.div>

          {/* About Stories & Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 order-1 lg:order-2"
          >
            <div className="space-y-2">
              <span className="text-xs text-gold-600 font-sans font-bold tracking-widest uppercase block">
                تاريخنا وسر صنعتنا
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#3B2417]">
                حكايتنا مع المندي بلشت من العشق للأصالة
              </h2>
              <div className="w-16 h-[2px] bg-gold-500 mt-3" />
            </div>

            <p className="text-gray-700 leading-relaxed text-sm sm:text-base font-sans font-medium">
              في مطعم <strong className="text-[#3B2417] font-bold">مندي المدينة</strong> بالبصرة، نحن لا نقوم بطهي الطعام فحسب، بل نصون إرثاً وتاريخاً لطريقة الطهي العربية العريقة. نتحرى الدقة المتناهية التي تبدأ منذ لحظة انتقاء المواشي المحلية الفتية، مروراً بعمليات غسيلها وتتبيلها بخلطة عطرية سرية مجهزة طازجاً، وانتهاءً بطهيها في باطن الأرض بالطريقة التقليدية الصارمة.
            </p>

            <p className="text-gray-650 leading-relaxed text-xs sm:text-sm font-sans">
              نحن نؤمن بأن المندي الحقيقي يحتاج إلى نيران هادئة ورعاية متواصلة؛ لذا نسجيه داخل براميل طينية محكمة الإغلاق تحت الأرض ليحترق جمر حطب السمر بكل هدوء. تنساب قطرات الدهون الطبيعية الدافئة من اللحم مباشرة فوق حبّات أرز البسمتي الذهبي الفاخر لتكسبه نكهة تدخين مهيبة ومذاقاً يسلب الألباب.
            </p>

            {/* Crucial highlights with beautiful icons */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
              
              <div className="p-4 rounded-none border border-[#3B2417]/10 bg-white hover:border-gold-500 transition-all text-right">
                <div className="w-8 h-8 rounded-none bg-[#F5E6C8]/40 text-[#3B2417] flex items-center justify-center mb-3">
                  <Award className="w-4.5 h-4.5 text-gold-700" />
                </div>
                <h3 className="font-serif font-bold text-[#3B2417] text-sm mb-1">جودة المكونات</h3>
                <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
                  نقاوم استخدام اللحوم المستوردة والمجمدة؛ ذبائحنا عراقية حمراء طازجة تذبح صباح كل يوم تحت إشراف صحي.
                </p>
              </div>

              <div className="p-4 rounded-none border border-[#3B2417]/10 bg-white hover:border-gold-500 transition-all text-right">
                <div className="w-8 h-8 rounded-none bg-[#F5E6C8]/40 text-[#3B2417] flex items-center justify-center mb-3">
                  <FlameKindling className="w-4.5 h-4.5 text-gold-700" />
                </div>
                <h3 className="font-serif font-bold text-[#3B2417] text-sm mb-1">الطهي التقليدي</h3>
                <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
                  لا نعتمد على الأفران الحديثة بل نلتزم ببيت الطين القديم وحفرة الحطب تحت الأرض لتحقيق التدخين المثالي.
                </p>
              </div>

              <div className="p-4 rounded-none border border-[#3B2417]/10 bg-white hover:border-gold-500 transition-all text-right">
                <div className="w-8 h-8 rounded-none bg-[#F5E6C8]/40 text-[#3B2417] flex items-center justify-center mb-3">
                  <Compass className="w-4.5 h-4.5 text-gold-700" />
                </div>
                <h3 className="font-serif font-bold text-[#3B2417] text-sm mb-1">أعوام من الخبرة</h3>
                <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
                  يشرف على تحضير الوجبات مندي شيفات متوارثون يعلمون أدق الأسرار وتوقيتات نضوج اللحم الذهبي بدقة متناهية.
                </p>
              </div>

            </div>

            {/* Quick action info row */}
            <div className="pt-6 border-t border-[#3B2417]/10 flex items-center justify-between flex-row-reverse flex-wrap gap-4">
              <div className="flex items-center gap-2 flex-row-reverse text-right">
                <BadgeCheck className="w-5 h-5 text-gold-600" />
                <span className="text-xs text-gray-700 font-sans font-bold">حاصلون على شهادة الجودة والنظافة الصحية في البصرة</span>
              </div>
              <a href="#contact" className="text-gold-700 hover:text-gold-600 text-xs font-bold font-sans flex items-center gap-1 flex-row-reverse">
                <span>تفضل بزيارتنا ←</span>
              </a>
            </div>

          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
