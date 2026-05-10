/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, Instagram, Facebook, Youtube, LogIn, ChevronUp, Search, Filter } from 'lucide-react';
import { storage } from './storage';
import { Artwork, WebsiteSettings, CATEGORIES } from './types';

// Admin Pages
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';

// Public Pages
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  const [settings, setSettings] = useState<WebsiteSettings>(storage.getSettings());
  const [artworks, setArtworks] = useState<Artwork[]>(storage.getArtworks());
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const updateAllData = () => {
    setSettings(storage.getSettings());
    setArtworks(storage.getArtworks());
  };

  return (
    <BrowserRouter>
      <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-charcoal text-white' : 'bg-white text-charcoal'}`}>
        <Navbar 
          settings={settings} 
          isMenuOpen={isMenuOpen} 
          setIsMenuOpen={setIsMenuOpen} 
          isDarkMode={isDarkMode} 
          toggleDarkMode={toggleDarkMode} 
        />
        
        <main className="pt-20">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home settings={settings} artworks={artworks} />} />
              <Route path="/gallery" element={<Gallery artworks={artworks} />} />
              <Route path="/about" element={<About settings={settings} />} />
              <Route path="/contact" element={<Contact settings={settings} />} />
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin/dashboard/*" element={<AdminDashboard onUpdate={updateAllData} />} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer settings={settings} />

        {/* Back to top */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="fixed bottom-8 right-8 p-3 rounded-full bg-gold text-white shadow-lg transition-transform hover:scale-110 z-50"
            >
              <ChevronUp size={24} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </BrowserRouter>
  );
}

function Navbar({ settings, isMenuOpen, setIsMenuOpen, isDarkMode, toggleDarkMode }: any) {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');

  if (isAdminPage) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-charcoal/95 backdrop-blur-md border-b border-gold/10">
      <div className="max-w-[1400px] mx-auto px-12 h-24 flex items-center justify-between">
        <div className="flex flex-col">
          <Link to="/" className="text-2xl font-serif font-medium tracking-premium uppercase text-charcoal dark:text-white">
            {settings.logoText}
          </Link>
          <span className="text-[10px] tracking-extrawide text-gold uppercase font-extrabold mt-1">
            Art Gallery &bull; Portfolio
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-12">
          <NavLink to="/" label="Home" />
          <NavLink to="/gallery" label="Gallery" />
          <NavLink to="/about" label="About" />
          <NavLink to="/contact" label="Contact" />
          <div className="w-px h-6 bg-gold/20 mx-4" />
          <div className="flex items-center space-x-4">
            <button onClick={toggleDarkMode} className="p-2 hover:text-gold transition-colors opacity-50 hover:opacity-100">
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link to="/admin" className="text-[10px] px-5 py-2 border border-gold/50 text-gold tracking-premium uppercase hover:bg-gold hover:text-white transition-all">
              Admin
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <button onClick={toggleDarkMode} className="p-2">
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white dark:bg-charcoal border-b border-gold/10"
          >
            <div className="flex flex-col p-8 space-y-6">
              <MobileNavLink to="/" label="Home" onClick={() => setIsMenuOpen(false)} />
              <MobileNavLink to="/gallery" label="Gallery" onClick={() => setIsMenuOpen(false)} />
              <MobileNavLink to="/about" label="About" onClick={() => setIsMenuOpen(false)} />
              <MobileNavLink to="/contact" label="Contact" onClick={() => setIsMenuOpen(false)} />
              <Link 
                to="/admin" 
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex w-fit text-[11px] px-6 py-3 border border-gold text-gold tracking-premium uppercase font-bold"
              >
                Admin Access
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function NavLink({ to, label }: { to: string; label: string }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link 
      to={to} 
      className={`text-[11px] tracking-premium uppercase transition-all hover:text-gold ${isActive ? 'text-gold font-bold border-b border-gold pb-1' : 'opacity-60 hover:opacity-100'}`}
    >
      {label}
    </Link>
  );
}

function MobileNavLink({ to, label, onClick }: any) {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link 
      to={to} 
      onClick={onClick}
      className={`text-sm tracking-premium uppercase font-bold transition-all ${isActive ? 'text-gold' : 'opacity-60'}`}
    >
      {label}
    </Link>
  );
}

function Footer({ settings }: { settings: WebsiteSettings }) {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');
  if (isAdminPage) return null;

  return (
    <footer className="bg-white dark:bg-charcoal/50 py-24 px-12 border-t border-ivory dark:border-white/5">
      <div className="max-w-[1400px] mx-auto space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 border-b border-ivory dark:border-white/5 pb-16">
          {CATEGORIES.map((cat, i) => (
            <Link key={cat} to="/gallery" className="flex flex-col gap-3 group">
              <span className="text-[11px] tracking-tighter text-gold uppercase font-extrabold">0{i + 1}</span>
              <h4 className="text-sm tracking-premium uppercase font-semibold group-hover:text-gold transition-colors">{cat}</h4>
              <div className="h-px w-0 group-hover:w-full bg-gold transition-all duration-500"></div>
            </Link>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="space-y-4 text-center md:text-left">
            <h3 className="text-2xl font-serif text-charcoal dark:text-white font-medium uppercase tracking-premium">{settings.logoText}</h3>
            <p className="text-[11px] tracking-extrawide text-gold uppercase font-extrabold">Self-Taught Artist &bull; Gujarat, India</p>
          </div>

          <div className="flex space-x-10">
            <SocialLink icon={Instagram} label="IG" href={settings.instagramUrl} />
            <SocialLink icon={Facebook} label="FB" href={settings.facebookUrl} />
            <SocialLink icon={Youtube} label="YT" href={settings.youtubeUrl} />
          </div>

          <div className="text-[10px] tracking-premium uppercase opacity-40">
            &copy; {new Date().getFullYear()} Art Studio. Created by AI.
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ icon: Icon, label, href }: any) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noreferrer" 
      className="w-12 h-12 border border-gold/20 rounded-full flex items-center justify-center text-[10px] tracking-tighter opacity-40 hover:opacity-100 hover:border-gold transition-all"
    >
      {label}
    </a>
  );
}

