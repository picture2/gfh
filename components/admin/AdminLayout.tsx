import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, Pizza, Settings, LogOut, ChevronRight, X, Menu as MenuIcon, Archive } from 'lucide-react';
import CategoryManager from './CategoryManager';
import ProductManager from './ProductManager';

const AdminLayout: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'categories'>('products');
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

    const sidebarItems = [
        { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutGrid },
        { id: 'categories', label: 'الأقسام', icon: FilterIcon },
        { id: 'products', label: 'قائمة الطعام', icon: Pizza },
        { id: 'settings', label: 'الإعدادات', icon: Settings },
    ];

    return (
        <div className="flex h-screen bg-[#050505] text-white font-sans overflow-hidden" dir="rtl">
            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {mobileSidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 z-40 lg:hidden"
                        onClick={() => setMobileSidebarOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <motion.aside
                className={`fixed lg:static inset-y-0 right-0 z-50 w-64 bg-[#0a0a0a] border-l border-[#D4AF37]/10 flex flex-col transition-transform duration-300 ${mobileSidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
                    }`}
            >
                <div className="p-8 flex items-center justify-between">
                    <h1 className="font-royal text-2xl text-[#D4AF37]">الإدارة الملكية</h1>
                    <button onClick={() => setMobileSidebarOpen(false)} className="lg:hidden text-gray-500">
                        <X size={24} />
                    </button>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    {sidebarItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => { setActiveTab(item.id as any); setMobileSidebarOpen(false); }}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all group ${activeTab === item.id
                                ? 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 font-bold'
                                : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <item.icon size={20} />
                            <span className="text-sm tracking-wide">{item.label}</span>
                            {activeTab === item.id && (
                                <motion.div layoutId="activeTab" className="mr-auto w-1.5 h-1.5 bg-[#D4AF37] rounded-full" />
                            )}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/5">
                    <button className="w-full flex items-center gap-4 px-4 py-3 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                        <LogOut size={20} />
                        <span className="text-sm font-medium">تسجيل الخروج</span>
                    </button>
                </div>
            </motion.aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                <header className="h-16 border-b border-[#D4AF37]/10 flex items-center justify-between px-6 bg-[#0a0a0a]/50 backdrop-blur-md">
                    <button onClick={() => setMobileSidebarOpen(true)} className="lg:hidden text-white">
                        <MenuIcon />
                    </button>
                    <div className="flex items-center gap-4 mr-auto">
                        <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center text-black font-bold">
                            A
                        </div>
                        <span className="text-sm font-medium">المدير العام</span>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-6 md:p-10">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="h-full"
                        >
                            {activeTab === 'categories' && <CategoryManager />}
                            {activeTab === 'products' && <ProductManager />}
                            {activeTab === 'dashboard' && (
                                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                                    <LayoutGrid size={48} className="mb-4 opacity-50" />
                                    <h2 className="text-xl font-medium">لوحة المعلومات قريباً</h2>
                                </div>
                            )}
                            {activeTab === 'settings' && (
                                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                                    <Settings size={48} className="mb-4 opacity-50" />
                                    <h2 className="text-xl font-medium">الإعدادات قريباً</h2>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
};

// Icon Helper
const FilterIcon = (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></svg>
);

export default AdminLayout;
