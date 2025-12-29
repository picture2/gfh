
import React from 'react';
import { motion } from 'framer-motion';

const Experience3D: React.FC = () => {
  return (
    <div className="relative bg-[#050505] overflow-hidden">
      {/* Section 1: Shawarma - Cinematic Background Integration */}
      <div className="relative min-h-[90vh] md:min-h-screen flex flex-col lg:flex-row items-center">
        <div className="w-full lg:w-3/5 h-[50vh] md:h-screen relative overflow-hidden group">
          <motion.div 
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 3 }}
            className="w-full h-full"
          >
            <video 
              autoPlay muted loop playsInline preload="auto" disablePictureInPicture
              className="w-full h-full object-cover filter brightness-[0.5] contrast-[1.1] grayscale-[0.2]"
            >
              <source src="./s.mp4" type="video/mp4" />
            </video>
          </motion.div>
          {/* Subtle Golden Glow for Shawarma */}
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-[#050505] via-transparent to-transparent z-10"></div>
          <div className="absolute inset-0 bg-black/10 mix-blend-overlay z-10"></div>
          
          {/* Decorative Corner */}
          <div className="absolute top-10 left-10 w-20 h-20 border-t border-l border-[#D4AF37]/30 hidden md:block"></div>
        </div>
        
        <div className="w-full lg:w-2/5 p-8 md:p-16 lg:p-24 z-20 bg-[#050505] lg:bg-transparent">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-6 md:mb-8">
              <div className="w-10 h-[1px] bg-[#D4AF37]"></div>
              <span className="text-[#D4AF37] font-royal tracking-[0.4em] text-[9px] md:text-[11px] uppercase">Royal Meats Selection</span>
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-9xl font-royal mb-8 md:mb-12 leading-none">
              فن <br /> <span className="text-[#D4AF37] drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]">الشاورما</span>
            </h2>
            <p className="text-gray-400 text-base md:text-xl lg:text-2xl leading-relaxed font-light mb-12 italic border-r-2 border-[#D4AF37]/20 pr-6">
              "نختار أجود أنواع اللحوم البلدية، ونتبلها بمزيج من الأعشاب النادرة لتُشوى ببطء فوق لهبٍ يراقص الحواس، مقدمين لك مذاقاً لا يعرف المساومة."
            </p>
            <motion.button 
              whileHover={{ x: 10, color: '#FFD700' }}
              className="text-[10px] tracking-[0.4em] text-[#D4AF37] font-black uppercase flex items-center gap-4 group"
            >
              اكتشف سر التتبيلة 
              <span className="w-8 h-[1px] bg-[#D4AF37] group-hover:w-16 transition-all"></span>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Section 2: Crepe - Cinematic Background Integration */}
      <div className="relative min-h-[90vh] md:min-h-screen flex flex-col lg:flex-row-reverse items-center bg-[#080808]">
        <div className="w-full lg:w-3/5 h-[50vh] md:h-screen relative overflow-hidden">
          <motion.div 
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 3 }}
            className="w-full h-full"
          >
            <video 
              autoPlay muted loop playsInline preload="auto" disablePictureInPicture
              className="w-full h-full object-cover filter brightness-[0.5] contrast-[1.1] grayscale-[0.1]"
            >
              <source src="./k.mp4" type="video/mp4" />
            </video>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#080808] via-transparent to-transparent z-10"></div>
          
          {/* Decorative Corner */}
          <div className="absolute bottom-10 right-10 w-20 h-20 border-b border-r border-[#D4AF37]/30 hidden md:block"></div>
        </div>
        
        <div className="w-full lg:w-2/5 p-8 md:p-16 lg:p-24 z-20 bg-[#080808] lg:bg-transparent">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-6 md:mb-8">
              <span className="text-[#D4AF37] font-royal tracking-[0.4em] text-[9px] md:text-[11px] uppercase">Royal Sweetness</span>
              <div className="w-10 h-[1px] bg-[#D4AF37]"></div>
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-9xl font-royal mb-8 md:mb-12 leading-none">
              سحر <br /> <span className="text-[#D4AF37] drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]">الشوكولاتة</span>
            </h2>
            <p className="text-gray-400 text-base md:text-xl lg:text-2xl leading-relaxed font-light mb-12 italic border-l-2 border-[#D4AF37]/20 pl-6 text-left">
              "ليس مجرد كريب، بل هي سمفونية من الشيكولاتة البلجيكية الغنية التي تغمر طبقاتنا الهشة، لتمنحك لحظة من الرفاهية المطلقة."
            </p>
            <motion.button 
              whileHover={{ x: -10, color: '#FFD700' }}
              className="text-[10px] tracking-[0.4em] text-[#D4AF37] font-black uppercase flex items-center gap-4 group justify-end w-full"
            >
              <span className="w-8 h-[1px] bg-[#D4AF37] group-hover:w-16 transition-all"></span>
              تذوق الرفاهية 
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Deep Background Decorative Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none z-0">
        <h2 className="text-[30vw] font-royal font-black whitespace-nowrap text-[#D4AF37]">LEGACY</h2>
      </div>
    </div>
  );
};

export default Experience3D;
