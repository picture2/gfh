import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Menu from './Menu';
import Experience3D from './Experience3D';
import Reviews from './Reviews';
import Footer from './Footer';
import FloatingCall from './FloatingCall';

const Home: React.FC = () => {
    return (
        <div className="flex flex-col overflow-x-hidden">
            <Navbar />
            <FloatingCall />
            <main>
                <section id="hero">
                    <Hero />
                </section>

                <section id="menu" className="py-20 bg-[#0a0a0a]">
                    <Menu />
                </section>

                <section id="experience" className="bg-black">
                    <Experience3D />
                </section>

                <section id="reviews" className="py-20 bg-[#0a0a0a]">
                    <Reviews />
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Home;
