import { motion } from 'motion/react';
import { Phone, MessageCircle, Flame, Star } from 'lucide-react';

export default function FinalCTA() {
  const phoneNumber = '07736900004';
  const whatsappUrl = 'https://wa.me/9647736900004?text=' + encodeURIComponent('مرحباً مطعم مندي المدينة، أريد طلب وجبة مندي من قائمة الطعام الفاخرة.');

  return (
    <section className="relative py-24 bg-[#3B2417] overflow-hidden text-center text-white border-t-2 border-gold-500">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[600px] h-[300px] rounded-full bg-gold-500/10 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#d4a017_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        
        {/* Decorative Golden Star Cluster */}
        <div className="flex justify-center gap-1.5 text-gold-500">
          <Star className="w-4 h-4 fill-current" />
          <Star className="w-5 h-5 fill-current -translate-y-2 text-gold-400" />
          <Star className="w-4 h-4 fill-current" />
        </div>

        {/* Headlines */}
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-white leading-tight">
            اطلب أشهى أطباق المندي الآن
          </h2>
          <p className="text-[#F5E6C8]/90 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-sans">
            لا تتردد في خوض هذه التجربة الفاخرة اليوم! الأصدقاء يجتمعون، والعائلة تستأنس بجمعية مندي اللحم البلدي والدجاج المدخن المطهو تحت الأرض بحطب السمر.
          </p>
        </div>

        {/* Small alert of freshly prepared meat times */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-none bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-sans font-bold mx-auto">
          <Flame className="w-4 h-4 text-gold-500 animate-pulse" />
          <span>وجباتنا طازجة ومحدودة العدد؛ اطلب الآن لضمان الحصة!</span>
        </div>

        {/* Giant CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto justify-center pt-2">
          
          <a
            href={`tel:${phoneNumber}`}
            className="flex items-center justify-center gap-2.5 py-4 px-6 rounded-none bg-gold-500 hover:bg-gold-600 text-[#3B2417] font-sans font-black text-sm uppercase tracking-wider transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Phone className="w-4 h-4 text-[#3B2417]" />
            <span>اتصل الآن واطلب</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 py-4 px-6 rounded-none bg-[#25D366] hover:bg-[#20ba59] text-white font-sans font-black text-sm uppercase tracking-wider transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>اطلب عبر واتساب</span>
          </a>

        </div>

        {/* Prompt reminder */}
        <div className="pt-3 text-xs text-[#F5E6C8]/60 font-sans font-medium">
          متوسط زمن توصيل الطلبية: من <span className="text-gold-400 font-bold">20 إلى 30 دقيقة</span> لكافه مناطق البصرة الرئيسية.
        </div>

      </div>
    </section>
  );
}
