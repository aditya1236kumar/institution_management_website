import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import {
  Palette,
  Check,
  Save,
  Sparkles,
  Sun,
  Moon,
  Building,
  Phone,
  Mail,
  MapPin,
  Clock,
  Eye,
  RefreshCw,
} from 'lucide-react';
import { Badge } from '../../components/Common/Badge';

const COLOR_PRESETS = [
  { name: 'Royal Blue & Teal', primary: '#1E40AF', secondary: '#0D9488', accent: '#F59E0B' },
  { name: 'Deep Indigo & Violet', primary: '#4338CA', secondary: '#7C3AED', accent: '#EC4899' },
  { name: 'Forest Emerald & Cyan', primary: '#047857', secondary: '#0891B2', accent: '#EAB308' },
  { name: 'Classic Crimson & Navy', primary: '#BE123C', secondary: '#1E3A8A', accent: '#F97316' },
  { name: 'Modern Charcoal & Amber', primary: '#334155', secondary: '#475569', accent: '#D97706' },
];

export const AdminThemeSettings = () => {
  const { settings, updateSettings, isDark, toggleTheme } = useTheme();

  const [instituteName, setInstituteName] = useState('');
  const [tagline, setTagline] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#1E40AF');
  const [secondaryColor, setSecondaryColor] = useState('#0D9488');
  const [accentColor, setAccentColor] = useState('#F59E0B');
  const [bannerText, setBannerText] = useState('');
  const [bannerActive, setBannerActive] = useState(true);
  const [themeMode, setThemeMode] = useState('light');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [address, setAddress] = useState('');
  const [workingHours, setWorkingHours] = useState('');

  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (settings) {
      setInstituteName(settings.instituteName || 'Kumar Coaching Classes');
      setTagline(settings.tagline || '');
      setPrimaryColor(settings.primaryColor || '#1E40AF');
      setSecondaryColor(settings.secondaryColor || '#0D9488');
      setAccentColor(settings.accentColor || '#F59E0B');
      setBannerText(settings.bannerText || '');
      setBannerActive(settings.bannerActive ?? true);
      setThemeMode(settings.themeMode || 'light');
      setContactPhone(settings.contactPhone || '');
      setContactEmail(settings.contactEmail || '');
      setAddress(settings.address || '');
      setWorkingHours(settings.workingHours || '');
    }
  }, [settings]);

  const handleApplyPreset = (preset) => {
    setPrimaryColor(preset.primary);
    setSecondaryColor(preset.secondary);
    setAccentColor(preset.accent);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);

    try {
      const payload = {
        instituteName,
        tagline,
        primaryColor,
        secondaryColor,
        accentColor,
        bannerText,
        bannerActive,
        themeMode,
        contactPhone,
        contactEmail,
        address,
        workingHours,
      };

      await updateSettings(payload);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Palette className="w-7 h-7 text-blue-600" />
            <span>Theme & Institute Branding Settings</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Customize branding, color palette, logo text, notification banners, and light/dark theme. Changes apply site-wide instantly!
          </p>
        </div>

        {saveSuccess && (
          <div className="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 text-xs font-bold flex items-center gap-1.5 shadow-sm">
            <Check className="w-4 h-4" />
            <span>Applied site-wide & saved to DB!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* Color Palette Section */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Color Palette & Brand Accents</h3>
              <p className="text-xs text-slate-500">Pick custom hex colors or select from our pre-curated high-contrast palettes.</p>
            </div>
            <Badge variant="primary">Real-Time CSS Vars</Badge>
          </div>

          {/* Preset Buttons */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quick Presets</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {COLOR_PRESETS.map((p) => (
                <button
                  type="button"
                  key={p.name}
                  onClick={() => handleApplyPreset(p)}
                  className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-all text-left space-y-2 group"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: p.primary }}></span>
                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: p.secondary }}></span>
                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: p.accent }}></span>
                  </div>
                  <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300 truncate group-hover:text-blue-600">
                    {p.name}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Color Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">Primary Brand Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="w-12 h-10 rounded-xl cursor-pointer border-none bg-transparent"
                />
                <input
                  type="text"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 font-mono text-xs uppercase"
                />
              </div>
              <span className="text-[10px] text-slate-400">Used for navigation headers, main CTAs, and banners.</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">Secondary Accent Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={secondaryColor}
                  onChange={(e) => setSecondaryColor(e.target.value)}
                  className="w-12 h-10 rounded-xl cursor-pointer border-none bg-transparent"
                />
                <input
                  type="text"
                  value={secondaryColor}
                  onChange={(e) => setSecondaryColor(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 font-mono text-xs uppercase"
                />
              </div>
              <span className="text-[10px] text-slate-400">Used for secondary buttons and highlight badges.</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">Alert / Accent Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="w-12 h-10 rounded-xl cursor-pointer border-none bg-transparent"
                />
                <input
                  type="text"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 font-mono text-xs uppercase"
                />
              </div>
              <span className="text-[10px] text-slate-400">Used for special tags, stars, and announcement badges.</span>
            </div>
          </div>
        </div>

        {/* Institute Info & Tagline */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Institute Identity & Logo Text</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Institute Name</label>
              <input
                type="text"
                required
                value={instituteName}
                onChange={(e) => setInstituteName(e.target.value)}
                className="w-full px-3 py-2.5 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Theme Mode</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setThemeMode('light')}
                  className={`py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    themeMode === 'light' ? 'bg-blue-600 text-white shadow-sm' : 'border-slate-300 text-slate-600'
                  }`}
                >
                  <Sun className="w-4 h-4 text-amber-300" /> Light Mode
                </button>
                <button
                  type="button"
                  onClick={() => setThemeMode('dark')}
                  className={`py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    themeMode === 'dark' ? 'bg-blue-600 text-white shadow-sm' : 'border-slate-300 text-slate-600'
                  }`}
                >
                  <Moon className="w-4 h-4 text-slate-200" /> Dark Mode
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Institute Tagline</label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full px-3 py-2.5 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-xs sm:text-sm"
            />
          </div>
        </div>

        {/* Announcement Ticker Banner */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Site-Wide Header Notice Banner</h3>
              <p className="text-xs text-slate-500">Displays at the very top of the website for all visitors and students.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={bannerActive}
                onChange={(e) => setBannerActive(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div>
            <input
              type="text"
              value={bannerText}
              onChange={(e) => setBannerText(e.target.value)}
              placeholder="e.g. 🎓 Admissions Open for 2025 Programming & Database Batches!"
              className="w-full px-3 py-2.5 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-xs sm:text-sm"
            />
          </div>

          {/* Live Preview of Banner */}
          {bannerActive && (
            <div className="pt-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Live Preview:</span>
              <div
                className="p-2 text-white text-xs text-center rounded-xl shadow-inner font-medium flex items-center justify-center gap-2"
                style={{ backgroundColor: primaryColor }}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>{bannerText || 'Banner text preview...'}</span>
              </div>
            </div>
          )}
        </div>

        {/* Contact Info Settings */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs sm:text-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Institute Contact Information</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Contact Phone</label>
              <input
                type="text"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Contact Email</label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Campus Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Operating Hours</label>
              <input
                type="text"
                value={workingHours}
                onChange={(e) => setWorkingHours(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
          </div>
        </div>

        {/* Save CTA */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm shadow-xl flex items-center gap-2 transition-all hover:scale-105 disabled:opacity-50"
          >
            {saving ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>Save & Apply Settings Instantly</span>
          </button>
        </div>
      </form>
    </div>
  );
};

