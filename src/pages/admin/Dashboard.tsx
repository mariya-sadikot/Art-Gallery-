/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ChangeEvent } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, Settings, Image as ImageIcon, Home, 
  Contact, Search, HelpCircle, LogOut, Plus, Edit, 
  Trash2, Star, Eye, Save, X, Phone, Mail, Instagram,
  Facebook, Youtube, Palette, Menu
} from 'lucide-react';
import { storage } from '../../storage';
import { Artwork, WebsiteSettings, CATEGORIES } from '../../types';

interface Props {
  onUpdate: () => void;
}

export default function AdminDashboard({ onUpdate }: Props) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem('mariya_auth');
    if (!auth) {
      navigate('/admin');
    } else {
      setIsAdmin(true);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('mariya_auth');
    navigate('/admin');
  };

  if (!isAdmin) return null;

  const isActive = (path: string) => location.pathname.includes(path);

  return (
    <div className="min-h-screen bg-ivory flex">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`w-64 bg-charcoal text-white flex flex-col fixed inset-y-0 z-50 transition-transform duration-300 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-8 flex items-center justify-between">
          <div className="flex flex-col">
            <Link to="/" className="text-2xl font-serif text-gold font-bold">Mariya CMS</Link>
            <p className="text-[10px] uppercase tracking-widest text-white/50 mt-1">Portfolio Manager</p>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="p-2 lg:hidden text-white/40 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          <SidebarLink to="/admin/dashboard" icon={LayoutDashboard} label="Overview" active={location.pathname === '/admin/dashboard'} onClick={() => setIsSidebarOpen(false)} />
          <SidebarLink to="/admin/dashboard/artworks" icon={ImageIcon} label="Artworks" active={isActive('artworks')} onClick={() => setIsSidebarOpen(false)} />
          <SidebarLink to="/admin/dashboard/hero" icon={Home} label="Hero Settings" active={isActive('hero')} onClick={() => setIsSidebarOpen(false)} />
          <SidebarLink to="/admin/dashboard/settings" icon={Settings} label="Website Info" active={isActive('settings')} onClick={() => setIsSidebarOpen(false)} />
          <SidebarLink to="/admin/dashboard/contact" icon={Contact} label="Contact & SEO" active={isActive('contact')} onClick={() => setIsSidebarOpen(false)} />
        </nav>

        <div className="p-6 border-t border-white/5 space-y-4">
          <Link to="/" className="flex items-center space-x-3 text-white/70 hover:text-white transition-colors text-sm">
            <Eye size={18} />
            <span>Preview Site</span>
          </Link>
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-3 text-red-400 hover:text-red-300 transition-colors text-sm w-full text-left"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Top Header for Mobile */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gold/10 flex items-center justify-between px-6 z-30">
        <span className="font-serif font-bold text-gold">Mariya Dashboard</span>
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-charcoal">
          <Menu size={24} />
        </button>
      </div>

      {/* Main Content */}
      <main className="lg:ml-64 flex-1 p-6 lg:p-10 pt-24 lg:pt-10 overflow-y-auto min-h-screen">
        <Routes>
          <Route index element={<Overview />} />
          <Route path="artworks" element={<ArtworkManager onUpdate={onUpdate} />} />
          <Route path="hero" element={<HeroSettings onUpdate={onUpdate} />} />
          <Route path="settings" element={<GeneralSettings onUpdate={onUpdate} />} />
          <Route path="contact" element={<ContactSeoSettings onUpdate={onUpdate} />} />
        </Routes>
      </main>
    </div>
  );
}

function SidebarLink({ to, icon: Icon, label, active, onClick }: any) {
  return (
    <Link 
      to={to} 
      onClick={onClick}
      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
        active ? 'bg-gold text-white shadow-lg shadow-gold/20' : 'text-white/80 hover:bg-white/5 hover:text-white'
      }`}
    >
      <Icon size={18} className={active ? 'text-white' : 'text-gold'} />
      <span className="text-sm font-medium">{label}</span>
    </Link>
  );
}

