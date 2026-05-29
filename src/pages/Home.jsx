import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getPortfolioData } from '../lib/portfolioData.js';

const Home = () => {
  const { heroContent } = getPortfolioData();

  return (
    <section className="relative w-full h-[85vh] flex items-center justify-start">
      <div className="max-w-4xl">
{/* Animated Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl sm:text-7xl font-extrabold text-white leading-tight">
            Hi, I'm <span className="text-accent">{heroContent.name}</span>
          </h1>
        </motion.div>

        {/* Animated Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-6 text-secondary text-lg sm:text-2xl max-w-2xl leading-relaxed"
        >
          {heroContent.subtitle}
        </motion.p>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 flex gap-4"
        >
          <Link
            to="/projects"
            className="bg-accent hover:bg-sky-400 text-primary font-bold py-4 px-8 rounded-lg transition-all duration-300 shadow-lg shadow-accent/20"
          >
            {heroContent.cta}
          </Link>
          
          <Link
            to="/contact"
            className="border border-white/20 hover:bg-white/5 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300"
          >
            Contact Me
          </Link>
        </motion.div>

        {/* Years of Experience Badge */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 flex items-center gap-4 border-l-2 border-accent pl-6"
        >
          <span className="text-4xl font-bold text-white">2+</span>
          <span className="text-secondary uppercase tracking-widest text-sm">
            Years of Engineering <br /> Architecture
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;