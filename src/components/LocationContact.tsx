import { motion } from 'motion/react';
import { MapPin, Phone, Clock, MessageCircle, HeartHandshake } from 'lucide-react';

export default function LocationContact() {
  const phoneNumber = '07736900004';
  const whatsappUrl = 'https://wa.me/9647736900004?text=' + encodeURIComponent('مرحباً مطعم مندي المدينة، أريد الاستفسار عن وجبات اليوم أو طلب حجز طاولة خارجية.');

  return (
    <section id="contact" className="py-20 md:py-28 bg-white overflow-hidden text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs sm:text-sm text-gold-600 font-extrabold tracking-widest uppercase block">
            يسعدنا استقبالكم وتلبية طلباتكم
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#3B2417]">
            تواصل معنا أو شرفنا بالزيارة
          </h2>
          <div className="w-24 h-1 bg-gold-500 rounded mx-auto mt-2" />
          <p className="text-gray-500 text-sm sm:text-base max-w-xl mx-auto pt-2">
            مستعدون لتوصيل أشهى أطباق المندي الساخنة لكافة مناطق البصرة وتلبية العزائم والديوانيات الكبرى بكامل الترتيب والجمال.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          
          {/* Contact Details Panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-between space-y-6 bg-[#FAF8F5] p-6 sm:p-10 rounded-3xl border border-gray-100 shadow-xl"
          >
            <div className="space-y-6">
              
              {/* Address details */}
              <div className="flex items-start gap-4 flex-row-reverse text-right">
                <div className="p-3.5 bg-gold-500/10 text-gold-600 rounded-none flex-shrink-0 border border-gold-500/30">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif font-black text-[#3B2417] text-lg">فروعنا الرسمية في البصرة</h3>
                  <div className="space-y-1.5 font-sans">
                    <p className="text-sm text-gray-800 font-bold flex items-center justify-start flex-row-reverse gap-2">
                      <span className="text-gold-600">➊</span>
                      <span>الفرع الأول: البصرة - الطويسة (فلكة العروسة)</span>
                    </p>
                    <p className="text-sm text-gray-800 font-bold flex items-center justify-start flex-row-reverse gap-2">
                      <span className="text-gold-600">➋</span>
                      <span>الفرع الثاني: الجزائر - حي عمان (مجاور فينيسيا)</span>
                    </p>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-sans">
                    العراق - محافظة البصرة الفيحاء. تسرنا زيارتكم في أي من فروعنا لتذوق ألذ المأكولات على مدار اليوم.
                  </p>
                </div>
              </div>

              {/* Operating Hours card */}
              <div className="flex items-start gap-4 flex-row-reverse text-right">
                <div className="p-3.5 bg-gold-500/10 text-gold-600 rounded-2xl flex-shrink-0 border border-gold-500/30">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-extrabold text-[#3B2417] text-base sm:text-lg">ساعات العمل الرسمية</h3>
                  <p className="text-sm text-[#3B2417] font-bold">يومياً: من 11:30 صباحاً إلى 12:00 منتصف الليل</p>
                  <p className="text-xs text-gray-500">مستمرون بتقديم وجبات الغداء، العصرونية، والعيدان طيلة أيام الأسبوع.</p>
                </div>
              </div>

              {/* Service Delivery info card */}
              <div className="flex items-start gap-4 flex-row-reverse text-right">
                <div className="p-3.5 bg-gold-500/10 text-gold-600 rounded-2xl flex-shrink-0 border border-gold-500/30">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-extrabold text-[#3B2417] text-base sm:text-lg">خدمة التوصيل السريع والجمعات</h3>
                  <p className="text-xs text-gray-500 leading-normal">
                    نوصل ساخناً بحافظات حرارية مخصصة لجميع الأحياء: الجبيلة، الطويسة، شارع الوفود، حي الحسين، الموفقية، الكورنيش، والزبير الفيحاء.
                  </p>
                </div>
              </div>

            </div>

            {/* Big Direct CTAs for high conversion rates */}
            <div className="pt-6 border-t border-gray-150 space-y-3.5">
              
              <div className="text-center p-3 sm:p-4 bg-white border border-gold-500/20 rounded-2xl">
                <span className="text-xs sm:text-sm text-gray-500 font-bold block mb-1">انقر للاتصال الهاتفي الفوري بنا</span>
                <a
                  href={`tel:${phoneNumber}`}
                  className="inline-flex items-center justify-center gap-2.5 bg-gold-500 hover:bg-gold-600 text-[#3B2417] font-black text-lg sm:text-2xl px-6 py-3 w-full rounded-xl transition-all duration-300 shadow-md pointer-events-auto cursor-pointer"
                >
                  <Phone className="w-5 h-5 text-[#3B2417] animate-bounce" />
                  <span>{phoneNumber}</span>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-xs sm:text-sm shadow-md transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-current text-white" />
                  <span>راسلنا على واتساب</span>
                </a>
                
                <a
                  href="https://maps.app.goo.gl/gmdKbzpf3XhSvQcN9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 font-extrabold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
                >
                  <span>الموقع الجغرافي</span>
                </a>
              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
