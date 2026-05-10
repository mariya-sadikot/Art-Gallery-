/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Mail, Phone, Instagram, Facebook, Youtube, Send, MapPin } from 'lucide-react';
import { WebsiteSettings } from '../types';

interface Props {
  settings: WebsiteSettings;
}

export default function Contact({ settings }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-24 min-h-screen"
    >
      <div className="space-y-12">
        <div className="space-y-6">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold font-bold uppercase tracking-[0.3em] text-xs"
          >
            Get In Touch
          </motion.span>
          <h1 className="text-6xl font-serif leading-tight">Let's Create Something Beautiful</h1>
          <p className="text-xl text-charcoal/60 dark:text-white/60 font-light leading-relaxed max-w-lg">
            Have a question about a piece, or interested in a custom commission? I'd love to hear from you.
          </p>
        </div>

        <div className="space-y-8">
          <ContactItem icon={Mail} label="Email" value={settings.contactEmail} href={`mailto:${settings.contactEmail}`} />
          <ContactItem icon={Phone} label="Phone" value={settings.phoneNumber} href={`tel:${settings.phoneNumber}`} />
          <ContactItem icon={MapPin} label="Location" value="Gujarat, India" />
        </div>

        <div className="space-y-6 pt-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-gold/80">Social Media</h4>
          <div className="flex space-x-6">
            <SocialIcon icon={Instagram} href={settings.instagramUrl} />
            <SocialIcon icon={Facebook} href={settings.facebookUrl} />
            <SocialIcon icon={Youtube} href={settings.youtubeUrl} />
          </div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        className="premium-card p-12 space-y-8 shadow-2xl bg-white dark:bg-white/5 h-fit lg:mt-12"
      >
        <div className="space-y-2">
          <h3 className="text-2xl font-serif">Send a Message</h3>
          <p className="text-sm opacity-50">Expect a response within 24-48 hours.</p>
        </div>
        
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest opacity-60">Your Name</label>
              <input 
                type="text" 
                placeholder="Name" 
                className="w-full p-4 rounded-xl bg-ivory dark:bg-white/10 focus:outline-none focus:ring-2 focus:ring-gold/30 transition-all font-sans"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest opacity-60">Email Address</label>
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full p-4 rounded-xl bg-ivory dark:bg-white/10 focus:outline-none focus:ring-2 focus:ring-gold/30 transition-all font-sans"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest opacity-60">Subject</label>
            <input 
              type="text" 
              placeholder="Inquiry about..." 
              className="w-full p-4 rounded-xl bg-ivory dark:bg-white/10 focus:outline-none focus:ring-2 focus:ring-gold/30 transition-all font-sans"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest opacity-60">Message</label>
            <textarea 
              rows={5} 
              placeholder="How can I help you?" 
              className="w-full p-4 rounded-xl bg-ivory dark:bg-white/10 focus:outline-none focus:ring-2 focus:ring-gold/30 transition-all font-sans"
            />
          </div>

          <button className="w-full py-5 bg-gold text-white rounded-xl font-bold transition-all hover:shadow-xl hover:-translate-y-1 flex items-center justify-center space-x-3 group">
            <span>Send Message</span>
            <Send size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}

function ContactItem({ icon: Icon, label, value, href }: any) {
  const content = (
    <div className="flex items-center space-x-6 group">
      <div className="w-14 h-14 bg-ivory dark:bg-white/10 rounded-2xl flex items-center justify-center text-gold transition-colors group-hover:bg-gold group-hover:text-white">
        <Icon size={24} />
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-1">{label}</p>
        <p className="text-lg font-medium">{value}</p>
      </div>
    </div>
  );

  return href ? <a href={href} className="block">{content}</a> : content;
}

function SocialIcon({ icon: Icon, href }: any) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noreferrer" 
      className="w-12 h-12 rounded-xl bg-ivory dark:bg-white/10 flex items-center justify-center transition-colors hover:bg-gold hover:text-white"
    >
      <Icon size={20} />
    </a>
  );
}
