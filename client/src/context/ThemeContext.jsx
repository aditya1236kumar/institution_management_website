import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const ThemeContext = createContext(null);

const DEFAULT_SETTINGS = {
  instituteName: 'Kumar Coaching Classes',
  tagline: 'Empowering Minds, Engineering Careers & Excellence in Tech',
  primaryColor: '#1E40AF',
  secondaryColor: '#0D9488',
  accentColor: '#F59E0B',
  bannerText: '🎓 Admissions Open for 2025 Programming & Database Batches! Register today for a Free Demo Class.',
  bannerActive: true,
  themeMode: 'light',
  contactPhone: '+91 98765 43210',
  contactEmail: 'contact@kumarclasses.com',
  address: 'A-42, Tech Horizon Complex, Sector 62, Noida, NCR, India',
  workingHours: 'Monday – Saturday: 8:00 AM – 8:00 PM',
};

// Helper to lighten/darken hex color
const adjustColor = (hex, percent) => {
  try {
    let num = parseInt(hex.replace('#', ''), 16);
    let amt = Math.round(2.55 * percent);
    let R = (num >> 16) + amt;
    let G = ((num >> 8) & 0x00ff) + amt;
    let B = (num & 0x0000ff) + amt;
    return (
      '#' +
      (
        0x1000000 +
        (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
        (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
        (B < 255 ? (B < 1 ? 0 : B) : 255)
      )
        .toString(16)
        .slice(1)
    );
  } catch (e) {
    return hex;
  }
};

export const ThemeProvider = ({ children }) => {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [isDark, setIsDark] = useState(() => {
    return (
      localStorage.getItem('kumar_theme') === 'dark' ||
      window.matchMedia('(prefers-color-scheme: dark)').matches
    );
  });
  const [loading, setLoading] = useState(true);

  // Apply colors to root CSS variables
  const applyColors = (cfg) => {
    if (!cfg) return;
    const root = document.documentElement;
    if (cfg.primaryColor) {
      root.style.setProperty('--brand-primary', cfg.primaryColor);
      root.style.setProperty('--brand-primary-hover', adjustColor(cfg.primaryColor, -15));
      root.style.setProperty('--brand-primary-light', adjustColor(cfg.primaryColor, 80));
    }
    if (cfg.secondaryColor) {
      root.style.setProperty('--brand-secondary', cfg.secondaryColor);
    }
    if (cfg.accentColor) {
      root.style.setProperty('--brand-accent', cfg.accentColor);
    }
  };

  // Fetch settings from API
  const fetchSettings = async () => {
    try {
      const res = await api.get('/settings');
      if (res.data.success && res.data.settings) {
        setSettings(res.data.settings);
        applyColors(res.data.settings);

        if (res.data.settings.themeMode === 'dark') {
          setIsDark(true);
        } else if (res.data.settings.themeMode === 'light') {
          setIsDark(false);
        }
      }
    } catch (err) {
      console.warn('Could not load site settings from API, using defaults.', err);
      applyColors(DEFAULT_SETTINGS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  // Update dark class on <html>
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('kumar_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('kumar_theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  // Update settings in state and persist to backend
  const updateSettings = async (newValues) => {
    const res = await api.put('/settings', newValues);
    if (res.data.success) {
      setSettings(res.data.settings);
      applyColors(res.data.settings);
      if (res.data.settings.themeMode === 'dark') {
        setIsDark(true);
      } else if (res.data.settings.themeMode === 'light') {
        setIsDark(false);
      }
      return res.data.settings;
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        settings,
        isDark,
        toggleTheme,
        updateSettings,
        refreshSettings: fetchSettings,
        loading,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

