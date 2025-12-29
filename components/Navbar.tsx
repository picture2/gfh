
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'الرئيسية', href: '#hero' },
    { name: 'المنيو', href: '#menu' },
    { name: 'التجربة الملكية', href: '#experience' },
    { name: 'آراء العملاء', href: '#reviews' },

  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // Offset for fixed navbar
        behavior: 'smooth'
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${scrolled ? 'bg-black/95 backdrop-blur-xl py-4 shadow-2xl border-b border-[#D4AF37]/30' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-12 h-12 border-2 border-[#D4AF37] rotate-45 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:rotate-[225deg] transition-all duration-700">
            <span className="font-royal text-[#D4AF37] -rotate-45 text-xl font-bold group-hover:text-black transition-colors">TA</span>
          </div>
          <div className="flex flex-col">
            <span className="font-royal text-xl tracking-[0.3em] text-[#D4AF37] hidden md:block leading-none">TAKE AWAY</span>
            <span className="text-[8px] tracking-[0.4em] text-gray-500 hidden md:block mt-1">THE BEST IN ABNUB</span>
          </div>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-12">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-xs font-bold tracking-[0.2em] uppercase text-gray-400 hover:text-[#D4AF37] transition-all duration-500 relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#D4AF37] group-hover:w-full transition-all duration-500"></span>
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <motion.button
            whileHover={{ scale: 1.1, color: '#FFD700' }}
            whileTap={{ scale: 0.9 }}
            className="p-2 relative text-[#D4AF37] transition-colors"
          >
            <ShoppingBag size={24} />
            <span className="absolute top-0 right-0 bg-[#D4AF37] text-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-black">0</span>
          </motion.button>

          <button
            className="lg:hidden text-[#D4AF37] hover:scale-110 transition-transform"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>

          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: '#D4AF37', color: '#000', boxShadow: '0 0 30px rgba(212, 175, 55, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => { e.preventDefault(); document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="hidden md:block px-8 py-3 border border-[#D4AF37] text-[#D4AF37] text-xs font-black tracking-[0.2em] transition-all duration-500 uppercase"
          >
            اطلب الآن
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-black/98 backdrop-blur-2xl border-b border-[#D4AF37]/40 lg:hidden overflow-hidden shadow-2xl"
          >
            <div className="py-12 px-8 flex flex-col gap-8 text-center">
              {links.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-2xl font-royal text-gray-300 hover:text-[#D4AF37] transition-all duration-300"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 px-10 py-5 bg-[#D4AF37] text-black font-black tracking-widest uppercase text-sm"
              >
                اطلب الآن
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
