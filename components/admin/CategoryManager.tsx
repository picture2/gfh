import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Save } from 'lucide-react';
import { useMenu } from '../../contexts/MenuContext';
import { Category } from '../../types';

const CategoryManager: React.FC = () => {
    const { categories, addCategory, updateCategory, deleteCategory } = useMenu();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [formData, setFormData] = useState<Partial<Category>>({ name: '', icon: '' });

    const handleOpenModal = (category?: Category) => {
        if (category) {
            setEditingCategory(category);
            setFormData(category);
        } else {
            setEditingCategory(null);
            setFormData({ name: '', icon: '' });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name) return;

        if (editingCategory) {
            updateCategory({ ...editingCategory, ...formData } as Category);
        } else {
            addCategory({
                id: `cat_${Date.now()}`,
                name: formData.name!,
                icon: formData.icon
            } as Category);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-royal text-[#D4AF37]">الأقسام</h2>
                    <p className="text-gray-400 text-sm">إدارة أقسام المنيو</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center gap-2 bg-[#D4AF37] text-black px-4 py-2 font-bold rounded hover:bg-white transition-colors"
                >
                    <Plus size={18} /> إضافة قسم جديد
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categories.map((cat) => (
                    <div key={cat.id} className="bg-[#111] border border-white/5 p-4 rounded-lg flex items-center justify-between group hover:border-[#D4AF37]/30 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#222] rounded-full flex items-center justify-center text-gray-400 group-hover:text-[#D4AF37]">
                                <span className="font-bold uppercase">{cat.name[0]}</span>
                            </div>
                            <span className="font-medium">{cat.name}</span>
                        </div>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => handleOpenModal(cat)} className="p-2 text-blue-400 hover:bg-blue-400/10 rounded">
                                <Edit2 size={16} />
                            </button>
                            <button
                                onClick={() => { if (window.confirm('هل أنت متأكد من حذف هذا القسم؟')) deleteCategory(cat.id); }}
                                className="p-2 text-red-400 hover:bg-red-400/10 rounded"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-[#1a1a1a] border border-[#D4AF37]/20 w-full max-w-md rounded-lg p-6"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-royal text-[#D4AF37]">
                                    {editingCategory ? 'تعديل القسم' : 'إضافة قسم جديد'}
                                </h3>
                                <button onClick={() => setIsModalOpen(false)}><X size={20} className="text-gray-500 hover:text-white" /></button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">اسم القسم</label>
                                    <input
                                        required
                                        className="w-full bg-black border border-white/10 p-3 rounded text-white focus:border-[#D4AF37] outline-none placeholder-gray-600"
                                        placeholder="مثال: البيتزا، المشروبات..."
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">أيقونة (اختياري)</label>
                                    <input
                                        className="w-full bg-black border border-white/10 p-3 rounded text-white focus:border-[#D4AF37] outline-none placeholder-gray-600"
                                        placeholder="مثال: pizza, coffee..."
                                        value={formData.icon || ''}
                                        onChange={e => setFormData({ ...formData, icon: e.target.value })}
                                    />
                                </div>

                                <div className="flex justify-end gap-3 mt-6">
                                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-400">إلغاء</button>
                                    <button type="submit" className="px-6 py-2 bg-[#D4AF37] text-black font-bold rounded hover:bg-white transition-colors">
                                        حفظ
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CategoryManager;
