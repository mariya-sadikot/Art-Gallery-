/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Brush, Palette, Image as LucideImage } from 'lucide-react';
import { WebsiteSettings, Artwork } from '../types';

interface Props {
  settings: WebsiteSettings;
  artworks: Artwork[];
}

export default function Home({ settings, artworks }: Props) {
  const featuredArtworks = artworks.filter(a => a.isFeatured);
  const heroArtwork = artworks.find(a => a.id === settings.heroArtworkId) || artworks[0];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-32 pb-32"
    >
      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center px-12 pt-16">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[45%_55%] gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="space-y-10 z-10"
          >
            <div className="space-y-4">
              <motion.span 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-gold font-bold tracking-extrawide uppercase text-[11px] block"
              >
                Portfolio Highlight
              </motion.span>
              <h1 className="text-7xl md:text-8xl lg:text-9xl font-serif leading-[0.9] tracking-tighter text-charcoal dark:text-white">
                Capturing <br/> <span className="italic px-2">Emotions</span> <br/> through Art
              </h1>
            </div>
            
            <p className="text-base text-charcoal/50 dark:text-white/50 font-light max-w-sm leading-relaxed">
              {settings.heroDescription}
            </p>

            <div className="flex flex-wrap gap-6 pt-4">
              <Link 
                to="/gallery" 
                className="px-10 py-5 bg-charcoal text-white dark:bg-white dark:text-charcoal text-[11px] tracking-premium uppercase font-bold transition-all hover:scale-105 hover:shadow-2xl"
              >
                Explore Gallery
              </Link>
              <Link 
                to="/about" 
                className="px-10 py-5 border border-gold text-charcoal dark:text-white text-[11px] tracking-premium uppercase font-bold transition-all hover:bg-ivory dark:hover:bg-white/5"
              >
                Meet the Artist
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="relative aspect-square flex justify-center items-center p-12 bg-ivory dark:bg-white/5 overflow-hidden group"
          >
            <div className="absolute inset-0 dot-pattern opacity-20" />
            <div className="relative w-full h-full border-[12px] border-white dark:border-charcoal shadow-premium overflow-hidden flex flex-col z-10">
              <img 
                src={heroArtwork?.image} 
                alt="Hero Artwork" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-white/90 dark:bg-charcoal/90 backdrop-blur-sm border-t border-gold/10 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-[10px] tracking-premium uppercase opacity-70 font-bold">{heroArtwork?.title}</span>
                <span className="text-[10px] tracking-premium uppercase opacity-70 font-bold">{heroArtwork?.category}</span>
              </div>
            </div>
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-gold/10 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="px-12 py-32 bg-ivory dark:bg-white/5 border-y border-gold/10">
        <div className="max-w-[1000px] mx-auto text-center space-y-12">
          <div className="space-y-4">
             <span className="text-[11px] tracking-extrawide text-gold uppercase font-bold">The Artist's Vision</span>
            <h2 className="text-5xl md:text-6xl font-serif">A Silent <span className="italic px-2">Conversation</span></h2>
          </div>
          <p className="text-2xl md:text-3xl font-serif font-light italic leading-relaxed text-charcoal/70 dark:text-white/70">
            "{settings.aboutPreviewText}"
          </p>
          <Link to="/about" className="inline-flex text-[11px] font-bold text-gold border-b border-gold pb-2 tracking-premium uppercase hover:opacity-70 transition-all">
            Full Biography
          </Link>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="px-12 max-w-[1400px] mx-auto space-y-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div className="space-y-4">
            <span className="text-[11px] tracking-extrawide text-gold uppercase font-bold">Collections</span>
            <h2 className="text-5xl md:text-6xl font-serif">Explore <br/> Categories</h2>
          </div>
          <Link to="/gallery" className="text-[11px] tracking-premium uppercase font-bold text-gold flex items-center hover:opacity-70 group border border-gold/30 px-8 py-4">
            View All Artworks <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-px bg-gold/10 border border-gold/10">
          {[
            { name: 'Portrait', icon: Palette, num: '01' },
            { name: 'Nature', icon: LucideImage, num: '02' },
            { name: 'Charcoal', icon: Brush, num: '03' },
            { name: 'Pen Art', icon: Palette, num: '04' },
            { name: 'Watercolor', icon: Brush, num: '05' },
          ].map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-charcoal p-12 text-center space-y-8 group cursor-pointer transition-colors hover:bg-ivory dark:hover:bg-white/5"
            >
              <span className="text-[10px] tracking-tight text-gold uppercase font-bold block">{cat.num}</span>
              <div className="w-12 h-12 flex items-center justify-center mx-auto text-gold/30 transition-all group-hover:scale-125 group-hover:text-gold">
                <cat.icon size={24} />
              </div>
              <h3 className="font-serif text-xl tracking-tight">{cat.name}</h3>
              <div className="h-0.5 w-0 group-hover:w-full bg-gold mx-auto transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Artworks */}
      <section className="px-12 max-w-[1400px] mx-auto space-y-20">
        <div className="space-y-4 text-center">
          <span className="text-[11px] tracking-extrawide text-gold uppercase font-bold">Curated Selection</span>
          <h2 className="text-5xl md:text-6xl font-serif">Featured Works</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {featuredArtworks.map((artwork, idx) => (
            <motion.div
              key={artwork.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden aspect-[3/4] premium-card"
            >
              <img 
                src={artwork.image} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                alt={artwork.title} 
              />
              <div className="absolute inset-0 bg-white/90 dark:bg-charcoal/90 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-center items-center p-12 text-center translate-y-full group-hover:translate-y-0">
                <span className="text-[10px] text-gold font-bold uppercase tracking-extrawide mb-4">{artwork.category}</span>
                <h3 className="text-3xl font-serif mb-4 text-charcoal dark:text-white leading-tight">{artwork.title}</h3>
                <div className="w-8 h-px bg-gold mb-6" />
                <p className="text-xs opacity-50 font-light mb-8 line-clamp-3 italic">"{artwork.description}"</p>
                <Link to="/gallery" className="text-[10px] tracking-premium uppercase font-bold text-gold border border-gold px-6 py-3 hover:bg-gold hover:text-white transition-all">
                  View Detail
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-12">
        <div className="max-w-[1400px] mx-auto border-[2px] border-gold/10 p-20 md:p-32 text-center space-y-12 relative overflow-hidden">
          <div className="absolute inset-0 dot-pattern opacity-5" />
          <div className="absolute -top-32 -left-32 w-64 h-64 bg-gold/5 rounded-full blur-[100px]" />
          <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-gold/5 rounded-full blur-[100px]" />
          
          <div className="relative space-y-6">
            <span className="text-[11px] tracking-extrawide text-gold uppercase font-bold">Commission Work</span>
            <h2 className="text-5xl md:text-7xl font-serif text-charcoal dark:text-white leading-[1.1]">Own a Piece of <br/> <span className="italic">Imagination</span></h2>
            <p className="text-charcoal/50 dark:text-white/50 text-lg max-w-2xl mx-auto font-light leading-relaxed italic">
              Available for custom portraits and serenity studies. Let's create a visual story that resonates with your space.
            </p>
          </div>
          
          <div className="relative pt-6">
            <Link 
              to="/contact" 
              className="px-16 py-6 border border-gold text-charcoal dark:text-white text-[12px] tracking-premium uppercase font-bold transition-all hover:bg-gold hover:text-white hover:shadow-gold hover:shadow-2xl"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
