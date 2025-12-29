import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MenuItem } from '../types';
import { useMenu } from '../contexts/MenuContext';

interface FoodModalProps {
    item: MenuItem;
    onClose: () => void;
}

const FoodModal: React.FC<FoodModalProps> = ({ item, onClose }) => {
    const [size, setSize] = useState<'small' | 'medium' | 'large'>('medium');
    const { getKCalories, categories } = useMenu();

    const categoryName = categories.find(c => c.id === item.categoryId)?.name || 'Royal Dish';

    const handleOrder = () => {
        // In a real app, this would add to cart
        alert(`Added ${item.name} (${size}) to your order! Price: ${item.prices[size]} EGP`);
        onClose();
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-[#0b0b0b] border border-[#D4AF37]/20 w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row rounded-lg shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 left-4 z-50 p-2 text-white/50 hover:text-[#D4AF37] transition-colors"
                >
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Image Side */}
                <div className="md:w-1/2 relative min-h-[300px] md:min-h-[500px]">
                    <img
                        src={item.image}
                        alt={item.name}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-transparent to-transparent md:bg-gradient-to-r md:from-[#0b0b0b]" />
                </div>

                {/* Content Side */}
                <div className="md:w-1/2 p-6 md:p-10 flex flex-col">
                    <div className="mb-2">
                        <span className="text-[#D4AF37] text-xs font-bold tracking-[0.2em] uppercase">{categoryName}</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-royal text-white mb-4">{item.name}</h2>
                    <p className="text-gray-400 italic font-light mb-8 leading-relaxed">
                        {item.description}
                    </p>

                    <div className="flex-1">
                        <h3 className="text-sm font-bold text-[#D4AF37] mb-4 uppercase tracking-widest">Select Size</h3>
                        <div className="flex gap-4 mb-8">
                            {(['small', 'medium', 'large'] as const).map((s) => (
                                <button
                                    key={s}
                                    onClick={() => setSize(s)}
                                    className={`flex-1 p-4 border transition-all duration-300 relative group overflow-hidden ${size === s ? 'border-[#D4AF37] bg-[#D4AF37]/10' : 'border-white/10 hover:border-white/30'
                                        }`}
                                >
                                    <div className="text-xs uppercase text-gray-400 mb-1">{s}</div>
                                    <div className={`text-xl font-bold ${size === s ? 'text-[#D4AF37]' : 'text-white'}`}>
                                        {item.prices[s]} EGP
                                    </div>
                                    {size === s && (
                                        <motion.div
                                            layoutId="activeSize"
                                            className="absolute inset-0 border-2 border-[#D4AF37] pointer-events-none"
                                        />
                                    )}
                                </button>
                            ))}
                        </div>

                        <div className="hidden md:flex items-center gap-4 text-xs text-gray-500 mb-8">
                            <span className="flex items-center gap-2">
                                <svg className="w-4 h-4 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                Fresh Ingredients
                            </span>
                            <span className="flex items-center gap-2">
                                <svg className="w-4 h-4 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                15-20 mins
                            </span>
                        </div>
                    </div>

                    <div className="mt-auto border-t border-white/10 pt-6">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-gray-400">Total Price</span>
                            <span className="text-3xl font-royal text-[#D4AF37]">{item.prices[size]} <span className="text-sm">EGP</span></span>
                        </div>
                        <button
                            onClick={handleOrder}
                            className="w-full py-4 bg-[#D4AF37] text-black font-bold tracking-[0.2em] uppercase hover:bg-white transition-colors"
                        >
                            Add to Order
                        </button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default FoodModal;
