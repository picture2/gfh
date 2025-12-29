import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, User } from 'lucide-react';

interface LoginProps {
    onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (username === 'أحمد محرم' && password === 'أحمد محرم') {
            onLogin();
        } else {
            setError('بيانات الدخول غير صحيحة');
        }
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.1),transparent_70%)]"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/5 blur-[100px] rounded-full"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 w-full max-w-md"
            >
                <div className="bg-[#111]/80 backdrop-blur-xl border border-[#D4AF37]/30 rounded-2xl p-8 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                    <div className="text-center mb-10">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.3, type: "spring" }}
                            className="w-20 h-20 mx-auto mb-6 border-2 border-[#D4AF37] rotate-45 flex items-center justify-center bg-black/50"
                        >
                            <span className="font-royal text-[#D4AF37] -rotate-45 text-2xl font-bold">A</span>
                        </motion.div>
                        <h1 className="text-3xl font-royal text-[#D4AF37] mb-2 font-bold">بوابة الإدارة الملكية</h1>
                        <p className="text-gray-400 text-sm tracking-wide">يرجى تسجيل الدخول للمتابعة</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[#D4AF37] text-sm font-bold mr-1 block">اسم المستخدم</label>
                            <div className="relative group">
                                <User className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#D4AF37] transition-colors" size={20} />
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full bg-[#050505] border border-[#D4AF37]/20 rounded-lg py-4 pr-12 pl-4 text-white focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/50 outline-none transition-all duration-300 placeholder-gray-600"
                                    placeholder="أدخل اسم المستخدم"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[#D4AF37] text-sm font-bold mr-1 block">كلمة المرور</label>
                            <div className="relative group">
                                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#D4AF37] transition-colors" size={20} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-[#050505] border border-[#D4AF37]/20 rounded-lg py-4 pr-12 pl-4 text-white focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/50 outline-none transition-all duration-300 placeholder-gray-600"
                                    placeholder="أدخل كلمة المرور"
                                />
                            </div>
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-red-500 text-sm text-center bg-red-500/10 py-2 rounded border border-red-500/20"
                            >
                                {error}
                            </motion.div>
                        )}

                        <motion.button
                            whileHover={{ scale: 1.02, backgroundColor: "#F7D560" }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            className="w-full bg-[#D4AF37] text-black font-bold py-4 rounded-lg shadow-[0_4px_20px_rgba(212,175,55,0.3)] hover:shadow-[0_4px_30px_rgba(212,175,55,0.5)] transition-all duration-300 text-lg"
                        >
                            تسجيل الدخول
                        </motion.button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
