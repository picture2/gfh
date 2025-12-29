import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuItem } from '../types';
import { useMenu } from '../contexts/MenuContext';
import FoodModal from './FoodModal';

const Menu: React.FC = () => {
  const { items, categories, loading } = useMenu(); // loading is now available from context
  const [activeCategoryId, setActiveCategoryId] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  // Set default category when categories are loaded
  React.useEffect(() => {
    if (categories.length > 0 && !activeCategoryId) {
      setActiveCategoryId(categories[0].id);
    }
  }, [categories, activeCategoryId]);

  const filteredItems = useMemo(() => {
    return items.filter(item => item.categoryId === activeCategoryId);
  }, [activeCategoryId, items]);


  const formatPrice = (prices: MenuItem['prices']) => {
    if (prices.small === prices.medium && prices.medium === prices.large) {
      return `${prices.small}`;
    }
    return `${prices.small} - ${prices.large}`;
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 min-h-screen py-24 flex flex-col items-center">
        <div className="animate-pulse flex flex-col items-center w-full">
          <div className="h-1 bg-gray-700 w-32 mb-8 rounded"></div>
          <div className="h-12 bg-gray-800 w-3/4 mb-4 rounded"></div>
          <div className="h-4 bg-gray-800 w-1/2 mb-16 rounded"></div>

          <div className="flex gap-4 mb-16 overflow-hidden w-full justify-center">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="h-8 w-24 bg-gray-800 rounded"></div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-[#111] p-4 h-96 rounded border border-gray-800">
                <div className="w-full h-48 bg-gray-800 mb-4 rounded"></div>
                <div className="w-3/4 h-6 bg-gray-800 mb-2 rounded"></div>
                <div className="w-1/2 h-4 bg-gray-800 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <AnimatePresence>
        {selectedItem && (
          <FoodModal item={selectedItem} onClose={() => setSelectedItem(null)} />
        )}
      </AnimatePresence>

      <div className="text-center mb-16 md:mb-24 relative">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute -top-6 md:-top-10 left-1/2 -translate-x-1/2 w-32 md:w-48 h-[1px] bg-[#D4AF37]/40"
        />
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-[#D4AF37] tracking-[0.4em] md:tracking-[0.8em] text-[8px] md:text-[10px] font-bold uppercase mb-4 block"
        >
          Royal Gastronomy Guide
        </motion.span>
        <h2 className="text-4xl md:text-8xl font-royal mt-2 mb-6 md:mb-8 leading-tight">قائمة <span className="text-[#D4AF37]">الرفاهية</span></h2>
        <p className="text-gray-500 italic max-w-2xl mx-auto text-sm md:text-lg mt-6 md:mt-8 leading-relaxed font-light px-2">
          “كل طبق تم اختياره بعناية ليلائم ذوقكم الملكي الرفيع. رحلة تذوق استثنائية تبدأ هنا.”
        </p>
      </div>

      {/* Categories Navigation Bar - Scrollable on Mobile */}
      <div className="flex flex-nowrap md:flex-wrap justify-start md:justify-center gap-2 md:gap-4 mb-16 md:mb-24 sticky top-16 md:top-24 z-40 bg-[#0a0a0a]/90 backdrop-blur-xl py-4 md:py-6 border-b border-[#D4AF37]/10 overflow-x-auto no-scrollbar scroll-smooth px-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategoryId(cat.id)}
            className={`flex-shrink-0 px-4 md:px-6 py-2 md:py-3 text-[10px] md:text-xs font-bold tracking-[0.1em] md:tracking-[0.2em] transition-all duration-700 uppercase relative group ${activeCategoryId === cat.id ? 'text-[#D4AF37]' : 'text-gray-500'
              }`}
          >
            <span className="relative z-10">{cat.name}</span>
            {activeCategoryId === cat.id && (
              <motion.div
                layoutId="activeCategory"
                className="absolute inset-0 bg-[#D4AF37]/5 border-b border-[#D4AF37] z-0"
              />
            )}
          </button>
        ))}
      </div>

      {/* Items Container */}
      <div className="min-h-[400px] md:min-h-[600px]">
        {items.length === 0 ? (
          <div className="text-center py-20 text-gray-500 italic">
            لا توجد منتجات متاحة حالياً. تأكد من إعداد قاعدة البيانات.
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategoryId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-16"
            >
              {filteredItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layoutId={item.id}
                  onClick={() => setSelectedItem(item)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.8 }}
                  className="group relative bg-[#050505] border border-[#D4AF37]/10 hover:border-[#D4AF37]/40 p-4 md:p-8 transition-all duration-500 cursor-pointer"
                >
                  {/* Image Section */}
                  <div className="relative aspect-[4/5] overflow-hidden mb-6 md:mb-10 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.8)] transition-shadow">
                    <div className="absolute inset-0 border-[1px] border-[#D4AF37]/10 z-20 group-hover:border-[#D4AF37]/40 transition-colors pointer-events-none"></div>
                    <motion.img
                      layoutId={`img-${item.id}`}
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity"></div>

                    {/* Price Tag Overlay */}
                    <div className="absolute top-4 left-4 md:top-6 md:left-6 z-30">
                      <div className="bg-[#D4AF37] text-black px-3 py-1 md:px-4 md:py-2 text-[10px] md:text-xs font-bold tracking-widest shadow-xl">
                        {formatPrice(item.prices)} <span className="text-[9px] md:text-[10px] opacity-70">EGP</span>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="relative px-2">
                    <h3 className="text-xl md:text-2xl font-royal text-white group-hover:text-[#D4AF37] transition-colors leading-tight mb-3">{item.name}</h3>

                    <p className="text-gray-500 text-[13px] md:text-sm leading-relaxed mb-8 h-12 md:h-16 overflow-hidden italic font-light group-hover:text-gray-400 transition-colors">
                      {item.description}
                    </p>

                    <div className="relative overflow-hidden">
                      <button className="w-full py-4 md:py-5 bg-transparent border border-[#D4AF37]/30 text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.5em] font-bold uppercase hover:bg-[#D4AF37] hover:text-black transition-all duration-500">
                        طلب هذه التحفة
                      </button>
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors"></div>
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors"></div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Luxury Footer Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-24 md:mt-48 p-8 md:p-16 text-center glass relative overflow-hidden group"
      >
        <div className="marble-overlay absolute inset-0"></div>
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent"></div>
        <h4 className="font-royal text-[#D4AF37] text-3xl md:text-5xl mb-6 md:mb-8 tracking-[0.1em] md:tracking-[0.2em] uppercase">The Royal Promise</h4>
        <p className="text-gray-300 max-w-3xl mx-auto italic font-light text-base md:text-xl mb-10 leading-relaxed px-2">
          "نحن نستخدم أجود أنواع المكونات المستوردة والبلدية الطازجة لنضمن لكم تجربة طعام لا تُضاهى في أي مكان آخر."
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-10 md:gap-16">
          <div className="flex flex-col items-center">
            <span className="text-[#D4AF37] font-royal text-2xl md:text-4xl mb-1 md:mb-2">100%</span>
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] text-gray-500 uppercase">Premium Quality</span>
          </div>
          <div className="w-16 h-[1px] bg-[#D4AF37]/20 md:w-[1px] md:h-20 mx-auto md:mx-0"></div>
          <div className="flex flex-col items-center">
            <span className="text-[#D4AF37] font-royal text-2xl md:text-4xl mb-1 md:mb-2">24/7</span>
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] text-gray-500 uppercase">Royal Delivery</span>
          </div>
          <div className="w-16 h-[1px] bg-[#D4AF37]/20 md:w-[1px] md:h-20 mx-auto md:mx-0"></div>
          <div className="flex flex-col items-center">
            <span className="text-[#D4AF37] font-royal text-2xl md:text-4xl mb-1 md:mb-2">Gold</span>
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] text-gray-500 uppercase">Standards</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Menu;
