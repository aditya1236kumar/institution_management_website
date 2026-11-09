import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Phone, Mail, MapPin, Clock, Heart, Shield, Code, ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  const { settings } = useTheme();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Col 1: Institute Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md"
                style={{ backgroundColor: settings.primaryColor || '#1E40AF' }}
              >
                {settings.instituteName ? settings.instituteName.charAt(0) : 'K'}
              </div>
              <span className="font-extrabold text-lg text-white tracking-tight">
                {settings.instituteName || 'Kumar Coaching Classes'}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {settings.tagline || 'Excellence in C++, Java, Python, and MySQL. Building next-generation software engineers and database experts through practical coding.'}
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700">
                <Shield className="w-3.5 h-3.5 text-blue-400" /> ISO Certified Institute
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700">
                <Code className="w-3.5 h-3.5 text-emerald-400" /> 100% Practical
              </span>
            </div>
          </div>

          {/* Col 2: Courses */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Programs Offered</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/courses" className="hover:text-white flex items-center gap-1.5 transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> C++ Programming (OOP & STL)
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white flex items-center gap-1.5 transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span> Core & Advanced Java
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white flex items-center gap-1.5 transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Python & Automation
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white flex items-center gap-1.5 transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span> MySQL & RDBMS Architecture
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Portal & Resources */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Quick Portals</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/login" className="hover:text-white flex items-center gap-1.5 transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" /> Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white flex items-center gap-1.5 transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" /> Teacher Portal
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white flex items-center gap-1.5 transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" /> Admin Administration
                </Link>
              </li>
              <li>
                <a href="/#timetable-glance" className="hover:text-white flex items-center gap-1.5 transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" /> Live Timetable
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Location */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Visit & Contact Us</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{settings.address || 'A-42, Sector 62, Noida, NCR, India'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{settings.contactPhone || '+91 98765 43210'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{settings.contactEmail || 'contact@kumarclasses.com'}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{settings.workingHours || 'Mon – Sat: 8:00 AM – 8:00 PM'}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {settings.instituteName || 'Kumar Coaching Classes'}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with React, Node.js, Express & MongoDB
          </p>
        </div>
      </div>
    </footer>
  );
};

