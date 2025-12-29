import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MenuProvider } from './contexts/MenuContext';
import Home from './components/Home';
import Admin from './components/Admin';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      <MenuProvider>
        <AnimatePresence>
          {loading && (
            <motion.div
              key="loader"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 1 } }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden"
            >
              {/* Background Particles */}
              <div className="absolute inset-0 z-0">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight, opacity: 0 }}
                    animate={{ y: [null, Math.random() * -100], opacity: [0, 0.5, 0] }}
                    transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, ease: "linear" }}
                    className="absolute w-1 h-1 bg-[#D4AF37] rounded-full blur-[1px]"
                  />
                ))}
              </div>

              <div className="relative z-10 flex flex-col items-center justify-center overflow-hidden">
                {/* The Golden Line */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "20rem" }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-4"
                />

                {/* Main Text Reveal */}
                <div className="overflow-hidden mb-2">
                  <motion.h1
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, delay: 0.5, ease: [0.33, 1, 0.68, 1] }}
                    className="font-royal text-5xl md:text-7xl font-black text-[#D4AF37] tracking-[0.2em] relative"
                  >
                    TAKE AWAY
                    {/* Shine Effect */}
                    <motion.div
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{ repeat: Infinity, duration: 3, ease: "linear", delay: 1 }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
                    />
                  </motion.h1>
                </div>

                {/* Subtitle Fade In */}
                <motion.p
                  initial={{ opacity: 0, letterSpacing: "0.5em" }}
                  animate={{ opacity: 1, letterSpacing: "0.8em" }}
                  transition={{ duration: 2, delay: 1 }}
                  className="text-white/60 text-xs md:text-sm uppercase font-light"
                >
                  The Royal Taste
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!loading && (
          <Router>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </Router>
        )}
      </MenuProvider>
    </div>
  );
};

export default App;
