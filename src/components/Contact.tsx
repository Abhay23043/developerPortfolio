import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { personalInfo } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      // Submitting request directly to their Formspree URL asynchronously
      const response = await fetch('https://formspree.io/f/xbdegqgk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        
        // Return to idle state after 4 seconds
        setTimeout(() => {
          setStatus('idle');
        }, 4000);
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error('Contact Form error:', err);
      setStatus('error');
    }
  };

  return (
    <section 
      id="contact" 
      className="max-w-7xl mx-auto px-6 py-24 relative"
    >
      {/* Decorative Blob background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#c0c1ff]/5 blur-[130px] rounded-full -z-10 pointer-events-none"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Info detail block */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div>
            <span className="font-mono text-xs text-[#4cd7f6] uppercase tracking-[0.3em] font-semibold block mb-2">
              Communication
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
              Initialize Contact
            </h2>
            <p className="font-sans text-sm md:text-base text-gray-300 mt-4 leading-relaxed max-w-md">
              Whether you have a specific commercial project in mind, an internship opportunity, or just want to explore collaboration possibilities, the channel is open.
            </p>
          </div>

          <div className="space-y-5 pt-2">
            
            {/* Email contact row */}
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-white/[0.02] flex items-center justify-center border border-white/5 group-hover:border-[#c0c1ff]/50 group-hover:bg-white/[0.04] transition-all">
                <Mail className="text-[#c0c1ff]" size={18} />
              </div>
              <div>
                <div className="font-mono text-[9px] text-gray-400 uppercase tracking-widest">Email Address</div>
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className="font-sans text-sm font-semibold text-white hover:text-[#c0c1ff] transition-colors"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>

            {/* Location row */}
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-white/[0.02] flex items-center justify-center border border-white/5 group-hover:border-[#4cd7f6]/50 group-hover:bg-white/[0.04] transition-all">
                <MapPin className="text-[#4cd7f6]" size={18} />
              </div>
              <div>
                <div className="font-mono text-[9px] text-gray-400 uppercase tracking-widest">Active Node</div>
                <div className="font-sans text-sm font-semibold text-white">
                  {personalInfo.location}
                </div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Contact Input Form Container card */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-white/[0.02] backdrop-blur-md p-8 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Name Input */}
            <div className="space-y-2">
              <label className="font-mono text-[10px] text-gray-400 uppercase tracking-widest block">
                Subject Name Identifier
              </label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Abhay Jaiswal"
                required
                className="w-full bg-transparent border-b border-white/10 focus:border-[#4cd7f6] focus:outline-none transition-colors py-2.5 font-sans text-sm text-white placeholder-white/[0.15]"
                id="contact_form_name"
              />
            </div>

            {/* Email Input */}
            <div className="space-y-2">
              <label className="font-mono text-[10px] text-gray-400 uppercase tracking-widest block">
                Return Vector Protocol (Email)
              </label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@domain.com"
                required
                className="w-full bg-transparent border-b border-white/10 focus:border-[#4cd7f6] focus:outline-none transition-colors py-2.5 font-sans text-sm text-white placeholder-white/[0.15]"
                id="contact_form_email"
              />
            </div>

            {/* Message payload text area */}
            <div className="space-y-2">
              <label className="font-mono text-[10px] text-gray-400 uppercase tracking-widest block">
                Data Message Payload
              </label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="How can we accelerate your project goals?"
                required
                rows={4}
                className="w-full bg-transparent border-b border-white/10 focus:border-[#4cd7f6] focus:outline-none transition-colors py-2.5 font-sans text-sm text-white placeholder-white/[0.15] resize-none"
                id="contact_form_message"
              />
            </div>

            {/* Transmit action button */}
            <button 
              type="submit"
              disabled={status === 'submitting' || status === 'success'}
              className="w-full bg-gradient-to-r from-[#c0c1ff] to-[#4cd7f6] text-[#1000a9] font-mono text-xs font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 group overflow-hidden relative shadow-[0_4px_15px_rgba(76,215,246,0.15)] cursor-pointer disabled:cursor-not-allowed"
              id="contact_form_submit_btn"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="animate-spin" size={14} />
                  <span>TRANSMITTING BATCH PROBE...</span>
                </>
              ) : status === 'success' ? (
                <>
                  <CheckCircle2 size={14} className="text-[#1000a9]" />
                  <span>PAYLOAD DELIVERED SECURELY</span>
                </>
              ) : (
                <>
                  <span>TRANSMIT MESSAGE PAYLOAD</span>
                  <Send size={14} className="group-hover:translate-x-1.5 group-hover:-translate-y-0.5 transition-transform" />
                </>
              )}

              {/* Status Success Overlay Layer */}
              <div 
                className={`absolute inset-0 bg-[#4cd7f6] flex items-center justify-center transition-opacity duration-500 ease-in-out pointer-events-none ${
                  status === 'success' ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="flex items-center gap-2 text-[#1000a9] font-bold">
                  <CheckCircle2 size={16} />
                  <span>PAYLOAD SECURELY DELIVERED</span>
                </div>
              </div>
            </button>

            {status === 'error' && (
              <p className="font-mono text-xs text-red-400 text-center uppercase tracking-wider bg-red-400/5 py-2 rounded-lg border border-red-400/10">
                Failed to deliver payload. Please retry or email directly.
              </p>
            )}

          </form>
        </motion.div>

      </div>
    </section>
  );
}
