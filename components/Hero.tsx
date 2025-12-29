
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video Layer - Perfectly Integrated */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          className="w-full h-full object-cover scale-[1.05] filter brightness-[0.4] contrast-[1.2] transition-transform duration-[10s] ease-out"
          style={{ transform: 'scale(1.1)' }}
        >
          <source src="./p.mp4" type="video/mp4" />
        </video>
        {/* Deep Vignette Overlay */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/40 to-black z-[1]"></div>
      </div>

      {/* Cinematic Layering */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-[1]"></div>
      <div className="absolute inset-0 bg-black/20 z-[1]"></div>

      {/* The Royal Frame Overlay */}
      <div className="absolute inset-4 md:inset-10 border border-[#D4AF37]/15 z-[2] pointer-events-none">
        <div className="absolute top-0 left-0 w-12 md:w-24 h-12 md:h-24 border-t-2 border-l-2 border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.4)]"></div>
        <div className="absolute top-0 right-0 w-12 md:w-24 h-12 md:h-24 border-t-2 border-r-2 border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.4)]"></div>
        <div className="absolute bottom-0 left-0 w-12 md:w-24 h-12 md:h-24 border-b-2 border-l-2 border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.4)]"></div>
        <div className="absolute bottom-0 right-0 w-12 md:w-24 h-12 md:h-24 border-b-2 border-r-2 border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.4)]"></div>
      </div>

      {/* Floating Soul Particles (Gold Dust) */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: '110vh', x: `${Math.random() * 100}vw`, opacity: 0 }}
            animate={{
              y: '-10vh',
              opacity: [0, 0.6, 0],
              x: `${(Math.random() * 100)}vw`
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10
            }}
            className="absolute w-[1.5px] h-[1.5px] bg-[#D4AF37] rounded-full blur-[1px]"
          />
        ))}
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 text-center px-6 max-w-6xl mt-12 md:mt-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 60 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="h-[1px] bg-[#D4AF37] mx-auto mb-8"
          />

          <motion.h3
            initial={{ letterSpacing: '0.2em', opacity: 0 }}
            animate={{ letterSpacing: '0.5em', opacity: 1 }}
            transition={{ duration: 2 }}
            className="text-[#D4AF37] font-royal text-[9px] md:text-[12px] mb-6 md:mb-10 font-black uppercase"
          >
            The Zenith of Culinary Craftsmanship
          </motion.h3>

          <h1 className="text-5xl md:text-[9rem] font-royal font-black mb-4 leading-none tracking-tighter drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)] relative">
            تيك <span className="text-[#D4AF37] relative inline-block">أواي
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '110%', left: '-5%' }}
                transition={{ delay: 1, duration: 2 }}
                className="absolute -bottom-4 md:-bottom-6 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent shadow-[0_5px_20px_#D4AF37]"
              />
            </span>
          </h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1.5 }}
            className="text-3xl md:text-6xl font-royal text-[#D4AF37] mb-8 md:mb-12 font-bold opacity-90"
          >
            المذاق الملكي
          </motion.h2>

          <p className="text-gray-200 text-sm md:text-2xl mb-12 md:mb-20 max-w-3xl mx-auto leading-relaxed font-light tracking-wide italic px-4 opacity-90">
            “حيث يلتقي عبق الشرق بفخامة الغرب في طبق واحد، ليُقدّم لك تجربة تذوق ملكية لا تُنسى.”
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-5 md:gap-10">
            <motion.button
              whileHover={{ scale: 1.05, letterSpacing: '0.2em', backgroundColor: '#FFD700', boxShadow: "0 0 40px rgba(255, 215, 0, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full md:w-auto px-10 md:px-16 py-5 md:py-6 bg-[#D4AF37] text-black font-black tracking-[0.1em] text-[10px] md:text-xs transition-all duration-500 rounded-none uppercase shadow-2xl"
            >
              اطلب الان - Order Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(212, 175, 55, 0.1)', borderColor: '#FFD700' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full md:w-auto px-10 md:px-16 py-5 md:py-6 border border-[#D4AF37]/60 text-[#D4AF37] font-black tracking-[0.1em] text-[10px] md:text-xs transition-all duration-500 rounded-none uppercase"
            >
              تصفح المنيو - Explore Menu
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Luxury Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0], opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center"
      >
        <div className="w-[1px] h-12 md:h-20 bg-gradient-to-b from-[#D4AF37] via-[#D4AF37]/30 to-transparent"></div>
      </motion.div>
    </div>
  );
};

export default Hero;
