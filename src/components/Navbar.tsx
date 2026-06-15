import { useState, useEffect } from 'react';
import { Menu, X, Phone, Utensils, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const logoImg = '/src/assets/images/mandi_logo_1781540172079.jpg';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { title: 'الرئيسية', href: '#home' },
    { title: 'عن المطعم', href: '#about' },
    { title: 'الأطباق الرئيسية', href: '#dishes' },
    { title: 'لماذا نحن؟', href: '#why-us' },
    { title: 'آراء العملاء', href: '#testimonials' },
    { title: 'معرض الصور', href: '#gallery' },
    { title: 'موقعنا واتصالنا', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 text-charcoal-900 shadow-sm border-b border-[#3B2417]/10 backdrop-blur-md py-3'
            : 'bg-white/90 text-charcoal-900 border-b border-[#3B2417]/10 backdrop-blur-sm py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between flex-row-reverse">
            
            {/* Logo Group */}
            <a href="#home" className="flex items-center gap-2.5 flex-row-reverse">
              <div className="w-11 h-11 border border-gold-500 bg-[#3B2417] select-none flex items-center justify-center overflow-hidden">
                <img
                  src={logoImg}
                  alt="مندي المدينة"
                  className="w-full h-full object-cover scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-right">
                <h1 className="text-xl sm:text-2xl font-serif font-bold tracking-wide flex items-center gap-1">
                  <span className="text-gold-500">مندي</span>
                  <span className="text-[#3B2417]">المدينة</span>
                </h1>
                <p className="text-[9px] uppercase tracking-widest text-[#3B2417]/60 font-sans font-bold leading-none mt-0.5">فرع البصرة الأصيل</p>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8 flex-row-reverse">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-xs uppercase tracking-wider font-sans font-bold text-gray-800 transition-all duration-200 relative py-1 hover:text-gold-600 group"
                >
                  {item.title}
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500 origin-right transform scale-x-0 transition-transform duration-200 group-hover:scale-x-100" />
                </a>
              ))}
            </nav>

            {/* Direct Phone Call Button */}
            <div className="hidden sm:flex items-center gap-3 flex-row-reverse">
              <a
                href="https://wa.me/9647736900004"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-md text-emerald-800 bg-emerald-50 hover:bg-emerald-100 text-xs font-bold border border-emerald-500/20 transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-800" />
                <span>واتساب</span>
              </a>
              <a
                href="tel:07736900004"
                className="flex items-center gap-2 px-4.5 py-2.5 rounded-md text-white bg-[#3B2417] hover:bg-gold-500 hover:text-[#3B2417] text-xs font-bold transition-all duration-200"
              >
                <Phone className="w-3.5 h-3.5 text-current animate-bounce" />
                <span>اتصل واطلب: 07736900004</span>
              </a>
            </div>

            {/* Mobile Nav Toggle */}
            <div className="flex lg:hidden items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-md hover:bg-gray-100 text-[#3B2417] transition-colors"
                aria-label="القائمة"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-45 bg-black/60 backdrop-blur-sm"
            />

            {/* Side Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[80%] max-w-sm bg-white text-right p-6 shadow-2xl flex flex-col"
            >
              {/* Drawer Top */}
              <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-5">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-xl bg-gray-100 text-[#3B2417] hover:bg-gold-500 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2.5 flex-row-reverse">
                  <div className="w-9 h-9 border border-gold-500 bg-[#3B2417] select-none flex items-center justify-center overflow-hidden">
                    <img
                      src={logoImg}
                      alt="مندي المدينة"
                      className="w-full h-full object-cover scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="font-serif font-bold text-lg text-[#3B2417]">مندي المدينة</span>
                </div>
              </div>

              {/* Drawer Links */}
              <div className="flex-1 space-y-4">
                {menuItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2.5 px-4 rounded-xl text-base font-bold text-gray-700 hover:bg-[#F5E6C8]/30 hover:text-gold-600 transition-all border-r-4 border-transparent hover:border-gold-500"
                  >
                    {item.title}
                  </a>
                ))}
              </div>

              {/* Drawer Bottom Action Buttons */}
              <div className="mt-auto space-y-3 pt-6 border-t border-gray-100">
                <a
                  href="tel:07736900004"
                  className="flex items-center justify-center gap-3 w-full py-3.5 rounded-xl bg-[#3B2417] hover:bg-[#5C3F32] text-white font-bold shadow-md transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold-400" />
                  <span>اتصل للطلب هاتفياً</span>
                </a>
                <a
                  href="https://wa.me/9647736900004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-3.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>اطلب عبر الـواتسـاب</span>
                </a>
                <p className="text-[10px] text-center text-gray-400">ساعات العمل: 11:30 ص - 12:00 م</p>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
