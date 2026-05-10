/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Artwork, WebsiteSettings, DEFAULT_SETTINGS, DEMO_ARTWORKS } from './types';

const SETTINGS_KEY = 'mariya_portfolio_settings';
const ARTWORKS_KEY = 'mariya_portfolio_artworks';

export const storage = {
  getSettings: (): WebsiteSettings => {
    const saved = localStorage.getItem(SETTINGS_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  },
  
  saveSettings: (settings: WebsiteSettings) => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  },
  
  getArtworks: (): Artwork[] => {
    const saved = localStorage.getItem(ARTWORKS_KEY);
    return saved ? JSON.parse(saved) : DEMO_ARTWORKS;
  },
  
  saveArtworks: (artworks: Artwork[]) => {
    localStorage.setItem(ARTWORKS_KEY, JSON.stringify(artworks));
  },
  
  addArtwork: (artwork: Omit<Artwork, 'id'>) => {
    const artworks = storage.getArtworks();
    const newArtwork = { ...artwork, id: Date.now().toString() };
    storage.saveArtworks([...artworks, newArtwork]);
    return newArtwork;
  },
  
  updateArtwork: (updated: Artwork) => {
    const artworks = storage.getArtworks();
    storage.saveArtworks(artworks.map(a => a.id === updated.id ? updated : a));
  },
  
  deleteArtwork: (id: string) => {
    const artworks = storage.getArtworks();
    storage.saveArtworks(artworks.filter(a => a.id !== id));
  }
};
