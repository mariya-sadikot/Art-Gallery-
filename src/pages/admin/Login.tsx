/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Lock, Eye, EyeOff, User } from 'lucide-react';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'Mariya Sadikot' && password === 'Mariya') {
      localStorage.setItem('mariya_auth', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-ivory p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-3xl p-10 shadow-2xl space-y-8 border border-gold/10"
      >
        <div className="text-center space-y-2">
          <div className="w-20 h-20 bg-gold/10 rounded-2xl flex items-center justify-center mx-auto text-gold mb-4">
            <Lock size={40} />
          </div>
          <h1 className="text-3xl font-serif">Admin Access</h1>
          <p className="text-sm opacity-50">Enter your credentials to manage the portfolio</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest opacity-60 ml-1">Username</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={20} />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Mariya Sadikot"
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-ivory border-none focus:ring-2 focus:ring-gold/30 transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest opacity-60 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={20} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-12 py-4 rounded-xl bg-ivory border-none focus:ring-2 focus:ring-gold/30 transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-gold transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-500 text-sm text-center font-medium"
            >
              {error}
            </motion.p>
          )}

          <button
            type="submit"
            className="w-full py-4 bg-gold text-white rounded-xl font-bold transition-all hover:shadow-xl hover:-translate-y-1 active:translate-y-0 shadow-lg shadow-gold/20"
          >
            Sign In
          </button>
        </form>
        
        <div className="text-center">
            <button 
                onClick={() => navigate('/')}
                className="text-sm opacity-40 hover:opacity-100 transition-opacity"
            >
                Back to Website
            </button>
        </div>
      </motion.div>
    </div>
  );
}
