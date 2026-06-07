import { useState } from 'react';
import { Menu, X, ArrowDown } from 'lucide-react';
import { personalInfo } from '../data';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Hero' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#13111c]/60 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(192,193,255,0.03)]">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4">
        {/* Brand Logo */}
        <button 
          onClick={() => handleLinkClick('hero')}
          className="font-display text-2xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#c0c1ff] to-[#4cd7f6] hover:scale-105 transition-transform duration-300 cursor-pointer"
          id="nav_brand"
        >
          {personalInfo.name}
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleLinkClick(item.id)}
              className={`font-sans text-sm font-medium uppercase tracking-wider transition-all duration-300 hover:scale-105 cursor-pointer ${
                activeSection === item.id
                  ? 'text-[#4cd7f6] border-b-2 border-[#4cd7f6] pb-1'
                  : 'text-gray-400 hover:text-[#c0c1ff]'
              }`}
              id={`nav_btn_${item.id}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Resume Button */}
        <a
          href={personalInfo.resumeUrl}
          target="_blank"
          referrerPolicy="no-referrer"
          className="hidden md:inline-flex bg-gradient-to-r from-[#c0c1ff] to-[#4cd7f6] text-[#1000a9] px-5 py-2 rounded-full font-mono text-xs font-semibold tracking-wider uppercase hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(192,193,255,0.25)] hover:shadow-[0_0_25px_rgba(76,215,246,0.4)]"
          id="nav_resume_link"
        >
          Download Resume
        </a>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-300 p-2 hover:text-[#c0c1ff]"
          id="nav_menu_toggle"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#13111c] border-b border-white/10 px-6 py-6 space-y-4 shadow-xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleLinkClick(item.id)}
              className={`block w-full text-left font-sans text-sm font-semibold uppercase tracking-wider py-2 transition-colors ${
                activeSection === item.id ? 'text-[#4cd7f6]' : 'text-gray-400 hover:text-[#c0c1ff]'
              }`}
              id={`nav_mobile_btn_${item.id}`}
            >
              {item.label}
            </button>
          ))}
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            referrerPolicy="no-referrer"
            className="w-full text-center block bg-gradient-to-r from-[#c0c1ff] to-[#4cd7f6] text-[#1000a9] py-3 rounded-xl font-mono text-xs font-bold tracking-wider uppercase shadow-md mt-4"
            id="nav_mobile_resume"
          >
            Download Resume
          </a>
        </div>
      )}
    </nav>
  );
}
