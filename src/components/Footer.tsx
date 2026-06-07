import { Linkedin, Github, Instagram, Terminal } from 'lucide-react';
import { personalInfo } from '../data';

export default function Footer() {
  return (
    <footer className="w-full py-12 bg-[#0e0c15] border-t border-white/5 mt-16 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto px-6 gap-6">
        
        {/* Brand Left Columns */}
        <div className="space-y-1 text-center md:text-left">
          <span className="font-display text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#c0c1ff] to-[#4cd7f6]">
            {personalInfo.name}
          </span>
          <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">
            © 2026 {personalInfo.name} — BUILT FOR THE FUTURE
          </p>
        </div>

        {/* Dynamic Social Icons Row */}
        <div className="flex items-center gap-6">
          <a 
            href={personalInfo.socials.linkedin}
            target="_blank"
            referrerPolicy="no-referrer"
            className="text-gray-400 hover:text-[#4cd7f6] hover:scale-110 active:scale-95 transition-all p-2.5 bg-white/[0.01] hover:bg-[#4cd7f6]/5 rounded-xl border border-white/5 hover:border-[#4cd7f6]/20"
            title="LinkedIn Profile"
            id="footer_social_linkedin"
          >
            <Linkedin size={18} />
          </a>
          
          <a 
            href={personalInfo.socials.github}
            target="_blank"
            referrerPolicy="no-referrer"
            className="text-gray-400 hover:text-[#c0c1ff] hover:scale-110 active:scale-95 transition-all p-2.5 bg-white/[0.01] hover:bg-[#c0c1ff]/5 rounded-xl border border-white/5 hover:border-[#c0c1ff]/20"
            title="GitHub Profile"
            id="footer_social_github"
          >
            <Github size={18} />
          </a>

          <a 
            href={personalInfo.socials.instagram}
            target="_blank"
            referrerPolicy="no-referrer"
            className="text-gray-400 hover:text-[#b76dff] hover:scale-110 active:scale-95 transition-all p-2.5 bg-white/[0.01] hover:bg-[#b76dff]/5 rounded-xl border border-white/5 hover:border-[#b76dff]/20"
            title="Instagram Profile"
            id="footer_social_instagram"
          >
            <Instagram size={18} />
          </a>
        </div>

        {/* Right Status Panel */}
        <div className="font-mono text-[9px] uppercase tracking-widest text-gray-500 flex items-center gap-2">
          <Terminal size={12} className="text-[#4cd7f6]" />
          <span>NODE_Uptime_100%</span>
        </div>

      </div>
    </footer>
  );
}
