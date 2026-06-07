import { useState } from 'react';
import { Rocket, Code2, RefreshCw, Layout, Layers, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { projectsData, ongoingProject } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'ai' | 'web' | 'mobile'>('all');

  const filteredProjects = projectsData.filter((project) => {
    if (filter === 'all') return true;
    return project.category === filter;
  });

  const categories = [
    { id: 'all', label: 'ALL_SYSTEMS' },
    { id: 'ai', label: 'AI_CORE' },
    { id: 'web', label: 'WEB_ARCH' },
    { id: 'mobile', label: 'MOBILE_SYST' }
  ] as const;

  return (
    <section 
      id="projects" 
      className="py-24 px-6 max-w-7xl mx-auto overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#0d0a15]/30 to-[#0a0a0a]"
    >
      {/* Visual Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block px-3 py-1 border border-[#4cd7f6]/40 rounded-full text-[#4cd7f6] font-mono text-xs tracking-wider mb-5 uppercase bg-[#4cd7f6]/5 active:scale-95 transition-all"
        >
          SELECTED WORKS
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400 uppercase tracking-tight"
        >
          Architecting Tomorrow
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl text-gray-400 font-sans text-sm md:text-base mb-10 leading-relaxed"
        >
          A selection of responsive web architectures, software frameworks, and robust development engines built for high adaptability and optimization.
        </motion.p>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-3 font-mono text-xs select-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-5 py-2.5 rounded-full border transition-all duration-300 uppercase cursor-pointer ${
                filter === cat.id
                  ? 'bg-[#c0c1ff] text-[#1000a9] border-[#c0c1ff] font-bold shadow-[0_0_15px_rgba(192,193,255,0.4)]'
                  : 'border-white/10 text-gray-400 hover:text-white hover:border-[#c0c1ff]/30 bg-white/[0.01]'
              }`}
              id={`filter_tab_${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Completed Projects Grid with animations */}
      <div className="mb-24">
        <div className="flex items-center gap-4 mb-10">
          <h3 className="font-display text-lg md:text-xl font-bold text-[#4cd7f6] tracking-wider uppercase">
            Completed Projects
          </h3>
          <div className="h-[1px] flex-grow bg-gradient-to-r from-[#4cd7f6]/55 to-transparent"></div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden flex flex-col group hover:border-[#c0c1ff]/40 hover:bg-white/[0.04] hover:-translate-y-2 transition-all duration-500 shadow-xl"
                id={`project_card_${project.id}`}
              >
                {/* Product Image Panel */}
                <div className="overflow-hidden aspect-video relative">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[30%] group-hover:grayscale-0 duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle darkness backdrop */}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>

                {/* Content body info */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-display text-lg md:text-xl font-bold text-white group-hover:text-[#c0c1ff] transition-colors">
                      {project.title}
                    </h4>
                    {project.badge && (
                      <span className="font-mono text-[9px] font-bold px-2.5 py-0.5 border border-[#4cd7f6]/40 text-[#4cd7f6] rounded">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-gray-400 font-sans text-xs md:text-sm mb-5 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag, i) => (
                      <span 
                        key={i} 
                        className="font-mono text-[10px] text-[#c0c1ff] bg-[#c0c1ff]/10 px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Operational Launch buttons */}
                  <div className="mt-auto flex gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#c0c1ff] hover:bg-[#b76dff] text-[#1000a9] font-mono text-xs font-semibold uppercase tracking-wider hover:scale-[1.03] active:scale-95 transition-all shadow-md cursor-pointer"
                      id={`project_live_btn_${project.id}`}
                    >
                      <Rocket size={14} />
                      VISIT_SITE
                    </a>
                    
                    <button
                      className="flex items-center justify-center p-2.5 rounded-lg border border-white/10 hover:border-[#4cd7f6] text-[#4cd7f6] hover:bg-[#4cd7f6]/5 transition-all"
                      title="View Code Repository"
                      id={`project_repo_btn_${project.id}`}
                    >
                      <Code2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Ongoing Work / Future Concept Bento layout */}
      <div id="ongoing" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Active compilation panel */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-8 flex flex-col"
        >
          <div className="flex items-center gap-4 mb-6">
            <h3 className="font-display text-lg md:text-xl font-bold text-[#c0c1ff] tracking-wider uppercase">
              Ongoing Engine
            </h3>
            <div className="h-[1px] flex-grow bg-gradient-to-r from-[#c0c1ff]/55 to-transparent"></div>
          </div>

          <div className="bg-white/[0.02] rounded-2xl p-6 flex flex-col md:flex-row gap-6 border border-white/5 relative overflow-hidden group hover:bg-white/[0.03] duration-300">
            {/* Visual ambient leak */}
            <div className="absolute -top-10 -right-10 w-44 h-44 bg-[#c0c1ff]/10 rounded-full blur-2xl pointer-events-none"></div>

            <div className="w-full md:w-5/12 aspect-video overflow-hidden rounded-xl border border-white/5">
              <img 
                src={ongoingProject.imageUrl} 
                alt={ongoingProject.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="w-full md:w-7/12 flex flex-col justify-between py-1">
              <div>
                <span className="font-mono text-[10px] text-[#4cd7f6] font-bold tracking-widest uppercase block mb-1">
                  SYSTEM_IN_PROGRESS
                </span>
                <h4 className="font-display text-lg md:text-xl font-extrabold text-white mb-2">
                  {ongoingProject.title}
                </h4>
                <p className="text-gray-400 font-sans text-xs md:text-sm leading-relaxed mb-6">
                  {ongoingProject.description}
                </p>
              </div>

              <div>
                {/* Numerical progress metric */}
                <div className="flex justify-between text-[11px] font-mono mb-2">
                  <span className="text-gray-400 uppercase">Core Optimization Rate</span>
                  <span className="text-[#c0c1ff] font-bold">{ongoingProject.progress}%</span>
                </div>
                
                <div className="w-full h-2 bg-[#201f1f] rounded-full overflow-hidden mb-6">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${ongoingProject.progress}%` }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-[#c0c1ff] to-[#4cd7f6] rounded-full shadow-[0_0_10px_rgba(192,193,255,0.4)]"
                  ></motion.div>
                </div>

                <div className="flex items-center gap-2.5 font-mono text-[11px] text-[#c0c1ff]">
                  <RefreshCw size={14} className="animate-spin text-[#4cd7f6]" style={{ animationDuration: '3s' }} />
                  <span className="tracking-wide uppercase font-semibold">{ongoingProject.status}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Future Pipeline categories list */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-4 flex flex-col"
        >
          <div className="flex items-center gap-4 mb-6">
            <h3 className="font-display text-lg md:text-xl font-bold text-[#b76dff] tracking-wider uppercase">
              Pipeline Concepts
            </h3>
          </div>

          <div className="flex-grow flex flex-col gap-4">
            <div className="bg-white/[0.02] rounded-xl p-5 border-l-4 border-[#b76dff] hover:bg-white/[0.04] hover:translate-x-2 transition-all cursor-help border border-white/5">
              <h5 className="font-display text-sm font-bold text-white mb-1">
                C++ Game Engine Core
              </h5>
              <p className="text-gray-400 font-mono text-[11px]">
                Low-level graphics matrices optimization.
              </p>
            </div>

            <div className="bg-white/[0.02] rounded-xl p-5 border-l-4 border-[#b76dff]/70 hover:bg-white/[0.04] hover:translate-x-2 transition-all cursor-help border border-white/5">
              <h5 className="font-display text-sm font-bold text-white mb-1">
                Microservices Mesh
              </h5>
              <p className="text-gray-400 font-mono text-[11px]">
                Distributed systems using Node.js &amp; Docker.
              </p>
            </div>

            <div className="bg-white/[0.02] rounded-xl p-5 border-l-4 border-[#b76dff]/30 hover:bg-white/[0.04] hover:translate-x-2 transition-all cursor-help border border-white/5">
              <h5 className="font-display text-sm font-bold text-white mb-1">
                AI-Driven Analytics
              </h5>
              <p className="text-gray-400 font-mono text-[11px]">
                Integrating custom models into full-stack apps.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
