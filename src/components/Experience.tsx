import { Award, Download, Rocket, Code2, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';
import { experiencesData, personalInfo } from '../data';

export default function Experience() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'rocket_launch':
        return <Rocket size={20} className="text-[#c0c1ff]" />;
      case 'code':
        return <Code2 size={20} className="text-[#4cd7f6]" />;
      default:
        return <Briefcase size={20} className="text-gray-300" />;
    }
  };

  return (
    <section 
      id="experience" 
      className="max-w-7xl mx-auto px-6 py-24 relative overflow-hidden"
    >
      {/* Trajectory Header */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-2"
        >
          <span className="font-mono text-xs text-[#4cd7f6] uppercase tracking-[0.3em] font-semibold">
            Trajectory
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
            Professional Experience
          </h2>
        </motion.div>
      </div>

      {/* Interactive Timeline */}
      <div className="relative max-w-4xl mx-auto px-4 mb-20">
        {/* Middle Line (Visible only on desktop md+) */}
        <div className="absolute left-1/2 -translate-x-1/2 h-full w-[2px] bg-gradient-to-b from-[#c0c1ff] via-[#4cd7f6] to-transparent hidden md:block"></div>

        <div className="space-y-12">
          {experiencesData.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div 
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6 }}
                className="relative flex flex-col md:flex-row items-center w-full"
              >
                {/* Left Side (Even items get details here, Odd items get empty description mock) */}
                <div className={`w-full md:w-1/2 ${isEven ? 'md:pr-12 text-center md:text-right order-2 md:order-1' : 'md:pl-12 order-2 md:order-3 hidden md:block'}`}>
                  {isEven && (
                    <div className="bg-white/[0.02] p-6 rounded-2xl border border-white/5 hover:border-[#c0c1ff]/50 hover:bg-white/[0.03] transition-all duration-500 group">
                      <span className="font-mono text-xs text-[#c0c1ff] font-bold block mb-2">
                        {exp.period}
                      </span>
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-[#c0c1ff] transition-colors">
                        {exp.role}
                      </h3>
                      <p className="font-mono text-xs text-[#4cd7f6] uppercase tracking-wide mt-1 mb-3">
                        {exp.company}
                      </p>
                      <p className="text-xs md:text-sm text-gray-400 font-sans leading-relaxed mb-4">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 justify-center md:justify-end">
                        {exp.tags.map((tag, i) => (
                          <span 
                            key={i} 
                            className="bg-white/[0.04] px-3 py-1 rounded-full text-[10px] font-mono border border-white/5 text-gray-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {!isEven && (
                    <div className="flex items-center gap-3 justify-end text-right">
                      <div className="text-gray-500 font-mono text-xs italic uppercase tracking-wider">
                        {exp.type}
                      </div>
                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-gray-400 shrink-0">
                        {getIcon(exp.icon)}
                      </div>
                    </div>
                  )}
                </div>

                {/* Central Point marker (Desktop only) */}
                <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#13111c] border-2 border-white/10 hidden md:flex items-center justify-center z-10 order-1">
                  <div className={`w-3.5 h-3.5 rounded-full ${isEven ? 'bg-[#c0c1ff]' : 'bg-[#4cd7f6]'}`}></div>
                </div>

                {/* Right Side (Odd items get details, Even get empty placeholder mock) */}
                <div className={`w-full md:w-1/2 ${isEven ? 'md:pl-12 order-3 hidden md:block' : 'md:pl-12 text-center md:text-left order-2'}`}>
                  {!isEven && (
                    <div className="bg-white/[0.02] p-6 rounded-2xl border border-white/5 hover:border-[#4cd7f6]/50 hover:bg-white/[0.03] transition-all duration-500 group">
                      <span className="font-mono text-xs text-[#4cd7f6] font-bold block mb-2">
                        {exp.period}
                      </span>
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-[#4cd7f6] transition-colors">
                        {exp.role}
                      </h3>
                      <p className="font-mono text-xs text-[#c0c1ff] uppercase tracking-wide mt-1 mb-3">
                        {exp.company}
                      </p>
                      <p className="text-xs md:text-sm text-gray-400 font-sans leading-relaxed mb-4">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 justify-center md:justify-start">
                        {exp.tags.map((tag, i) => (
                          <span 
                            key={i} 
                            className="bg-white/[0.04] px-3 py-1 rounded-full text-[10px] font-mono border border-white/5 text-gray-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {isEven && (
                    <div className="flex items-center gap-3 text-left">
                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-gray-400 shrink-0">
                        {getIcon(exp.icon)}
                      </div>
                      <div className="text-gray-500 font-mono text-xs italic uppercase tracking-wider">
                        {exp.type}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Resume Stats Banner */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-white/[0.02] rounded-3xl p-8 flex flex-col md:flex-row items-center justify-around gap-8 border border-white/5 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#c0c1ff]/5 to-[#4cd7f6]/5 -z-10 pointer-events-none"></div>
        
        {/* Project stat Column */}
        <div className="text-center">
          <div className="font-display text-4xl font-extrabold text-[#c0c1ff] mb-1">
            {personalInfo.stats.projectsShipped}+
          </div>
          <div className="font-mono text-xs text-gray-400 uppercase tracking-widest">
            Projects Delivered
          </div>
        </div>

        {/* Divider desktop */}
        <div className="h-16 w-[1px] bg-white/10 hidden md:block"></div>

        {/* Certs stat Column */}
        <div className="text-center">
          <div className="font-display text-4xl font-bold text-[#4cd7f6] mb-1">
            {personalInfo.stats.certificates}
          </div>
          <div className="font-mono text-xs text-gray-400 uppercase tracking-widest">
            Certificates Acquired
          </div>
        </div>

        {/* Divider desktop */}
        <div className="h-16 w-[1px] bg-white/10 hidden md:block"></div>

        {/* Action Column Download */}
        <div className="text-center">
          <a 
            href={personalInfo.resumeUrl}
            target="_blank"
            referrerPolicy="no-referrer"
            className="flex items-center gap-4 bg-[#13111c] border border-white/10 hover:border-[#c0c1ff] px-6 py-4 rounded-xl transition-all duration-300 group cursor-pointer"
            id="experience_download_btn"
          >
            <Download className="text-[#c0c1ff] group-hover:translate-y-1 transition-transform" size={20} />
            <div className="text-left">
              <div className="font-mono text-[10px] text-gray-400 uppercase tracking-wider">
                DOWNLOAD RESOURCES
              </div>
              <div className="font-display text-sm font-semibold text-white">
                Download PDF Resume
              </div>
            </div>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
