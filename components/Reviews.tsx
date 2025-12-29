
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Review } from '../types';

const reviews: Review[] = [
  { id: 1, name: "أحمد منصور", comment: "أفضل مطعم في المدينة… الطعم يستحق التجربة كل مرة! الشاورما عندهم خرافية.", rating: 5 },
  { id: 2, name: "سارة الجوهري", comment: "التصميم والخدمة والطعام.. كل شيء يشعرك بالفخامة. تجربة ملكية حقيقية.", rating: 5 },
  { id: 3, name: "محمد خالد", comment: "البيتزا رائعة جداً، والعجينة هشة ولذيذة. الصوصات متميزة جداً.", rating: 4 },
];

const Reviews: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-royal mb-6">ماذا يقول <span className="text-[#D4AF37]">ضيوفنا</span></h2>
        <div className="w-24 h-[1px] bg-[#D4AF37] mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
            className="glass p-10 relative overflow-hidden group"
          >
            <Quote className="absolute -top-4 -right-4 w-20 h-20 text-[#D4AF37]/10 group-hover:text-[#D4AF37]/20 transition-all" />
            
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill={i < review.rating ? "#D4AF37" : "none"} className={i < review.rating ? "text-[#D4AF37]" : "text-gray-600"} />
              ))}
            </div>

            <p className="text-gray-300 mb-8 italic leading-relaxed text-lg">"{review.comment}"</p>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#D4AF37]/20 rounded-full flex items-center justify-center font-royal text-[#D4AF37]">
                {review.name.charAt(0)}
              </div>
              <span className="font-bold tracking-wider">{review.name}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
