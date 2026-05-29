import React from 'react';
import { motion } from 'framer-motion';
import { getPortfolioData } from '../lib/portfolioData.js';

const About = () => {
  const { aboutContent, skills } = getPortfolioData();

  return (
    <section className="py-10">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-4xl font-bold text-white mb-8 border-b border-white/10 pb-4">
          About ME
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-secondary text-lg leading-relaxed mb-6">
              {aboutContent.biography}
            </p>
            
            <div className="grid grid-cols-3 gap-4 mt-10">
              {aboutContent.stats.map((stat, index) => (
                <div key={index} className="text-center p-4 bg-white/5 rounded-lg border border-white/5">
                  <div className="text-2xl font-bold text-accent">{stat.value}</div>
                  <div className="text-xs text-secondary uppercase tracking-tighter mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {skills.map((skillGroup, index) => (
              <div key={index} className="p-6 bg-white/5 rounded-xl border border-white/10 hover:border-accent/30 transition-colors">
                <h3 className="text-white font-bold text-xl mb-3">{skillGroup.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item, i) => (
                    <span key={i} className="px-3 py-1 bg-primary text-secondary text-sm rounded border border-white/5">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;