function Overview() {
  const artworks = storage.getArtworks();
  const settings = storage.getSettings();

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-serif">Welcome back, Mariya</h1>
        <p className="opacity-50">Here is what's happening with your portfolio.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Artworks" value={artworks.length} icon={ImageIcon} />
        <StatCard title="Featured Works" value={artworks.filter(a => a.isFeatured).length} icon={Star} />
        <StatCard title="Categories" value={CATEGORIES.length} icon={Palette} />
      </div>

      <div className="bg-white rounded-3xl p-8 border border-gold/10 shadow-sm">
        <h2 className="text-xl font-serif mb-6">Quick Website Info</h2>
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest opacity-40 mb-1">Artist Name</p>
            <p className="font-medium text-lg">{settings.artistName}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest opacity-40 mb-1">Contact Email</p>
            <p className="font-medium text-lg">{settings.contactEmail}</p>
          </div>
          <div className="col-span-2">
            <p className="text-xs font-bold uppercase tracking-widest opacity-40 mb-1">Current Tagline</p>
            <p className="font-medium italic opacity-70">"{settings.tagline}"</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon }: any) {
  return (
    <div className="bg-white rounded-3xl p-8 border border-gold/10 shadow-sm flex items-center justify-between">
      <div className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-widest opacity-40">{title}</p>
        <p className="text-4xl font-serif text-gold">{value}</p>
      </div>
      <div className="w-14 h-14 bg-ivory rounded-2xl flex items-center justify-center text-gold">
        <Icon size={24} />
      </div>
    </div>
  );
}

