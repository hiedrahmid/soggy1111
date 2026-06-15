import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const whatsappUrl = 'https://wa.me/9647736900004?text=' + encodeURIComponent('مرحباً مطعم مندي المدينة، أود طلب مندي طازج من فضلك.');

  return (
    <div className="fixed bottom-6 left-6 z-40 pointer-events-auto">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 shadow-2xl text-white relative group cursor-pointer"
        title="اطلب مباشرة عبر واتساب"
      >
        {/* Glowing Pulsing Aura Effect */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-25" />
        
        {/* Glowing small notification badge */}
        <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-gold-500 rounded-full border-2 border-green-500 flex items-center justify-center">
          <span className="w-1.5 h-1.5 bg-[#3B2417] rounded-full" />
        </span>

        {/* Action Icon */}
        <MessageCircle className="w-7 h-7 fill-current text-white" />
        
        {/* Hover Tooltip label styled nicely */}
        <span className="absolute right-16 bg-[#3B2417] text-[#F5E6C8] text-xs font-bold px-3 py-1.5 rounded-xl border border-gold-500/20 shadow-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 pointer-events-none whitespace-nowrap">
          راسلنا واطلب الآن 💬
        </span>
      </motion.a>
    </div>
  );
}
