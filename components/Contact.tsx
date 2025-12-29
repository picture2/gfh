
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageSquare, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Info & Map */}
        <div>
          <h2 className="text-4xl md:text-5xl font-royal mb-10">تواصل <span className="text-[#D4AF37]">معنا</span></h2>
          
          <div className="space-y-8 mb-12">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
                <MapPin size={28} />
              </div>
              <div>
                <h4 className="font-bold text-[#D4AF37] mb-1">الموقع</h4>
                <p className="text-gray-400">شارع النصر، حي الفخامة، القاهرة</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-14 h-14 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
                <Phone size={28} />
              </div>
              <div>
                <h4 className="font-bold text-[#D4AF37] mb-1">للحجز والاستفسار</h4>
                <p className="text-gray-400">010 2345 6789</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-14 h-14 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
                <MessageSquare size={28} />
              </div>
              <div>
                <h4 className="font-bold text-[#D4AF37] mb-1">واتساب</h4>
                <p className="text-gray-400">تواصل معنا مباشرة عبر الواتساب</p>
              </div>
            </div>
          </div>

          {/* Dummy Map Placeholder */}
          <div className="h-80 w-full relative bg-[#1a1a1a] border border-[#D4AF37]/20 group overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/800/600')] bg-cover bg-center grayscale opacity-50 group-hover:grayscale-0 transition-all duration-700"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-10 h-10 bg-[#D4AF37] rounded-full shadow-[0_0_20px_#D4AF37]"
              />
            </div>
            <div className="absolute bottom-4 left-4 bg-black/80 px-4 py-2 text-[10px] tracking-widest text-[#D4AF37] border border-[#D4AF37]/20">
              ROYAL LOCATION
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="bg-[#0a0a0a] p-10 border border-[#D4AF37]/10 relative shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-[#D4AF37]/30"></div>
          
          <h3 className="text-2xl font-royal mb-8">احجز <span className="text-[#D4AF37]">طاولتك</span></h3>
          
          <form className="space-y-6">
            <div className="group">
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-[#D4AF37] transition-colors">الاسم الكامل</label>
              <input 
                type="text" 
                className="w-full bg-black border-b border-gray-800 focus:border-[#D4AF37] outline-none py-3 text-white transition-all"
                placeholder="ادخل اسمك هنا..."
              />
            </div>

            <div className="group">
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-[#D4AF37] transition-colors">رقم الهاتف</label>
              <input 
                type="tel" 
                className="w-full bg-black border-b border-gray-800 focus:border-[#D4AF37] outline-none py-3 text-white transition-all"
                placeholder="+20 1xx xxx xxxx"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="group">
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">التاريخ</label>
                <input type="date" className="w-full bg-black border-b border-gray-800 focus:border-[#D4AF37] outline-none py-3 text-white transition-all" />
              </div>
              <div className="group">
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">عدد الأشخاص</label>
                <select className="w-full bg-black border-b border-gray-800 focus:border-[#D4AF37] outline-none py-3 text-white transition-all">
                  <option>1-2</option>
                  <option>3-4</option>
                  <option>5+</option>
                </select>
              </div>
            </div>

            <button className="w-full py-4 bg-transparent border border-[#D4AF37] text-[#D4AF37] font-bold tracking-widest flex items-center justify-center gap-3 hover:bg-[#D4AF37] hover:text-black transition-all group">
              تأكيد الحجز الملكي
              <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
