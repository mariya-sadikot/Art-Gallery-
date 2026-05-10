/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Artwork {
  id: string;
  title: string;
  description: string;
  category: string;
  medium: string;
  size: string;
  year: string;
  image: string; // Base64
  isFeatured: boolean;
  isHero: boolean;
}

export interface WebsiteSettings {
  artistName: string;
  subtitle: string;
  tagline: string;
  heroTitle: string;
  heroDescription: string;
  heroButtonTextPrimary: string;
  heroButtonTextSecondary: string;
  heroArtworkId: string;
  aboutPreviewText: string;
  fullBiography: string;
  missionStatement: string;
  artistPhoto: string;
  contactEmail: string;
  phoneNumber: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  logoText: string;
  themeAccentColor: string;
  seoMetaTitle: string;
  seoMetaDescription: string;
}

export const DEFAULT_SETTINGS: WebsiteSettings = {
  artistName: "Mariya Sadikot",
  subtitle: "Self-Taught Artist from Gujarat, India",
  tagline: "Capturing emotions through art and imagination.",
  heroTitle: "Art That Speaks",
  heroDescription: "Explore a collection of evocative portraits, serene nature studies, and expressive charcoal sketches by Mariya Sadikot.",
  heroButtonTextPrimary: "Explore Gallery",
  heroButtonTextSecondary: "About the Artist",
  heroArtworkId: "1",
  aboutPreviewText: "Welcome to the artistic world of Mariya Sadikot, a passionate self-taught artist from Gujarat, India. Through portraits, nature studies, charcoal sketches, pen art, and watercolor paintings, she transforms imagination and emotion into meaningful visual stories.",
  fullBiography: "Mariya Sadikot is a self-taught artist based in Gujarat, India. Without formal training, she has developed her skills through dedication, observation, and continuous practice. Her work includes realistic portraits, expressive charcoal drawings, intricate pen art, serene nature compositions, and vibrant watercolor paintings. Each artwork reflects emotion, detail, and a deep love for artistic expression.",
  missionStatement: "My goal is to create artworks that inspire emotion, celebrate beauty, and tell stories that resonate with people.",
  artistPhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
  contactEmail: "mariya56902@gmail.com",
  phoneNumber: "+91 00000 00000",
  instagramUrl: "https://instagram.com",
  facebookUrl: "https://facebook.com",
  youtubeUrl: "https://youtube.com",
  logoText: "Mariya Sadikot",
  themeAccentColor: "#D4AF37",
  seoMetaTitle: "Mariya Sadikot | Self-Taught Artist Portfolio",
  seoMetaDescription: "Official portfolio of Mariya Sadikot, a self-taught artist from Gujarat, India specializing in portraits, charcoal, and watercolors.",
};

export const CATEGORIES = [
  "Portrait",
  "Nature",
  "Charcoal",
  "Pen Art",
  "Watercolor"
];

// Demo Artworks
export const DEMO_ARTWORKS: Artwork[] = [
  {
    id: "1",
    title: "Ethereal Portrait",
    description: "A detailed charcoal portrait exploring human fragility.",
    category: "Portrait",
    medium: "Charcoal on Paper",
    size: "12x18 inches",
    year: "2023",
    image: "https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?auto=format&fit=crop&q=80&w=800",
    isFeatured: true,
    isHero: true,
  },
  {
    id: "2",
    title: "Serenity",
    description: "Watercolor landscape depicting the quiet morning mist over a lake.",
    category: "Watercolor",
    medium: "Watercolor on Cold Press",
    size: "10x14 inches",
    year: "2024",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=800",
    isFeatured: true,
    isHero: false,
  },
  {
    id: "3",
    title: "Majestic Banyan",
    description: "Intricate pen art study of a centennial Banyan tree.",
    category: "Pen Art",
    medium: "Micron Pen on Paper",
    size: "16x20 inches",
    year: "2022",
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&q=80&w=800",
    isFeatured: false,
    isHero: false,
  },
];
