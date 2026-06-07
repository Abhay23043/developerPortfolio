import { Cpu, Palette } from 'lucide-react';
import { motion } from 'motion/react';
import { personalInfo } from '../data';

export default function About() {
  return (
    <section 
      id="about" 
      className="relative py-24 px-6 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Glow bloom */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#c0c1ff]/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Content Side */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span className="font-mono text-xs text-[#4cd7f6] uppercase tracking-[0.25em] block font-semibold">
              Visual Identity
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold leading-tight text-white uppercase">
              Aspiring Software Engineer <br />
              &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c0c1ff] to-[#4cd7f6] italic">Vibe Coder</span>
            </h2>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-sans text-base md:text-lg text-gray-300 leading-relaxed max-w-xl"
          >
            I am currently a Computer Science student who loves leveraging modern software tools and engineering patterns to craft elegant, full-stack solutions. With specialized knowledge in the MERN stack alongside fundamental concepts like Data Structures &amp; Algorithms (DSA) and systems architectures, I love transforming technical briefs into optimized digital interfaces.
          </motion.p>

          {/* Cards for MERN vs Vibe Coding */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="flex flex-col sm:flex-row gap-6 pt-4"
          >
            <div className="bg-white/[0.02] backdrop-blur-md p-5 rounded-2xl flex items-start gap-4 border border-white/5 hover:border-[#c0c1ff]/30 hover:bg-white/[0.04] transition-all duration-300 flex-1">
              <div className="p-3 bg-[#c0c1ff]/10 rounded-xl text-[#c0c1ff] shrink-0">
                <Cpu size={24} />
              </div>
              <div>
                <p className="font-mono text-sm font-semibold text-[#c0c1ff] uppercase tracking-wide">
                  MERN Developer
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Full-stack database driven Node ecosystems
                </p>
              </div>
            </div>

            <div className="bg-white/[0.02] backdrop-blur-md p-5 rounded-2xl flex items-start gap-4 border border-white/5 hover:border-[#4cd7f6]/30 hover:bg-white/[0.04] transition-all duration-300 flex-1">
              <div className="p-3 bg-[#4cd7f6]/10 rounded-xl text-[#4cd7f6] shrink-0">
                <Palette size={24} />
              </div>
              <div>
                <p className="font-mono text-sm font-semibold text-[#4cd7f6] uppercase tracking-wide">
                  Vibe Coder
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Prompt engineering &amp; rapid software validation
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Image Side */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          {/* Subtle Ambient light behind portrait */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#c0c1ff]/20 to-[#4cd7f6]/20 rounded-3xl blur-2xl opacity-60 group-hover:blur-3xl transition-all duration-500"></div>
          
          <div className="relative overflow-hidden aspect-[4/5] rounded-3xl border border-white/10 bg-[#171622]/40">
            <img 
              src={personalInfo.aboutPortraitUrl} 
              alt="Abhay Jaiswal Portrait" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 group-hover:scale-[1.03] duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Elegant overlay shadow border */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/50 via-transparent to-transparent pointer-events-none"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
