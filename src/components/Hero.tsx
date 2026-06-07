import { ArrowRight, Mail, Code2, Layers, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import { personalInfo } from '../data';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen pt-28 pb-16 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Decorative Grid Mesh */}
      <div className="absolute inset-0 grid-background opacity-20 pointer-events-none"></div>

      {/* Parallax Blobs */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-[#c0c1ff]/10 rounded-full blur-[90px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-[450px] h-[450px] bg-[#4cd7f6]/10 rounded-full blur-[110px] -z-10 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
        
        {/* Animated Avatar Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative group mb-8"
        >
          {/* Background Ambient Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#c0c1ff] to-[#4cd7f6] rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
          
          <div className="relative w-44 h-44 md:w-56 md:h-56 rounded-full border-2 border-white/10 p-2 overflow-hidden bg-white/[0.03] backdrop-blur-xl mx-auto">
            <img 
              src={personalInfo.avatarUrl} 
              alt={`${personalInfo.name} - Headshot`}
              className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Available for Hire Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="absolute -bottom-2 -right-2 md:bottom-2 md:right-2 bg-gradient-to-r from-[#171622] to-[#201e35] px-4 py-2 rounded-xl flex items-center gap-2 border border-[#4cd7f6]/30 shadow-[0_0_15px_rgba(76,215,246,0.15)]"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#4cd7f6] animate-pulse"></span>
            <span className="font-mono text-[10px] md:text-xs font-semibold uppercase tracking-wider text-[#4cd7f6]">
              Available for Hire
            </span>
          </motion.div>
        </motion.div>

        {/* Hero Headlines */}
        <div className="max-w-4xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 border border-[#c0c1ff]/30 rounded-full text-[#c0c1ff] font-mono text-xs tracking-wider uppercase mb-5 bg-[#c0c1ff]/5">
              SELECTED PORTFOLIO 2026
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-display text-4xl md:text-7xl font-extrabold uppercase tracking-tighter leading-none"
          >
            <span className="block text-white">CRAFTING NEXT-GEN</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#c0c1ff] via-[#b76dff] to-[#4cd7f6] py-1">
              DIGITAL SOLUTIONS
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-sans text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed"
          >
            {personalInfo.tagline}
          </motion.p>
        </div>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center w-full sm:w-auto"
        >
          <button 
            onClick={() => onNavigate('projects')}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#c0c1ff] to-[#4cd7f6] text-[#1000a9] font-mono font-semibold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_4px_20px_rgba(192,193,255,0.2)] hover:shadow-[0_4px_25px_rgba(76,215,246,0.3)] group cursor-pointer"
            id="hero_btn_projects"
          >
            View Projects
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button 
            onClick={() => onNavigate('contact')}
            className="w-full sm:w-auto px-8 py-4 bg-white/[0.04] text-white font-mono font-medium text-xs uppercase tracking-wider rounded-lg border border-white/10 hover:border-[#4cd7f6]/40 hover:bg-white/[0.08] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            id="hero_btn_contact"
          >
            Contact Me
            <Mail size={14} />
          </button>
        </motion.div>

        {/* Mini Bento Grid of Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 w-full"
        >
          <div className="bg-white/[0.02] backdrop-blur-md p-6 rounded-xl border border-white/5 hover:border-[#c0c1ff]/20 hover:bg-white/[0.04] transition-all duration-500 group text-left">
            <Cpu className="text-[#c0c1ff] mb-2" size={20} />
            <div className="text-white font-display text-2xl font-bold mb-1 group-hover:scale-105 transition-transform duration-300">
              {personalInfo.stats.experienceYears} Years
            </div>
            <div className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">
              Industry Years
            </div>
          </div>

          <div className="bg-white/[0.02] backdrop-blur-md p-6 rounded-xl border border-white/5 hover:border-[#4cd7f6]/20 hover:bg-white/[0.04] transition-all duration-500 group text-left">
            <Layers className="text-[#4cd7f6] mb-2" size={20} />
            <div className="text-white font-display text-2xl font-bold mb-1 group-hover:scale-105 transition-transform duration-300">
              {personalInfo.stats.projectsShipped} Projects
            </div>
            <div className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">
              Shipped &amp; Tested
            </div>
          </div>

          <div className="bg-white/[0.02] backdrop-blur-md p-6 rounded-xl border border-white/5 hover:border-[#c0c1ff]/20 hover:bg-white/[0.04] transition-all duration-500 group text-left">
            <Code2 className="text-[#c0c1ff] mb-2" size={20} />
            <div className="text-white font-display text-2xl font-bold mb-1 group-hover:scale-105 transition-transform duration-300">
              {personalInfo.stats.unitCoverage}
            </div>
            <div className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">
              Unit Coverage
            </div>
          </div>

          <div className="bg-white/[0.02] backdrop-blur-md p-6 rounded-xl border border-white/5 hover:border-[#4cd7f6]/20 hover:bg-white/[0.04] transition-all duration-500 group text-left">
            <Layers className="text-[#4cd7f6] mb-2" size={20} />
            <div className="text-white font-display text-2xl font-bold mb-1 group-hover:scale-105 transition-transform duration-300">
              {personalInfo.stats.maxLatency}
            </div>
            <div className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">
              Processing Latency
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          onClick={() => onNavigate('about')}
          className="mt-16 flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity cursor-pointer hidden md:flex"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white">
            Explore
          </span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-[#c0c1ff] to-transparent"></div>
        </motion.div>

      </div>
    </section>
  );
}
