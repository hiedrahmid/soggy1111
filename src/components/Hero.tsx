import { motion } from 'motion/react';
import { Phone, MessageCircle, Clock, Award, ShieldCheck, Flame, ChevronDown } from 'lucide-react';

const logoImg = '/src/assets/images/mandi_logo_1781540172079.jpg';

export default function Hero() {
  const phoneNumber = '07736900004';
  const whatsappUrl = 'https://wa.me/9647736900004?text=' + encodeURIComponent('مرحباً مطعم مندي المدينة، أود الاستفسار عن الوجبات اليومية المتاحة والطلب.');

  // Generated authentic Mandi Hero Image
  const heroImage = '/src/assets/images/mandi_hero_1781520996438.jpg';

  return (
    <section id="home" className="relative min-h-screen bg-[#faf8f2] pt-28 pb-16 overflow-hidden flex items-center justify-center border-b border-[#3B2417]/10">
      {/* Dynamic Background Design Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gold-500/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-gold-500/5 blur-3xl" />
        {/* Subtle traditional grid overlay */}
        <div className="absolute inset-0 opacity-[0.015] bg-[radial-gradient(#3b2417_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center flex-row-reverse text-right">
          
          {/* Main Content Side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8 order-2 lg:order-1"
          >
            {/* Elite Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-none bg-[#F5E6C8]/40 border-r-2 border-gold-500 text-[#3B2417] text-xs sm:text-sm font-sans font-bold flex-row-reverse">
              <div className="w-5.5 h-5.5 rounded-none border border-gold-500 bg-[#3B2417] select-none flex items-center justify-center overflow-hidden shrink-0">
                <img
                  src={logoImg}
                  alt="مندي المدينة"
                  className="w-full h-full object-cover scale-102"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="tracking-wide">نكهة البصرة الأصيلة والمذاق التقليدي الفريد</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h2 className="text-4.5xl sm:text-5.5xl md:text-6.5xl font-serif font-bold text-[#3B2417] leading-tight">
                أفضل مندي في <span className="text-gold-600 relative inline-block">
                  البصرة
                  <span className="absolute bottom-2 right-0 left-0 h-[3px] bg-gold-500/30" />
                </span>
              </h2>
              <p className="text-base sm:text-lg text-gray-700 font-sans font-medium leading-relaxed max-w-2xl border-r border-[#3B2417]/15 pr-4">
                نكهات أصيلة، أرز حبة طويلة فاخر، ولحوم بلدية طازجة تذوب بالفم مطهوة تحت الأرض بالطريقة التقليدية على جمر الحطب العتيق.
              </p>
            </div>

            {/* Direct Prominent Number Display */}
            <div className="bg-white border border-[#3B2417]/10 rounded-lg p-5 flex flex-col sm:flex-row items-center justify-between shadow-sm flex-row-reverse max-w-xl gap-4">
              <div className="flex items-center gap-3.5 flex-row-reverse">
                <div className="p-3 bg-[#F5E6C8]/50 border border-[#3B2417]/10 rounded-md text-gold-700">
                  <Phone className="w-5.5 h-5.5 animate-bounce" />
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-wider text-[#3B2417]/60 font-bold block mb-0.5">احجز هاتفياً وتجنب الانتظار</span>
                  <a href={`tel:${phoneNumber}`} className="text-xl sm:text-2.5xl font-serif font-black text-[#3B2417] hover:text-gold-600 transition-colors tracking-wide">
                    {phoneNumber}
                  </a>
                </div>
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 border border-emerald-500/20 rounded-sm">
                متاح للتوصيل السريع لجميع مناطق البصرة
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl flex-row-reverse">
              <a
                href="#dishes"
                className="flex items-center justify-center gap-2.5 w-full sm:w-1/2 py-3.5 px-6 rounded-md bg-[#3B2417] hover:bg-gold-500 text-white hover:text-[#3B2417] font-semibold transition-all duration-300 transform hover:-translate-y-0.5 text-center cursor-pointer font-sans border border-[#3B2417]"
              >
                <Flame className="w-4 h-4" />
                <span>شاهد الأطباق واطلب</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full sm:w-1/2 py-3.5 px-6 rounded-md bg-white hover:bg-green-50 text-emerald-800 font-semibold border border-emerald-500/30 transition-all duration-300 transform hover:-translate-y-0.5 text-center cursor-pointer font-sans"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-800" />
                <span>اطلب عبر واتساب</span>
              </a>
            </div>

            {/* Trust Indicators in Horizontal Row */}
            <div className="grid grid-cols-3 gap-1 pt-6 border-t border-[#3B2417]/10 text-center max-w-xl">
              <div className="p-2 border-l border-[#3B2417]/10 flex flex-col items-center justify-center gap-1">
                <Flame className="w-5 h-5 text-gold-600" />
                <span className="text-[11px] font-bold text-[#3B2417]">طازج يومياً</span>
              </div>
              <div className="p-2 border-l border-[#3B2417]/10 flex flex-col items-center justify-center gap-1">
                <Award className="w-5 h-5 text-gold-600" />
                <span className="text-[11px] font-bold text-[#3B2417]">جودة ملكية عالية</span>
              </div>
              <div className="p-2 flex flex-col items-center justify-center gap-1">
                <Clock className="w-5 h-5 text-gold-600" />
                <span className="text-[11px] font-bold text-[#3B2417]">توصيل حار وسريع</span>
              </div>
            </div>

          </motion.div>

          {/* Premium Visual / Image Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="lg:col-span-5 flex justify-center order-1 lg:order-2"
          >
            <div className="relative w-full max-w-md lg:max-w-none">
              {/* Refined clean double-border frame shadow Decoration */}
              <div className="absolute inset-0 border border-gold-500/20 translate-x-4 translate-y-4 -z-10" />
              
              {/* The Real Generated Mandi Platter */}
              <div className="relative overflow-hidden border border-[#3B2417]/10 bg-white p-3 shadow-md">
                <img
                  src={heroImage}
                  alt="طبق مندي فاخر لحم تيس بلدي في البصرة"
                  className="w-full h-[380px] md:h-[480px] object-cover filter brightness-[1.02] contrast-[0.98] transition-all"
                  referrerPolicy="no-referrer"
                />
                
                {/* Clean, minimalist editorial description caption below the image */}
                <div className="mt-3 text-right border-t border-[#3B2417]/10 pt-3 flex items-start gap-2.5 flex-row-reverse">
                  <ShieldCheck className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-[#3B2417] font-sans">خروف بلدي حري طازج</h4>
                    <p className="text-[11px] text-gray-600 leading-normal mt-1">
                      نحضر وجباتنا اليومية باستخدام اللحوم البلدية العراقية المرباة في مزارعنا الخاصة لضمان المذاق المندي الأصلي.
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative Corner Lines */}
              <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-gold-500 pointer-events-none" />
              <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-gold-500 pointer-events-none" />
            </div>
          </motion.div>

        </div>
      </div>

      {/* Bounce Down Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-[#3B2417]/40 animate-bounce cursor-pointer flex flex-col items-center">
        <span className="text-[10px] tracking-wider mb-1 font-bold">تصفّح قائمتنا الفاخرة</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </section>
  );
}
