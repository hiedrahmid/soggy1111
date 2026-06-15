import { Facebook, Instagram, Phone, MapPin, Clock, Heart } from 'lucide-react';

const logoImg = '/src/assets/images/mandi_logo_1781540172079.jpg';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#22140c] text-[#F5E6C8]/90 border-t border-white/5 py-14 text-right font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 flex-row-reverse pb-12 border-b border-white/10">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2.5 flex-row-reverse justify-start">
              <div className="w-11 h-11 border border-white/10 bg-[#22140c] select-none flex items-center justify-center overflow-hidden">
                <img
                  src={logoImg}
                  alt="مندي المدينة"
                  className="w-full h-full object-cover scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-xl font-serif font-black text-white flex items-center gap-1 flex-row-reverse justify-start">
                <span className="text-gold-500">مندي</span>
                <span>المدينة بالبصرة</span>
              </h3>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm ml-auto font-sans">
              المطعم العراقي الشعبي الرائد في إعداد المندى التقليدي الحقيقي تحت الأرض على جمر حطب السمر. جودة المكونات، طراوة اللحم التيس، ونظافة المطبخ عهدنا الدائم لكم في البصرة الفيحاء.
            </p>
            {/* Social Icons row */}
            <div className="flex items-center gap-2 flex-row-reverse justify-start">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-none bg-white/5 border border-white/10 text-white hover:bg-gold-500 hover:text-[#3B2417] hover:border-gold-500 flex items-center justify-center transition-all"
                aria-label="رابط الفيسبوك"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-none bg-white/5 border border-white/10 text-white hover:bg-gold-500 hover:text-[#3B2417] hover:border-gold-500 flex items-center justify-center transition-all"
                aria-label="رابط إنستغرام"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-white font-serif font-black text-sm border-r border-gold-500 pr-2">تصفح سريع</h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-bold text-gray-400">
              <a href="#home" className="hover:text-gold-400 transition-colors">الرئيسية</a>
              <a href="#about" className="hover:text-gold-400 transition-colors">عن المطعم</a>
              <a href="#dishes" className="hover:text-gold-400 transition-colors">قائمة الطعام</a>
              <a href="#why-us" className="hover:text-gold-400 transition-colors">لماذا نحن؟</a>
              <a href="#testimonials" className="hover:text-gold-400 transition-colors">آراء الزوار</a>
              <a href="#gallery" className="hover:text-gold-400 transition-colors">معرض الصور</a>
            </div>
          </div>

          {/* Column 3: Local Contact Shortcuts */}
          <div className="space-y-4 text-xs text-gray-400">
            <h4 className="text-white font-serif font-black text-sm border-r border-gold-500 pr-2">تفاصيل الاتصال</h4>
            <div className="space-y-2">
              <a href="tel:07736900004" className="flex items-center gap-2 flex-row-reverse justify-start text-white hover:text-gold-400 transition-colors font-bold">
                <Phone className="w-3.5 h-3.5 text-gold-500" />
                <span>07736900004</span>
              </a>
              <div className="flex items-start gap-2 flex-row-reverse justify-start">
                <MapPin className="w-3.5 h-3.5 text-gold-500 mt-0.5" />
                <span className="flex flex-col gap-1 text-[11px] text-right text-white/95">
                  <span>الفرع الأول: البصرة - الطويسة (فلكة العروسة)</span>
                  <span>الفرع الثاني: الجزائر - حي عمان (مجاور فينيسيا)</span>
                </span>
              </div>
              <div className="flex items-center gap-2 flex-row-reverse justify-start">
                <Clock className="w-3.5 h-3.5 text-gold-500" />
                <span>11:30 ص - 12:00 م</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom copyright branding */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-400 gap-4 flex-row-reverse">
          <p>© {currentYear} مطعم مندي المدينة بالبصرة. جميع الحقوق محفوظة.</p>
          <p className="flex items-center gap-1 font-sans">
            <span>صُنع بحب لأهل البصرة الكرام</span>
            <Heart className="w-3 h-3 text-red-500 fill-current" />
          </p>
        </div>

      </div>
    </footer>
  );
}
