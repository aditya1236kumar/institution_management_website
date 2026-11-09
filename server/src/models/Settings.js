import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    instituteName: {
      type: String,
      default: 'Kumar Coaching Classes',
    },
    tagline: {
      type: String,
      default: 'Empowering Minds, Engineering Careers & Excellence in Tech',
    },
    logoUrl: {
      type: String,
      default: '',
    },
    primaryColor: {
      type: String,
      default: '#1E40AF', // Deep Blue
    },
    secondaryColor: {
      type: String,
      default: '#0D9488', // Teal
    },
    accentColor: {
      type: String,
      default: '#F59E0B', // Amber
    },
    bannerText: {
      type: String,
      default: '🎓 Admissions Open for 2025 Programming & Database Batches! Register today for a Free Demo Class.',
    },
    bannerActive: {
      type: Boolean,
      default: true,
    },
    themeMode: {
      type: String,
      enum: ['light', 'dark', 'system'],
      default: 'light',
    },
    contactPhone: {
      type: String,
      default: '+91 98765 43210',
    },
    contactEmail: {
      type: String,
      default: 'info@kumarclasses.com',
    },
    address: {
      type: String,
      default: 'A-42, Tech Horizon Complex, Sector 62, Noida, NCR, India',
    },
    workingHours: {
      type: String,
      default: 'Monday – Saturday: 8:00 AM – 8:00 PM | Sunday: 9:00 AM – 2:00 PM',
    },
    socialLinks: {
      youtube: { type: String, default: 'https://youtube.com' },
      github: { type: String, default: 'https://github.com' },
      linkedin: { type: String, default: 'https://linkedin.com' },
      twitter: { type: String, default: 'https://twitter.com' },
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Settings', settingsSchema);

