
import React from 'react';
import { Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-20 border-t border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 border-2 border-[#D4AF37] rotate-45 flex items-center justify-center mb-8">
            <span className="font-royal text-[#D4AF37] -rotate-45 text-2xl font-bold">TA</span>
          </div>

          <h2 className="font-royal text-3xl tracking-[0.3em] text-[#D4AF37] mb-4">TAKE AWAY</h2>
          <p className="text-gray-500 max-w-md mb-10 leading-relaxed uppercase tracking-widest text-[10px]">
            أطيب المأكولات في أبنوب. طعم لا يقاوم.
          </p>

          <div className="flex flex-col items-center gap-4 mb-12">
            <div className="flex gap-8">
              <a
                href="https://www.facebook.com/takeawayabnoub"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2"
              >
                <div className="w-14 h-14 border border-[#D4AF37]/30 flex items-center justify-center rounded-full group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-500 shadow-[0_0_15px_rgba(212,175,55,0.1)] group-hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]">
                  <Facebook size={28} />
                </div>
                <span className="text-[9px] tracking-[0.4em] text-gray-500 group-hover:text-[#D4AF37] transition-colors uppercase mt-2">Facebook</span>
              </a>
            </div>

            <div className="text-gray-400 text-sm mt-4 text-center">
              <p className="mb-2"><span className="text-[#D4AF37] font-bold">العنوان:</span> Abnub, Egypt</p>
              <p><span className="text-[#D4AF37] font-bold">تليفون:</span> 010 62551050</p>
            </div>
          </div>

          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent mb-8"></div>

          <div className="flex flex-col md:flex-row justify-center w-full text-[10px] tracking-[0.2em] text-gray-600 gap-4 mb-4">
            <div className="flex gap-6 uppercase">
              <a href="#" className="hover:text-[#D4AF37]">Privacy Policy</a>
              <a href="#" className="hover:text-[#D4AF37]">Terms of Service</a>
            </div>
          </div>

          <div className="w-full text-center mt-8">
            <span className="font-bold text-lg md:text-xl text-white/80">حقوق الطبع والنشر محفوظة لـ أحمد محرم © 2025</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