function ArtworkManager({ onUpdate }: { onUpdate: () => void }) {
  const [artworks, setArtworks] = useState<Artwork[]>(storage.getArtworks());
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [currentArtwork, setCurrentArtwork] = useState<Partial<Artwork>>({});
  const [search, setSearch] = useState('');

  const filtered = artworks.filter(a => 
    a.title.toLowerCase().includes(search.toLowerCase()) || 
    a.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = () => {
    if (!currentArtwork.title || !currentArtwork.image) {
      alert('Title and Image are required');
      return;
    }

    if ('id' in currentArtwork) {
      storage.updateArtwork(currentArtwork as Artwork);
    } else {
      storage.addArtwork(currentArtwork as Omit<Artwork, 'id'>);
    }
    
    setArtworks(storage.getArtworks());
    setIsEditing(false);
    setCurrentArtwork({});
    onUpdate();
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this artwork?')) {
      storage.deleteArtwork(id);
      setArtworks(storage.getArtworks());
      onUpdate();
    }
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentArtwork({ ...currentArtwork, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h1 className="text-3xl font-serif">Artwork Management</h1>
          <p className="opacity-50">Add, edit or remove pieces from your gallery.</p>
        </div>
        <button 
          onClick={() => { setIsEditing(true); setCurrentArtwork({ category: 'Portrait', isFeatured: false, isHero: false, year: new Date().getFullYear().toString() }); }}
          className="bg-gold text-white px-6 py-3 rounded-xl font-bold flex items-center space-x-2 shadow-lg shadow-gold/20 hover:-translate-y-1 transition-all"
        >
          <Plus size={20} />
          <span>Add New Piece</span>
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30" size={20} />
        <input 
          type="text" 
          placeholder="Search by title or category..." 
          className="w-full pl-12 pr-4 py-3 rounded-xl bg-white border border-gold/10 focus:outline-none focus:ring-2 focus:ring-gold/30"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map(art => (
          <div key={art.id} className="bg-white rounded-2xl overflow-hidden border border-gold/10 shadow-sm group">
            <div className="aspect-square relative">
              <img src={art.image} className="w-full h-full object-cover" alt="" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                <button 
                  onClick={() => { setCurrentArtwork(art); setIsEditing(true); }}
                  className="p-3 bg-white text-charcoal rounded-full hover:bg-gold hover:text-white transition-colors"
                >
                  <Edit size={18} />
                </button>
                <button 
                  onClick={() => handleDelete(art.id)}
                  className="p-3 bg-white text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              {art.isFeatured && (
                <div className="absolute top-4 left-4 p-2 bg-gold text-white rounded-full">
                  <Star size={14} fill="white" />
                </div>
              )}
            </div>
            <div className="p-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gold">{art.category}</p>
              <h3 className="font-serif truncate">{art.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Editor Modal */}
      <AnimatePresence>
        {isEditing && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto space-y-8"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif">{currentArtwork.id ? 'Edit Artwork' : 'Add New Artwork'}</h2>
                <button onClick={() => setIsEditing(false)} className="p-2 opacity-50 hover:opacity-100"><X size={24} /></button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Image Upload Area */}
                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-40">Artwork Image</label>
                  <div 
                    className="aspect-square bg-ivory rounded-2xl border-2 border-dashed border-gold/20 flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer"
                    onClick={() => document.getElementById('image-input')?.click()}
                  >
                    {currentArtwork.image ? (
                      <img src={currentArtwork.image} className="w-full h-full object-cover" alt="" />
                    ) : (
                      <>
                        <ImageIcon size={40} className="text-gold/30 mb-2" />
                        <p className="text-xs opacity-40">Click to upload image</p>
                      </>
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold uppercase">
                      Change Image
                    </div>
                  </div>
                  <input id="image-input" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  <p className="text-[10px] opacity-40 italic">Note: High resolution images recommended. Image will be stored locally.</p>
                </div>

                {/* Form Fields */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold opacity-60">Title</label>
                    <input 
                      type="text" 
                      className="w-full p-3 bg-ivory rounded-xl border-none focus:ring-1 focus:ring-gold"
                      value={currentArtwork.title || ''}
                      onChange={(e) => setCurrentArtwork({ ...currentArtwork, title: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold opacity-60">Category</label>
                      <select 
                        className="w-full p-3 bg-ivory rounded-xl border-none focus:ring-1 focus:ring-gold"
                        value={currentArtwork.category || ''}
                        onChange={(e) => setCurrentArtwork({ ...currentArtwork, category: e.target.value })}
                      >
                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold opacity-60">Year</label>
                      <input 
                        type="text" 
                        className="w-full p-3 bg-ivory rounded-xl border-none focus:ring-1 focus:ring-gold"
                        value={currentArtwork.year || ''}
                        onChange={(e) => setCurrentArtwork({ ...currentArtwork, year: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold opacity-60">Medium</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Charcoal on Paper"
                        className="w-full p-3 bg-ivory rounded-xl border-none focus:ring-1 focus:ring-gold"
                        value={currentArtwork.medium || ''}
                        onChange={(e) => setCurrentArtwork({ ...currentArtwork, medium: e.target.value })}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold opacity-60">Size</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 12x18 in"
                        className="w-full p-3 bg-ivory rounded-xl border-none focus:ring-1 focus:ring-gold"
                        value={currentArtwork.size || ''}
                        onChange={(e) => setCurrentArtwork({ ...currentArtwork, size: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold opacity-60">Description</label>
                    <textarea 
                      rows={3}
                      className="w-full p-3 bg-ivory rounded-xl border-none focus:ring-1 focus:ring-gold"
                      value={currentArtwork.description || ''}
                      onChange={(e) => setCurrentArtwork({ ...currentArtwork, description: e.target.value })}
                    />
                  </div>

                  <div className="flex gap-6 pt-2">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={currentArtwork.isFeatured || false} 
                        onChange={(e) => setCurrentArtwork({ ...currentArtwork, isFeatured: e.target.checked })}
                        className="rounded text-gold focus:ring-gold"
                      />
                      <span className="text-xs font-bold uppercase tracking-widest opacity-60">Featured</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-4 pt-6 border-t">
                <button onClick={() => setIsEditing(false)} className="px-8 py-3 rounded-xl border border-gold/20 hover:bg-ivory transition-colors">Cancel</button>
                <button onClick={handleSave} className="px-8 py-3 bg-gold text-white rounded-xl font-bold shadow-lg shadow-gold/20 flex items-center space-x-2">
                  <Save size={18} />
                  <span>Save Artwork</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function HeroSettings({ onUpdate }: { onUpdate: () => void }) {
  const [settings, setSettings] = useState<WebsiteSettings>(storage.getSettings());
  const artworks = storage.getArtworks();

  const handleSave = () => {
    storage.saveSettings(settings);
    onUpdate();
    alert('Hero settings saved');
  };

  return (
    <div className="max-w-4xl space-y-12 pb-20">
      <div className="space-y-2">
        <h1 className="text-3xl font-serif">Hero Section Settings</h1>
        <p className="opacity-50">Control the first impression of your website.</p>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-gold/10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
             <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-widest opacity-40">Hero Title</label>
                <input 
                  type="text" 
                  className="w-full p-4 rounded-xl bg-ivory border-none focus:ring-1 focus:ring-gold"
                  value={settings.heroTitle}
                  onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-widest opacity-40">Hero Subtitle</label>
                <input 
                  type="text" 
                  className="w-full p-4 rounded-xl bg-ivory border-none focus:ring-1 focus:ring-gold"
                  value={settings.subtitle}
                  onChange={(e) => setSettings({ ...settings, subtitle: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-widest opacity-40">Hero Description</label>
                <textarea 
                  rows={4}
                  className="w-full p-4 rounded-xl bg-ivory border-none focus:ring-1 focus:ring-gold"
                  value={settings.heroDescription}
                  onChange={(e) => setSettings({ ...settings, heroDescription: e.target.value })}
                />
              </div>
          </div>

          <div className="space-y-6">
             <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest opacity-40">Select Hero Artwork</label>
                <div className="grid grid-cols-2 gap-4 h-64 overflow-y-auto no-scrollbar border-2 border-ivory p-2 rounded-2xl">
                  {artworks.map(art => (
                    <div 
                      key={art.id} 
                      onClick={() => setSettings({ ...settings, heroArtworkId: art.id })}
                      className={`relative aspect-square rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                        settings.heroArtworkId === art.id ? 'border-gold' : 'border-transparent opacity-50 grayscale hover:grayscale-0'
                      }`}
                    >
                      <img src={art.image} className="w-full h-full object-cover" alt="" />
                      {settings.heroArtworkId === art.id && (
                        <div className="absolute top-2 right-2 bg-gold text-white p-1 rounded-full shadow-md">
                          <Star size={12} fill="white" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
             </div>

             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-40">Button Primary</label>
                  <input 
                    type="text" 
                    className="w-full p-3 rounded-xl bg-ivory border-none focus:ring-1 focus:ring-gold text-sm"
                    value={settings.heroButtonTextPrimary}
                    onChange={(e) => setSettings({ ...settings, heroButtonTextPrimary: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-40">Button Secondary</label>
                  <input 
                    type="text" 
                    className="w-full p-3 rounded-xl bg-ivory border-none focus:ring-1 focus:ring-gold text-sm"
                    value={settings.heroButtonTextSecondary}
                    onChange={(e) => setSettings({ ...settings, heroButtonTextSecondary: e.target.value })}
                  />
                </div>
             </div>
          </div>
        </div>

        <div className="flex justify-end pt-6 border-t">
          <button 
            onClick={handleSave}
            className="px-12 py-4 bg-gold text-white rounded-xl font-bold shadow-lg shadow-gold/20 flex items-center space-x-3 transition-transform hover:-translate-y-1"
          >
            <Save size={20} />
            <span>Save Hero Section</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function GeneralSettings({ onUpdate }: { onUpdate: () => void }) {
  const [settings, setSettings] = useState<WebsiteSettings>(storage.getSettings());

  const handleSave = () => {
    storage.saveSettings(settings);
    onUpdate();
    alert('Profile settings saved');
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSettings({ ...settings, artistPhoto: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl space-y-12 pb-20">
      <div className="space-y-2">
        <h1 className="text-3xl font-serif">Artist Profile & Info</h1>
        <p className="opacity-50">Manage your biography and overall branding.</p>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-gold/10 space-y-10">
        <div className="flex flex-col md:flex-row gap-10">
          <div className="w-1/3 space-y-4">
            <label className="text-xs font-bold uppercase tracking-widest opacity-40">Artist Photo</label>
            <div 
              className="aspect-[4/5] rounded-3xl overflow-hidden relative group cursor-pointer border-2 border-ivory"
              onClick={() => document.getElementById('photo-input')?.click()}
            >
              <img src={settings.artistPhoto} className="w-full h-full object-cover" alt="" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold uppercase">
                Change Photo
              </div>
            </div>
            <input id="photo-input" type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
          </div>

          <div className="flex-1 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-widest opacity-40">Artist Name</label>
                <input 
                  type="text" 
                  className="w-full p-4 rounded-xl bg-ivory border-none focus:ring-1 focus:ring-gold"
                  value={settings.artistName}
                  onChange={(e) => setSettings({ ...settings, artistName: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-widest opacity-40">Logo Text</label>
                <input 
                  type="text" 
                  className="w-full p-4 rounded-xl bg-ivory border-none focus:ring-1 focus:ring-gold"
                  value={settings.logoText}
                  onChange={(e) => setSettings({ ...settings, logoText: e.target.value })}
                />
              </div>
            </div>
            
            <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-widest opacity-40">Tagline</label>
                <input 
                  type="text" 
                  className="w-full p-4 rounded-xl bg-ivory border-none focus:ring-1 focus:ring-gold"
                  value={settings.tagline}
                  onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                />
            </div>

            <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-widest opacity-40">Home Preview Text</label>
                <textarea 
                  rows={3}
                  className="w-full p-4 rounded-xl bg-ivory border-none focus:ring-1 focus:ring-gold"
                  value={settings.aboutPreviewText}
                  onChange={(e) => setSettings({ ...settings, aboutPreviewText: e.target.value })}
                />
            </div>
          </div>
        </div>

        <div className="space-y-6">
           <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-widest opacity-40">Full Biography</label>
              <textarea 
                rows={6}
                className="w-full p-4 rounded-xl bg-ivory border-none focus:ring-1 focus:ring-gold"
                value={settings.fullBiography}
                onChange={(e) => setSettings({ ...settings, fullBiography: e.target.value })}
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-widest opacity-40">Mission Statement</label>
              <textarea 
                rows={3}
                className="w-full p-4 rounded-xl bg-ivory border-none focus:ring-1 focus:ring-gold font-serif italic"
                value={settings.missionStatement}
                onChange={(e) => setSettings({ ...settings, missionStatement: e.target.value })}
              />
            </div>
        </div>

        <div className="flex justify-end pt-6 border-t">
          <button 
            onClick={handleSave}
            className="px-12 py-4 bg-gold text-white rounded-xl font-bold shadow-lg shadow-gold/20 flex items-center space-x-3"
          >
            <Save size={20} />
            <span>Update Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function ContactSeoSettings({ onUpdate }: { onUpdate: () => void }) {
  const [settings, setSettings] = useState<WebsiteSettings>(storage.getSettings());

  const handleSave = () => {
    storage.saveSettings(settings);
    onUpdate();
    alert('Contact & SEO settings saved');
  };

  return (
    <div className="max-w-4xl space-y-12 pb-20">
      <div className="space-y-2">
        <h1 className="text-3xl font-serif">Contact & SEO Information</h1>
        <p className="opacity-50">Manage how people reach you and how robots see your site.</p>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-gold/10 space-y-12">
        <div className="space-y-6">
           <h3 className="text-lg font-serif border-b pb-2">Direct Contact</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-40 flex items-center gap-2"><Mail size={12} /> Email</label>
                  <input type="text" className="w-full p-4 rounded-xl bg-ivory border-none" value={settings.contactEmail} onChange={(e) => setSettings({...settings, contactEmail: e.target.value})} />
              </div>
              <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-40 flex items-center gap-2"><Phone size={12} /> Phone</label>
                  <input type="text" className="w-full p-4 rounded-xl bg-ivory border-none" value={settings.phoneNumber} onChange={(e) => setSettings({...settings, phoneNumber: e.target.value})} />
              </div>
           </div>
        </div>

        <div className="space-y-6">
           <h3 className="text-lg font-serif border-b pb-2">Social Links</h3>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-40 flex items-center gap-2"><Instagram size={12} /> Instagram</label>
                  <input type="text" className="w-full p-4 rounded-xl bg-ivory border-none text-xs" value={settings.instagramUrl} onChange={(e) => setSettings({...settings, instagramUrl: e.target.value})} />
              </div>
              <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-40 flex items-center gap-2"><Facebook size={12} /> Facebook</label>
                  <input type="text" className="w-full p-4 rounded-xl bg-ivory border-none text-xs" value={settings.facebookUrl} onChange={(e) => setSettings({...settings, facebookUrl: e.target.value})} />
              </div>
              <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-40 flex items-center gap-2"><Youtube size={12} /> YouTube</label>
                  <input type="text" className="w-full p-4 rounded-xl bg-ivory border-none text-xs" value={settings.youtubeUrl} onChange={(e) => setSettings({...settings, youtubeUrl: e.target.value})} />
              </div>
           </div>
        </div>

        <div className="space-y-6">
           <h3 className="text-lg font-serif border-b pb-2">SEO Optimization</h3>
           <div className="space-y-4">
              <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-40">Meta Title</label>
                  <input type="text" className="w-full p-4 rounded-xl bg-ivory border-none" value={settings.seoMetaTitle} onChange={(e) => setSettings({...settings, seoMetaTitle: e.target.value})} />
              </div>
              <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-40">Meta Description</label>
                  <textarea rows={3} className="w-full p-4 rounded-xl bg-ivory border-none" value={settings.seoMetaDescription} onChange={(e) => setSettings({...settings, seoMetaDescription: e.target.value})} />
              </div>
           </div>
        </div>

        <div className="flex justify-end pt-6 border-t">
          <button 
            onClick={handleSave}
            className="px-12 py-4 bg-gold text-white rounded-xl font-bold shadow-lg shadow-gold/20"
          >
            Save All Settings
          </button>
        </div>
      </div>
    </div>
  );
}
