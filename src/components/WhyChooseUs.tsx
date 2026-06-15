import { motion } from 'motion/react';
import { ChefHat, Flame, Zap, ShieldCheck, Coins, Sparkles, Award } from 'lucide-react';
import { Feature } from '../types';

export default function WhyChooseUs() {
  const features: Feature[] = [
    {
      id: 'fresh-meat',
      title: 'لحوم بلدية طازجة يومياً',
      description: 'لا نعتمد إطلاقاً على أي لحوم مستوردة أو مثلجة. جميع ذبائحنا خراف تيس ونعيمي عراقية بلدية تذبح وتورد يومياً من مسالخ مرخصة في البصرة.',
      icon: 'ShieldCheck',
    },
    {
      id: 'wood-fire',
      title: 'طهي أصيل على حطب السمر',
      description: 'نلتزم بالتقاليد العريقة للطهي تحت الأرض في حفر الطين المحكمة، مستخدمين حطب السمر الأصيل الذي يمنح اللحم نكهة تفحّم ذكية تفوق التوقعات.',
      icon: 'Flame',
    },
    {
      id: 'quality-rice',
      title: 'أرز بسمتي فاخر حبة طويلة',
      description: 'نختار أجود أنواع أرز البسمتي الهندي الكلاسيكي حبة طويلة وندلكه بنكهة دهن اللحم الطبيعي المنساب أثناء الطهي ليعطيك حبة ناصعة وطعماً لا يقارن.',
      icon: 'ChefHat',
    },
    {
      id: 'fast-hot',
      title: 'توصيل سريع ساخن في حافظات نقالة',
      description: 'نمتلك أسطول سيارات دراجات توصيل مجهزة لجميع مناطق البصرة لضمان وصول المندي لبيتك وهو ساخن جداً كأنه خرج من حفرة المندي في هذه اللحظة.',
      icon: 'Zap',
    },
    {
      id: 'best-prices',
      title: 'أسعار مناسبة لجميع العوائل والجمعات',
      description: 'نقدم قيمة غذائية فاخرة تلائم جمعات الأسر والمناسبات السعيدة مع الحفاظ التام على الأسعار التنافسية المناسبة ليدوم رضاكم التام.',
      icon: 'Coins',
    },
    {
      id: 'authentic-taste',
      title: 'نكهات أصيلة متوارثة ومضمونة',
      description: 'تتبيلتنا السرية وخبرة طهاتنا الممتدة لأجيال تعكس المفهوم الحقيقي والشعبي للمندي اليمني الأصيل على أراضي البصرة العريقة.',
      icon: 'Sparkles',
    },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-gold-600" />;
      case 'Flame': return <Flame className="w-5 h-5 text-gold-600" />;
      case 'ChefHat': return <ChefHat className="w-5 h-5 text-gold-600" />;
      case 'Zap': return <Zap className="w-5 h-5 text-gold-600" />;
      case 'Coins': return <Coins className="w-5 h-5 text-gold-600" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-gold-600" />;
      default: return <Award className="w-5 h-5 text-gold-600" />;
    }
  };

  return (
    <section id="why-us" className="py-20 md:py-28 bg-[#faf8f2] border-b border-[#3B2417]/10 text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs text-gold-600 font-sans font-bold tracking-widest uppercase block">
            سر جودتنا ولماذا يثق بنا الجميع
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-[#3B2417]">
            لماذا يختار زبائننا "مندي المدينة"؟
          </h2>
          <div className="w-16 h-[2px] bg-gold-500 mx-auto mt-2" />
          <p className="text-gray-600 text-xs sm:text-sm max-w-xl mx-auto pt-2 font-sans">
            تمتزج الخبرة المتوارثة مع الدقة البالغة لنصنع وجبة من المندي الحقيقي تعيد تعريف الجودة والأصالة في البصرة.
          </p>
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className="p-6 sm:p-8 rounded-none bg-white border border-[#3B2417]/10 hover:border-gold-500 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-start text-right group"
            >
              {/* Icon Container */}
              <div className="w-10 h-10 border border-[#3B2417]/10 rounded-none bg-[#F5E6C8]/30 flex items-center justify-center mb-6 text-gold-600 group-hover:bg-[#3B2417] group-hover:text-white transition-all duration-300">
                {getIcon(feature.icon)}
              </div>

              {/* Text */}
              <h3 className="text-base sm:text-lg font-serif font-bold text-[#3B2417] mb-3 group-hover:text-gold-600 transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 text-xs leading-relaxed font-sans">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Quick assurance info footer badge */}
        <div className="mt-16 bg-[#3B2417] text-white rounded-none p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6 flex-row-reverse text-right relative overflow-hidden border border-[#3B2417]/25">
          <div className="absolute top-0 left-0 w-32 h-32 rounded-full bg-gold-500/10 blur-xl pointer-events-none" />
          
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#F5E6C8]">احصل على ضمان الرضا الكامل لوجبتك</h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-2xl font-sans">
              إن لم تجد لحم المندي طرياً وذائباً كالهباء، والرز مبهّراً بنكهة المدخن النقية المفضلة لديك، يمكنك التواصل مع إدارتنا فوراً وسنقوم بتبديل دبل الطلب أو استرداد كامل المبلغ بابتسامة تامة!
            </p>
          </div>

          <a 
            href="#contact" 
            className="flex-shrink-0 bg-gold-600 hover:bg-gold-500 text-[#3B2417] font-sans font-bold text-xs sm:text-sm px-6 py-3.5 rounded-none shadow-md transition-all"
          >
            تذوقه اليوم
          </a>
        </div>

      </div>
    </section>
  );
}
