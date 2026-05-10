/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Palette, Award, MapPin, Feather } from 'lucide-react';
import { WebsiteSettings } from '../types';

interface Props {
  settings: WebsiteSettings;
}

export default function About({ settings }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24"
    >
      {/* Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-charcoal/20 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="Art studio"
        />
        <div className="relative z-20 text-center space-y-4">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-8xl font-serif text-white drop-shadow-2xl"
          >
            Behind the Canvas
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 uppercase tracking-[0.4em] text-sm"
          >
            The Journey of Mariya Sadikot
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 py-24 items-start">
        {/* Profile Image */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute inset-0 border-2 border-gold translate-x-6 translate-y-6 rounded-3xl transition-transform group-hover:translate-x-8 group-hover:translate-y-8" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl z-10 shadow-2xl">
            <img 
              src={settings.artistPhoto} 
              alt={settings.artistName} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="space-y-12"
        >
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif leading-tight">
              Self-Taught Artist with a Passion for Expression
            </h2>
            <div className="flex items-center space-x-2 text-gold">
              <MapPin size={18} />
              <span className="font-medium">Gujarat, India</span>
            </div>
            <div className="w-20 h-1 bg-gold rounded-full" />
          </div>

          <div className="space-y-8 text-lg text-charcoal/80 dark:text-white/80 leading-relaxed font-light">
            <p>{settings.fullBiography}</p>
            <div className="bg-ivory dark:bg-white/5 p-8 rounded-3xl border-l-4 border-gold italic">
              <h4 className="not-italic text-sm font-bold uppercase tracking-widest text-gold mb-4">The Mission</h4>
              "{settings.missionStatement}"
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-gold">
                <Palette size={24} />
                <h4 className="font-serif text-xl">Specialties</h4>
              </div>
              <ul className="space-y-2 opacity-70">
                <li>Realistic Portraits</li>
                <li>Nature & Landscapes</li>
                <li>Expressionist Charcoal</li>
                <li>Detailed Pen Work</li>
              </ul>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-gold">
                <Feather size={24} />
                <h4 className="font-serif text-xl">Philosophy</h4>
              </div>
              <p className="opacity-70 text-sm leading-relaxed">
                Believing that art is a bridge between the unseen emotions and the visible world. Each stroke is a heartbeat captured on paper.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Signature Section */}
      <section className="bg-charcoal text-white py-24 px-6 overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-serif opacity-[0.03] select-none whitespace-nowrap">
          MARIYA SADIKOT
        </div>
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <h2 className="text-4xl font-serif text-gold">Artist Statement</h2>
          <p className="text-2xl font-light italic leading-relaxed opacity-80">
            "I paint not what I see, but what I feel. Every piece is a part of my soul translated into color and form, meant to evoke a silent conversation with whoever gazes upon it."
          </p>
          <div className="pt-8">
             <div className="font-serif text-4xl text-gold/60">Mariya Sadikot</div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
