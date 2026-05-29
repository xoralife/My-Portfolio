import React from 'react';
import { motion } from 'framer-motion';
import { getPortfolioData } from '../lib/portfolioData.js';

const Experience = () => {
  const { experiences } = getPortfolioData();

  return (
    <section className="py-10">
      <h2 className="text-4xl font-bold text-white mb-16 border-b border-white/10 pb-4">
        Career Timeline
      </h2>

      <div className="relative border-l-2 border-white/10 ml-4 md:ml-10 space-y-12">
        {experiences.map((exp, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative pl-8 md:pl-12"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-accent shadow-[0_0_10px_#38bdf8]" />
            
            <div className="bg-white/5 p-6 rounded-xl border border-white/5 hover:bg-white/10 transition-all">
              <span className="text-accent font-mono text-sm">{exp.date}</span>
              <h3 className="text-white text-2xl font-bold mt-1">{exp.title}</h3>
              <h4 className="text-secondary font-medium mb-4">{exp.company}</h4>
              <p className="text-slate-400 leading-relaxed max-w-3xl">
                {exp.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;