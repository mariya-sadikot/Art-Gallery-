/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, X, Expand } from 'lucide-react';
import { Artwork, CATEGORIES } from '../types';

interface Props {
  artworks: Artwork[];
}

export default function Gallery({ artworks }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);

  const filteredArtworks = artworks.filter(a => {
    const matchesSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          a.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || a.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-6 py-12 space-y-12 min-h-screen"
    >
      <div className="space-y-4">
        <h1 className="text-5xl font-serif text-center">Art Gallery</h1>
        <p className="text-center text-charcoal/60 dark:text-white/60 max-w-2xl mx-auto font-light">
          A collection of portraits, nature, charcoal, pen art, and watercolor studies. Each piece is a unique expression of emotion and technique.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-6 sticky top-24 z-30 bg-white/80 dark:bg-charcoal/80 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-ivory dark:border-white/5">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" size={20} />
          <input 
            type="text" 
            placeholder="Search artworks..." 
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-ivory dark:bg-white/10 focus:outline-none focus:ring-2 focus:ring-gold/30 transition-all font-light"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
          <button 
            onClick={() => setSelectedCategory('All')}
            className={`px-6 py-3 rounded-xl whitespace-nowrap transition-all uppercase tracking-widest text-xs font-bold border ${
              selectedCategory === 'All' ? 'bg-gold text-white border-gold' : 'border-gold/20 hover:border-gold/50'
            }`}
          >
            All
          </button>
          {CATEGORIES.map(cat => (
            <button 
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-3 rounded-xl whitespace-nowrap transition-all uppercase tracking-widest text-xs font-bold border ${
                selectedCategory === cat ? 'bg-gold text-white border-gold' : 'border-gold/20 hover:border-gold/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Artwork Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredArtworks.map((artwork) => (
            <motion.div
              layout
              key={artwork.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedArtwork(artwork)}
              className="premium-card group cursor-pointer overflow-hidden border-none"
            >
              <div className="aspect-[4/5] overflow-hidden relative">
                <img 
                  src={artwork.image} 
                  alt={artwork.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white">
                    <Expand size={24} />
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-1">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold">{artwork.category}</span>
                <h3 className="text-xl font-serif">{artwork.title}</h3>
                <p className="text-sm opacity-50 font-light truncate">{artwork.medium} &bull; {artwork.year}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* No results */}
      {filteredArtworks.length === 0 && (
        <div className="text-center py-24 space-y-4">
          <div className="w-20 h-20 bg-ivory dark:bg-white/10 rounded-full flex items-center justify-center mx-auto text-gold/50">
            <Search size={40} />
          </div>
          <h3 className="text-2xl font-serif opacity-50">No artworks found matching your criteria</h3>
        </div>
      )}

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedArtwork && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArtwork(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm"
            />
            
            <motion.div
              layoutId={`artwork-${selectedArtwork.id}`}
              className="relative max-w-6xl w-full bg-white dark:bg-charcoal rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl h-full md:h-auto max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedArtwork(null)}
                className="absolute top-6 right-6 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full z-20 backdrop-blur-md transition-colors"
              >
                <X size={24} />
              </button>

              <div className="md:w-3/5 bg-black flex items-center justify-center">
                <img 
                  src={selectedArtwork.image} 
                  alt={selectedArtwork.title} 
                  className="w-full h-full md:max-h-[80vh] object-contain"
                />
              </div>

              <div className="md:w-2/5 p-8 md:p-12 space-y-8 overflow-y-auto">
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 text-gold">
                    <span className="text-xs font-bold uppercase tracking-[0.3em] font-sans">{selectedArtwork.category}</span>
                  </div>
                  <h2 className="text-4xl font-serif leading-tight">{selectedArtwork.title}</h2>
                  <div className="w-12 h-1 bg-gold rounded-full" />
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-y-6 text-sm">
                    <div className="space-y-1">
                      <p className="opacity-40 uppercase tracking-widest text-[10px] font-bold">Medium</p>
                      <p className="font-medium">{selectedArtwork.medium}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="opacity-40 uppercase tracking-widest text-[10px] font-bold">Size</p>
                      <p className="font-medium">{selectedArtwork.size}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="opacity-40 uppercase tracking-widest text-[10px] font-bold">Created</p>
                      <p className="font-medium">{selectedArtwork.year}</p>
                    </div>
                  </div>

                  <div className="space-y-4 pt-6 border-t border-ivory dark:border-white/10">
                    <p className="opacity-40 uppercase tracking-widest text-[10px] font-bold">Description</p>
                    <p className="text-charcoal/80 dark:text-white/80 leading-relaxed font-light italic">
                      "{selectedArtwork.description}"
                    </p>
                  </div>
                </div>

                <div className="pt-12">
                  <button className="w-full py-4 bg-gold text-white rounded-xl font-bold transition-transform hover:scale-[1.02] active:scale-[0.98]">
                    Inquire About This Piece
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
