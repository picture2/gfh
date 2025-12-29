
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, X, Copy, Check } from 'lucide-react';

const FloatingCall: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const phoneNumbers = [
    "01143084370",
    "01069208915",
    "01148151178",
    "01062551050"
  ];

  const handleCopy = (num: string) => {
    navigator.clipboard.writeText(num);
    setCopied(num);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="fixed bottom-8 left-8 z-[150] flex flex-col items-start gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, x: -20, y: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, x: -20, y: 20 }}
            className="glass p-6 min-w-[260px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-[#D4AF37]/40 mb-2"
          >
            <h4 className="text-[#D4AF37] font-royal text-sm mb-6 tracking-widest border-b border-[#D4AF37]/20 pb-2">أرقام التواصل الملكية</h4>
            <div className="space-y-4">
              {phoneNumbers.map((num, idx) => (
                <motion.div 
                  key={num}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center justify-between group"
                >
                  <a 
                    href={`tel:${num}`}
                    className="text-white hover:text-[#D4AF37] transition-colors font-bold text-lg tracking-wider"
                  >
                    {num}
                  </a>
                  <button 
                    onClick={() => handleCopy(num)}
                    className="p-2 text-gray-500 hover:text-[#D4AF37] transition-colors"
                  >
                    {copied === num ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 shadow-[0_0_30px_rgba(212,175,55,0.3)] ${isOpen ? 'bg-red-900/40 border border-red-500/50 text-white' : 'bg-[#D4AF37] text-black'}`}
      >
        {isOpen ? <X size={28} /> : <Phone size={28} className="animate-pulse" />}
      </motion.button>
    </div>
  );
};

export default FloatingCall;
