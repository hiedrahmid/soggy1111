import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Phone, MessageCircle, Clock, Award, Users, MapPin, User, FileText, Calendar } from 'lucide-react';
import { Dish } from '../types';

interface OrderModalProps {
  dish: Dish | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function OrderModal({ dish, isOpen, onClose }: OrderModalProps) {
  if (!dish) return null;

  const phoneNumber = '07736900004';
  const rawPrice = parseInt(dish.price.replace(/,/g, ''), 10);

  // Form states
  const [quantity, setQuantity] = useState<number>(1);
  const [orderType, setOrderType] = useState<'delivery' | 'pickup' | 'dinein'>('delivery');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [deliveryAddress, setDeliveryAddress] = useState<string>('');
  const [dineInPersons, setDineInPersons] = useState<string>('2');
  const [dineInTime, setDineInTime] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  // Reset form when modal opens with a new dish
  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setOrderType('delivery');
      setCustomerName('');
      setCustomerPhone('');
      setDeliveryAddress('');
      setDineInPersons('2');
      setDineInTime('');
      setNotes('');
    }
  }, [isOpen, dish]);

  const incrementQuantity = () => setQuantity(prev => (prev < 20 ? prev + 1 : prev));
  const decrementQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : prev));

  const totalPrice = rawPrice * quantity;

  // Generate WhatsApp message and redirect URL
  const getWhatsAppUrl = () => {
    const formattedTotal = totalPrice.toLocaleString('en-US') + ' د.ع';
    
    let text = `مرحباً مطعم مندي المدينة بالبصرة 🌟\n`;
    text += `أود تأكيد الحجز والطلب الآتي عبر موقعكم الإلكتروني:\n\n`;
    
    text += `🍽️ الوجبة: *${dish.name}*\n`;
    text += `🔢 الكمية: *${quantity} وجبة*\n`;
    text += `👤 الاسم الكريم: *${customerName.trim() ? customerName.trim() : 'لم يحدد بعد'}*\n`;
    text += `📱 رقم الموبايل: *${customerPhone.trim() ? customerPhone.trim() : 'لم يحدد بعد'}*\n`;
    
    if (orderType === 'delivery') {
      text += `📍 نوع الطبق: *توصيل دليفري للمنزل 🛵*\n`;
      text += `🏠 عنوان التوصيل: *${deliveryAddress.trim() ? deliveryAddress.trim() : 'لم يحدد بعد'}*\n`;
    } else if (orderType === 'pickup') {
      text += `📍 نوع الطبق: *استلام سفري مباشر من المطعم 🛍️*\n`;
    } else {
      text += `📍 نوع الطبق: *حجز طاولة مسبق (محلي بالصالة) 🍽️*\n`;
      text += `👥 عدد الحضور: *${dineInPersons} أشخاص*\n`;
      text += `⏱️ وقت الحضور المأمول: *${dineInTime.trim() ? dineInTime.trim() : 'خلال نصف ساعة'}*\n`;
    }
    
    if (notes.trim()) {
      text += `📝 ملاحظات خاصة: _${notes.trim()}_\n`;
    }
    
    text += `\n💰 الحساب الإجمالي المتوقع: *${formattedTotal}*\n`;
    text += `⏳ وقت التجهيز المتوقع للطلب: *${dish.preparationTime}*\n\n`;
    text += `يرجى تأكيد الحجز والمباشرة بالتجهيز للطلب وشكراً جزيلاً لكم! ❤️`;
    
    return `https://wa.me/9647736900004?text=${encodeURIComponent(text)}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#3B2417]/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 15 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-none bg-white shadow-2xl border border-[#3B2417]/10 text-right font-sans"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 left-4 z-10 p-1.5 rounded-none bg-black/60 text-white hover:bg-gold-500 hover:text-[#3B2417] transition-all cursor-pointer border border-white/10"
              aria-label="إغلاق"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            {/* Dish Image Header */}
            <div className="relative h-44 w-full bg-[#3B2417]">
              <img
                src={dish.image}
                alt={dish.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3B2417] via-[#3B2417]/40 to-transparent" />
              {dish.badge && (
                <span className="absolute top-4 right-4 bg-[#3B2417] text-white font-sans font-bold text-[9px] px-2.5 py-0.5 rounded-none border border-gold-500/20">
                  {dish.badge}
                </span>
              )}
              
              <div className="absolute bottom-3 right-5 left-5 text-white text-right">
                <span className="text-[10px] text-gold-400 font-bold uppercase tracking-wider block">
                  {dish.category === 'lamb' ? 'مندي لحم بلدي عراقي فاخر' : dish.category === 'chicken' ? 'مندي دجاج مدخن بالبصرة' : 'عزائم ومقاصير ديوان المدينة'}
                </span>
                <h3 className="text-xl font-serif font-bold mt-0.5 text-[#F5E6C8]">{dish.name}</h3>
              </div>
            </div>

            {/* Modal Body / Scrollable Form */}
            <div className="p-5 sm:p-6 space-y-5">
              
              {/* SECTION 1: Dish details quick look */}
              <div className="flex justify-between items-center border-b border-[#3B2417]/10 pb-3 flex-row-reverse text-right">
                <div className="text-[#3B2417] font-serif font-black text-xl flex items-center gap-0.5">
                  <span className="text-[10px] text-gray-500 font-normal ml-1">السعر الأصلي:</span>
                  <span className="text-xs font-semibold text-gray-500">د.ع</span>
                  <span className="text-[#3B2417] text-lg font-serif">{dish.price}</span>
                </div>
                
                <span className="text-[10px] text-gold-700 font-bold bg-[#F5E6C8]/40 px-2 py-0.5 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-gold-600" />
                  <span>تجهيز: {dish.preparationTime}</span>
                </span>
              </div>

              {/* FORM FIELDS */}
              <div className="space-y-4 text-right">
                
                {/* Field 1: Quantity selector with big Counter */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">حدد كمية الوجبات المطلوبة:</label>
                  <div className="flex items-center justify-between border border-[#3B2417]/10 p-2 bg-gray-50 flex-row-reverse">
                    <span className="text-xs text-gray-500 font-medium">({dish.servingSize})</span>
                    
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={decrementQuantity}
                        className="w-8 h-8 rounded-none border border-[#3B2417]/10 bg-white hover:bg-gold-500 hover:text-[#3B2417] flex items-center justify-center text-sm font-bold transition-all"
                      >
                        -
                      </button>
                      <span className="text-base font-serif font-black text-[#3B2417] w-6 text-center">{quantity}</span>
                      <button
                        type="button"
                        onClick={incrementQuantity}
                        className="w-8 h-8 rounded-none border border-[#3B2417]/10 bg-white hover:bg-gold-500 hover:text-[#3B2417] flex items-center justify-center text-sm font-bold transition-all"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Field 2: Order Type Selector (Segmented Tabs style) */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">طريقة استلام وحجز وجبتك اليوم:</label>
                  <div className="grid grid-cols-3 gap-1 bg-gray-100 p-1">
                    <button
                      type="button"
                      onClick={() => setOrderType('delivery')}
                      className={`py-2 text-[11px] font-bold text-center tracking-tight transition-all uppercase rounded-none ${
                        orderType === 'delivery'
                          ? 'bg-[#3B2417] text-white'
                          : 'bg-white text-gray-600 hover:text-[#3B2417]'
                      }`}
                    >
                      🛵 توصيل للمنزل
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => setOrderType('pickup')}
                      className={`py-2 text-[11px] font-bold text-center tracking-tight transition-all uppercase rounded-none ${
                        orderType === 'pickup'
                          ? 'bg-[#3B2417] text-white'
                          : 'bg-white text-gray-600 hover:text-[#3B2417]'
                      }`}
                    >
                      🛍️ استلام سفري
                    </button>

                    <button
                      type="button"
                      onClick={() => setOrderType('dinein')}
                      className={`py-2 text-[11px] font-bold text-center tracking-tight transition-all uppercase rounded-none ${
                        orderType === 'dinein'
                          ? 'bg-[#3B2417] text-white'
                          : 'bg-white text-gray-600 hover:text-[#3B2417]'
                      }`}
                    >
                      🍽️ حجز محلي
                    </button>
                  </div>
                </div>

                {/* Field 3: Receiver Name */}
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-bold text-gray-700 mb-1">الاسم الكريم وصاحب الطلب:</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                      <User className="w-3.5 h-3.5" />
                    </span>
                    <input
                      id="modal-name"
                      type="text"
                      className="w-full pl-3 pr-8.5 py-2 text-xs border border-[#3B2417]/10 focus:border-gold-500 outline-none text-right bg-white"
                      placeholder="املاء اسمك هنا (مثال: أبو دحام البصري)"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />
                  </div>
                </div>

                {/* Field 4: Phone Number */}
                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-bold text-gray-700 mb-1">رقم الموبايل للتواصل والتنسيق مع السائق أو الصالة:</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                      <Phone className="w-3.5 h-3.5" />
                    </span>
                    <input
                      id="modal-phone"
                      type="tel"
                      className="w-full pl-3 pr-8.5 py-2 text-xs border border-[#3B2417]/10 focus:border-gold-500 outline-none text-right bg-white font-sans"
                      placeholder="رقم الهاتف (مثال: 077xxxxxxxx)"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                    />
                  </div>
                </div>

                {/* Field 5: Conditional Delivery Address Area */}
                {orderType === 'delivery' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-1"
                  >
                    <label htmlFor="modal-address" className="block text-xs font-bold text-gray-700 mb-1">عنوان التوصيل في البصرة بالتفصيل:</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 right-0 pr-3 pt-2.5 items-start flex pointer-events-none text-gray-400">
                        <MapPin className="w-3.5 h-3.5" />
                      </span>
                      <textarea
                        id="modal-address"
                        rows={2}
                        className="w-full pl-3 pr-8.5 py-2 text-xs border border-[#3B2417]/10 focus:border-gold-500 outline-none text-right bg-white leading-normal"
                        placeholder="أدخل منطقتك وعلامة دالة (الجبيلة، الجزائر بالقرب من مجمع الساير، الطويسة، الخ)"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                      />
                    </div>
                  </motion.div>
                )}

                {/* Field 6: Conditional Dine-in Table Persons & Time fields */}
                {orderType === 'dinein' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-2 gap-3"
                  >
                    <div>
                      <label htmlFor="modal-time" className="block text-xs font-bold text-gray-700 mb-1">وقت الوصول المأمول:</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                          <Calendar className="w-3.5 h-3.5" />
                        </span>
                        <input
                          id="modal-time"
                          type="text"
                          className="w-full pl-3 pr-8.5 py-2 text-xs border border-[#3B2417]/10 focus:border-gold-500 outline-none text-right bg-white"
                          placeholder="مثال: بعد نصف ساعة / الساعة 8"
                          value={dineInTime}
                          onChange={(e) => setDineInTime(e.target.value)}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="modal-persons" className="block text-xs font-bold text-gray-700 mb-1">عدد الأشخاص المقدر:</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                          <Users className="w-3.5 h-3.5" />
                        </span>
                        <select
                          id="modal-persons"
                          className="w-full pl-3 pr-8.5 py-2 text-xs border border-[#3B2417]/10 focus:border-gold-500 outline-none text-right bg-white cursor-pointer"
                          value={dineInPersons}
                          onChange={(e) => setDineInPersons(e.target.value)}
                        >
                          <option value="1">شخص واحد</option>
                          <option value="2">شخصين (2)</option>
                          <option value="3">3 أشخاص</option>
                          <option value="4">4 أشخاص</option>
                          <option value="5">5 أشخاص</option>
                          <option value="6+">6 أشخاص أو أكثر</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Field 7: Special Notes */}
                <div>
                  <label htmlFor="modal-notes" className="block text-xs font-bold text-gray-700 mb-1">ملاحظات وطلبات خاصة (اختياري):</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 right-0 pr-3 pt-2 flex items-start pointer-events-none text-gray-400">
                      <FileText className="w-3.5 h-3.5" />
                    </span>
                    <input
                      id="modal-notes"
                      type="text"
                      className="w-full pl-3 pr-8.5 py-2 text-xs border border-[#3B2417]/10 focus:border-gold-500 outline-none text-right bg-white"
                      placeholder="زيادة بصل مقلي، صوص دقوس إضافي، بدون زبيب، الخ"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>
                </div>

              </div>

              {/* DYNAMIC INVOICE BREAKDOWN CARD */}
              <div className="p-4 bg-[#F5E6C8]/20 border border-[#3B2417]/10 text-right space-y-1.5">
                <div className="flex justify-between flex-row-reverse text-[11px] text-gray-650">
                  <span>الوجبة المحددة:</span>
                  <span className="font-serif font-bold text-[#3B2417]">{dish.name}</span>
                </div>
                <div className="flex justify-between flex-row-reverse text-[11px] text-gray-650">
                  <span>الكمية:</span>
                  <span className="font-bold text-[#3B2417]">{quantity} {quantity === 1 ? 'وجبة واحدة' : 'وجبات'}</span>
                </div>
                <div className="flex justify-between flex-row-reverse text-[11px] text-gray-650">
                  <span>نوع الاستلام المختار:</span>
                  <span className="font-bold text-[#3B2417]">
                    {orderType === 'delivery' ? 'وصيل دليفري للمنزل 🛵' : orderType === 'pickup' ? 'استلام سفري مباشر 🛍️' : 'حجز طاولة بالصالة (محلي) 🍽️'}
                  </span>
                </div>
                
                <div className="border-t border-[#3B2417]/10 pt-2 flex justify-between flex-row-reverse items-center pt-2">
                  <span className="text-xs font-serif font-bold text-[#3B2417]">الحساب الإجمالي المتوقع:</span>
                  <span className="text-xl font-serif font-black text-gold-600 tracking-wide">
                    {totalPrice.toLocaleString('en-US')} د.ع
                  </span>
                </div>
              </div>

              {/* IMPORTANT PRIMARY CALL TO ACTIONS */}
              <div className="space-y-2.5">
                
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-sans font-black text-xs sm:text-sm tracking-wide uppercase transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer rounded-none border border-[#25D366]"
                >
                  <MessageCircle className="w-4 h-4 fill-current text-white" />
                  <span>تأكيد الحجز وإرسال الطلب عبر واتسـاب</span>
                </a>

                <div className="flex items-center justify-center gap-2 py-1 select-none">
                  <span className="h-[1px] bg-gray-200 flex-1"></span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">ساعات الذروة والتفضيل</span>
                  <span className="h-[1px] bg-gray-200 flex-1"></span>
                </div>

                <a
                  href={`tel:${phoneNumber}`}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-white hover:bg-gray-50 text-[#3B2417] font-sans font-bold text-xs border border-[#3B2417]/15 transition-all cursor-pointer rounded-none"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-600 animate-pulse" />
                  <span>أو اتصل فوراً هاتفياً: {phoneNumber}</span>
                </a>
              </div>

              {/* Secure Trust text footer */}
              <div className="text-center pt-2 text-[10px] text-gray-500 leading-normal font-sans">
                🛡️ لا تشيل هم الحجز! جميع وجباتنا تُغلف حرارياً وتُسند لحافظات التوصيل الساخنة لتصلك حارّة وكأنها خرجت للتو من برميل الطين تحت جمر البصرة.
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
