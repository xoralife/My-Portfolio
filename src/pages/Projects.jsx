import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import { getPortfolioData } from '../lib/portfolioData.js';

const ProjectCard = ({ project, index }) => (

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-accent/40 transition-all duration-500"
  >
    <div className="relative h-48 overflow-hidden">
      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
      />
    </div>
    
    <div className="p-6">
      <h3 className="text-white text-xl font-bold mb-2">{project.title}</h3>
      <p className="text-secondary text-sm leading-relaxed mb-4 line-clamp-3">
        {project.description}
      </p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag) => (
          <span key={tag} className="text-[10px] uppercase tracking-widest text-accent font-bold px-2 py-1 bg-accent/10 rounded">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-4">
        <a href={project.github} className="text-white/50 hover:text-white transition-colors">
          <Github size={20} />
        </a>
        <a href={project.live} className="text-white/50 hover:text-white transition-colors">
          <ExternalLink size={20} />
        </a>
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  const { projects } = getPortfolioData();
  return (

    <section className="py-10">
      <h2 className="text-4xl font-bold text-white mb-12 border-b border-white/10 pb-4">
        MY Works
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={index} index={index} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;