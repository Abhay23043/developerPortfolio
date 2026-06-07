import { Terminal, Layout, Database, Settings, Languages, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { coreSkills, skillsByCategory } from '../data';

export default function Skills() {
  return (
    <section 
      id="skills" 
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-2"
        >
          <span className="font-mono text-xs text-[#c0c1ff] uppercase tracking-[0.25em] font-semibold">
            Technical Arsenal
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white">
            Specialized Proficiencies
          </h2>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        
        {/* Core Technologies Progress Indicators */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/[0.02] backdrop-blur-md p-6 rounded-2xl md:col-span-3 lg:col-span-2 flex flex-col justify-between border border-white/5"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Terminal className="text-[#c0c1ff]" size={20} />
              <h3 className="font-display text-xl font-bold text-white uppercase tracking-tight">
                Core Technologies
              </h3>
            </div>
            
            <div className="space-y-6">
              {coreSkills.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-gray-300 font-semibold">{skill.name}</span>
                    <span className="text-[#4cd7f6]">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-[#201f1f] rounded-full overflow-hidden relative">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#c0c1ff] to-[#4cd7f6] rounded-full relative"
                    >
                      {/* Pulse glow streak */}
                      <span className="absolute right-0 top-0 bottom-0 w-1 bg-white opacity-40 blur-xs"></span>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Frontend Technologies list */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white/[0.02] backdrop-blur-md p-6 rounded-2xl border border-white/5 hover:border-[#4cd7f6]/20 transition-all duration-300"
        >
          <div className="mb-4 text-[#4cd7f6]">
            <Layout size={32} />
          </div>
          <h3 className="font-display text-lg font-bold text-white uppercase mb-3">
            Frontend
          </h3>
          <ul className="font-mono text-xs space-y-2.5 text-gray-400">
            {skillsByCategory.frontend.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#4cd7f6] rounded-full"></span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Backend &amp; Databases list */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/[0.02] backdrop-blur-md p-6 rounded-2xl border border-white/5 hover:border-[#c0c1ff]/20 transition-all duration-300"
        >
          <div className="mb-4 text-[#c0c1ff]">
            <Database size={32} />
          </div>
          <h3 className="font-display text-lg font-bold text-white uppercase mb-3">
            Backend
          </h3>
          <ul className="font-mono text-xs space-y-2.5 text-gray-400">
            {skillsByCategory.backend.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#c0c1ff] rounded-full"></span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Tools and Workflow tags */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white/[0.02] backdrop-blur-md p-6 rounded-2xl md:col-span-2 border border-white/5 hover:border-[#b76dff]/20 transition-all duration-300"
        >
          <div className="flex items-center gap-3 mb-4">
            <Settings className="text-[#b76dff]" size={20} />
            <h3 className="font-display text-lg font-bold text-white uppercase">
              Tools &amp; Workflow
            </h3>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {skillsByCategory.tools.map((item, idx) => (
              <span 
                key={idx} 
                className="px-3 py-1.5 bg-white/[0.03] text-gray-300 rounded-lg font-mono text-[11px] border border-white/5 hover:border-[#b76dff]/40 hover:text-[#b76dff] transition-all cursor-default"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Languages list */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/[0.02] backdrop-blur-md p-6 rounded-2xl border border-white/5 hover:border-[#4cd7f6]/20 transition-all duration-300"
        >
          <div className="mb-4 text-[#4cd7f6]">
            <Languages size={24} />
          </div>
          <h3 className="font-display text-sm font-bold text-white uppercase mb-3">
            Languages
          </h3>
          <ul className="font-mono text-xs space-y-2 text-gray-400">
            {skillsByCategory.languages.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#4cd7f6] rounded-full"></span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Interests and Hobbies */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-white/[0.02] backdrop-blur-md p-6 rounded-2xl border border-white/5 hover:border-[#c0c1ff]/20 transition-all duration-300"
        >
          <div className="mb-4 text-[#c0c1ff]">
            <Heart size={24} />
          </div>
          <h3 className="font-display text-sm font-bold text-white uppercase mb-3">
            Interests
          </h3>
          <ul className="font-mono text-xs space-y-2 text-gray-400">
            {skillsByCategory.interests.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#c0c1ff] rounded-full"></span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

      </div>
    </section>
  );
}
