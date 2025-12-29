import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Search } from 'lucide-react';
import { useMenu } from '../../contexts/MenuContext';
import { MenuItem } from '../../types';

import { supabase } from '../../lib/supabase';

const ProductManager: React.FC = () => {
    const { items, categories, addMenuItem, updateMenuItem, deleteMenuItem } = useMenu();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [uploading, setUploading] = useState(false);

    // Form State
    const [formData, setFormData] = useState<Partial<MenuItem>>({
        prices: { small: 0, medium: 0, large: 0 },
        categoryId: '',
    });

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        categories.find(c => c.id === item.categoryId)?.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleOpenModal = (item?: MenuItem) => {
        if (item) {
            setEditingItem(item);
            setFormData(item);
        } else {
            setEditingItem(null);
            setFormData({
                name: '', description: '', image: '', categoryId: categories[0]?.id || '',
                prices: { small: 0, medium: 0, large: 0 }
            });
        }
        setIsModalOpen(true);
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) {
            return;
        }

        const file = e.target.files[0];
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        setUploading(true);
        try {
            const { error: uploadError } = await supabase.storage
                .from('menu-images')
                .upload(filePath, file);

            if (uploadError) {
                throw uploadError;
            }

            const { data } = supabase.storage
                .from('menu-images')
                .getPublicUrl(filePath);

            setFormData({ ...formData, image: data.publicUrl });
        } catch (error) {
            alert('Error uploading image: ' + (error as any).message);
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.categoryId || !formData.prices) return;

        if (editingItem) {
            updateMenuItem({ ...editingItem, ...formData } as MenuItem);
        } else {
            addMenuItem({
                id: `item_${Date.now()}`,
                name: formData.name!,
                description: formData.description || '',
                categoryId: formData.categoryId,
                image: formData.image || 'https://via.placeholder.com/150',
                prices: formData.prices as { small: number; medium: number; large: number },
            });
        }
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-royal text-[#D4AF37]">قائمة الطعام</h2>
                    <p className="text-gray-400 text-sm">عدد الأصناف: {items.length}</p>
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            className="w-full bg-[#111] border border-white/10 rounded-lg py-2 pr-10 pl-4 text-sm text-white focus:border-[#D4AF37] outline-none"
                            placeholder="بحث عن صنف..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={() => handleOpenModal()}
                        className="flex items-center gap-2 bg-[#D4AF37] text-black px-4 py-2 font-bold rounded hover:bg-white transition-colors"
                    >
                        <Plus size={18} /> إضافة صنف
                    </button>
                </div>
            </div>

            <div className="bg-[#111] border border-white/5 rounded-lg overflow-hidden">
                <table className="w-full text-right border-collapse">
                    <thead>
                        <tr className="bg-[#0f0f0f] border-b border-white/5 text-gray-400 text-xs uppercase tracking-wider">
                            <th className="p-4 font-medium">الصنف</th>
                            <th className="p-4 font-medium">القسم</th>
                            <th className="p-4 font-medium">السعر (صغير / وسط / كبير)</th>
                            <th className="p-4 font-medium text-left">إجراءات</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {filteredItems.map(item => (
                            <tr key={item.id} className="hover:bg-white/5 transition-colors group">
                                <td className="p-4 flex items-center gap-4">
                                    <img src={item.image} alt="" className="w-10 h-10 rounded object-cover bg-gray-800" />
                                    <div>
                                        <div className="font-medium text-white">{item.name}</div>
                                        <div className="text-xs text-gray-500 truncate max-w-[200px]">{item.description}</div>
                                    </div>
                                </td>
                                <td className="p-4">
                                    <span className="px-2 py-1 rounded bg-[#222] text-xs text-gray-300 border border-white/5">
                                        {categories.find(c => c.id === item.categoryId)?.name || 'غير معروف'}
                                    </span>
                                </td>
                                <td className="p-4 font-mono text-sm text-[#D4AF37]">
                                    {item.prices.large} / {item.prices.medium} / {item.prices.small}
                                </td>
                                <td className="p-4 text-left">
                                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={() => handleOpenModal(item)} className="p-2 text-blue-400 hover:bg-blue-400/10 rounded">
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={() => { if (window.confirm('هل أنت متأكد من حذف هذا الصنف؟')) deleteMenuItem(item.id); }}
                                            className="p-2 text-red-400 hover:bg-red-400/10 rounded"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredItems.length === 0 && (
                    <div className="p-12 text-center text-gray-500">
                        لا توجد نتائج مطابقة للبحث.
                    </div>
                )}
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-[#1a1a1a] border border-[#D4AF37]/20 w-full max-w-2xl rounded-lg p-6 max-h-[90vh] overflow-y-auto"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-royal text-[#D4AF37]">
                                    {editingItem ? 'تعديل الصنف' : 'إضافة صنف جديد'}
                                </h3>
                                <button onClick={() => setIsModalOpen(false)}><X size={20} className="text-gray-500 hover:text-white" /></button>
                            </div>

                            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="col-span-1 md:col-span-2">
                                    <label className="block text-sm text-gray-400 mb-1">اسم الصنف</label>
                                    <input
                                        required
                                        className="w-full bg-black border border-white/10 p-3 rounded text-white focus:border-[#D4AF37] outline-none"
                                        value={formData.name || ''}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="مثال: بيتزا سوبر سوبريم"
                                    />
                                </div>

                                <div className="col-span-1 md:col-span-2">
                                    <label className="block text-sm text-gray-400 mb-1">الوصف</label>
                                    <textarea
                                        className="w-full bg-black border border-white/10 p-3 rounded text-white focus:border-[#D4AF37] outline-none"
                                        rows={2}
                                        value={formData.description || ''}
                                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                                        placeholder="وصف مكونات الطبق..."
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">القسم</label>
                                    <select
                                        required
                                        className="w-full bg-black border border-white/10 p-3 rounded text-white focus:border-[#D4AF37] outline-none"
                                        value={formData.categoryId || ''}
                                        onChange={e => setFormData({ ...formData, categoryId: e.target.value })}
                                    >
                                        <option value="" disabled>اختر القسم</option>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">صورة الصنف</label>
                                    <div className="flex flex-col gap-2">
                                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-white/10 border-dashed rounded-lg cursor-pointer hover:bg-white/5 transition-colors">
                                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                {uploading ? (
                                                    <div className="text-sm text-gray-400">جاري الرفع...</div>
                                                ) : formData.image ? (
                                                    <div className="relative group w-full h-full flex justify-center">
                                                        <img src={formData.image} alt="Preview" className="h-24 object-contain" />
                                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/50 transition-opacity">
                                                            <span className="text-sm text-white">تغيير الصورة</span>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <>
                                                        <p className="mb-2 text-sm text-gray-400"><span className="font-semibold">اضغط للرفع</span> أو اسحب الصورة هنا</p>
                                                        <p className="text-xs text-gray-500">PNG, JPG (MAX. 2MB)</p>
                                                    </>
                                                )}
                                            </div>
                                            <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} disabled={uploading} />
                                        </label>
                                    </div>
                                </div>

                                <div className="col-span-1 md:col-span-2">
                                    <label className="block text-sm text-gray-400 mb-2">الأسعار (ج.م)</label>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div>
                                            <span className="text-xs text-gray-500 block mb-1">صغير</span>
                                            <input
                                                type="number"
                                                required
                                                className="w-full bg-black border border-white/10 p-3 rounded text-white focus:border-[#D4AF37] outline-none"
                                                value={formData.prices?.small || ''}
                                                onChange={e => setFormData({ ...formData, prices: { ...formData.prices!, small: Number(e.target.value) } })}
                                            />
                                        </div>
                                        <div>
                                            <span className="text-xs text-gray-500 block mb-1">وسط</span>
                                            <input
                                                type="number"
                                                required
                                                className="w-full bg-black border border-white/10 p-3 rounded text-white focus:border-[#D4AF37] outline-none"
                                                value={formData.prices?.medium || ''}
                                                onChange={e => setFormData({ ...formData, prices: { ...formData.prices!, medium: Number(e.target.value) } })}
                                            />
                                        </div>
                                        <div>
                                            <span className="text-xs text-gray-500 block mb-1">كبير</span>
                                            <input
                                                type="number"
                                                required
                                                className="w-full bg-black border border-white/10 p-3 rounded text-white focus:border-[#D4AF37] outline-none"
                                                value={formData.prices?.large || ''}
                                                onChange={e => setFormData({ ...formData, prices: { ...formData.prices!, large: Number(e.target.value) } })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="col-span-1 md:col-span-2 flex justify-end gap-3 mt-4 border-t border-white/10 pt-4">
                                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-400">إلغاء</button>
                                    <button type="submit" className="px-6 py-2 bg-[#D4AF37] text-black font-bold rounded hover:bg-white transition-colors" disabled={uploading}>
                                        {uploading ? 'جاري الحفظ...' : 'حفظ'}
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

export default ProductManager;
