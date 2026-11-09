import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { useTheme } from '../../context/ThemeContext';
import {
  Code2,
  Terminal,
  Database,
  Layers,
  CheckCircle2,
  Users,
  Award,
  BookOpen,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  Star,
  Quote,
  Send,
  Calendar,
} from 'lucide-react';
import { Badge } from '../../components/Common/Badge';

export const Home = () => {
  const { settings } = useTheme();
  const [courses, setCourses] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryCourse, setInquiryCourse] = useState('C++');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [cRes, aRes, tRes] = await Promise.all([
          api.get('/courses'),
          api.get('/announcements'),
          api.get('/users/teachers'),
        ]);
        if (cRes.data.success) setCourses(cRes.data.courses);
        if (aRes.data.success) setAnnouncements(aRes.data.announcements.slice(0, 3));
        if (tRes.data.success) setFaculty(tRes.data.teachers);
      } catch (err) {
        console.error('Failed to load home page data:', err);
      }
    };
    loadData();
  }, []);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setInquirySent(true);
    setTimeout(() => {
      setInquiryName('');
      setInquiryPhone('');
      setInquiryMessage('');
      setInquirySent(false);
    }, 4000);
  };

  const getCourseIcon = (code) => {
    if (code?.includes('CPP')) return <Code2 className="w-8 h-8 text-blue-500" />;
    if (code?.includes('JAVA')) return <Layers className="w-8 h-8 text-orange-500" />;
    if (code?.includes('PY')) return <Terminal className="w-8 h-8 text-emerald-500" />;
    if (code?.includes('SQL')) return <Database className="w-8 h-8 text-purple-500" />;
    return <BookOpen className="w-8 h-8 text-blue-500" />;
  };

  return (
    <div className="space-y-16 lg:space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(37,99,235,0.15),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(37,99,235,0.25),rgba(15,23,42,0))]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-semibold shadow-sm animate-fade-in">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Admissions Open for Summer & Weekend Batches</span>
          </div>

          {/* Headline */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500">C++, Java, Python & MySQL</span> with Real-World Mentorship
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto">
              {settings.tagline || 'Accelerate your programming career with live classes, interactive timetables, personalized doubts support, and industry-vetted project coursework.'}
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/courses"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-base font-bold text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2"
              style={{ backgroundColor: settings.primaryColor || '#1E40AF' }}
            >
              <span>Explore All Courses</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-base font-bold text-slate-800 dark:text-white bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750 shadow-sm transition-all flex items-center justify-center gap-2"
            >
              <span>Student & Teacher Login</span>
            </Link>
          </div>

          {/* Hero Highlight Badges */}
          <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
            <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-2xl font-black text-blue-600 dark:text-blue-400">4 Core</div>
              <div className="text-xs text-slate-500 font-medium">Programming Tracks</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">100%</div>
              <div className="text-xs text-slate-500 font-medium">Practical Lab Work</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-2xl font-black text-amber-500">Live</div>
              <div className="text-xs text-slate-500 font-medium">Conflict-Free Timetable</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-2xl font-black text-purple-600 dark:text-purple-400">500+</div>
              <div className="text-xs text-slate-500 font-medium">Alumni in Top MNCs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <Badge variant="primary">Core Specializations</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Industry-Standard Curriculum
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Each course is designed with practical code drills, project assignments, and structured weekly assessments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course) => (
            <div
              key={course._id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all p-6 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60">
                    {getCourseIcon(course.code)}
                  </div>
                  <Badge variant={course.badge === 'Most Popular' ? 'success' : 'primary'}>
                    {course.badge}
                  </Badge>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {course.name}
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold tracking-wider uppercase mt-0.5">
                    Code: {course.code}
                  </p>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {course.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Duration:</span>
                    <span className="font-semibold">{course.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Tuition Fee:</span>
                    <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                      ₹{course.fee.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-4 border-t border-slate-100 dark:border-slate-800">
                <Link
                  to="/courses"
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-center block text-white transition-opacity hover:opacity-90 shadow"
                  style={{ backgroundColor: course.color || '#2563EB' }}
                >
                  View Full Syllabus →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-slate-100/70 dark:bg-slate-900/40 py-16 lg:py-20 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="warning">The Kumar Advantage</Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                Designed for Practical Mastery, Not Just Rote Theory
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                At {settings.instituteName || 'Kumar Coaching Classes'}, every lecture is accompanied by hands-on typing, live compiler diagnostics, and instant peer doubts clarification.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">Smart Conflict-Free Timetable</h4>
                    <p className="text-xs text-slate-500">Students access Weekly, Monthly, and Yearly schedule views with instant reschedule alerts.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">Two-Way Class Feedback & Doubts</h4>
                    <p className="text-xs text-slate-500">Students can like or ask questions under individual class slots; teachers answer right in the portal.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">Attendance & Assignment Tracking</h4>
                    <p className="text-xs text-slate-500">Real-time attendance logs and curated study notes available 24/7 on student dashboards.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Portal Card */}
            <div className="rounded-3xl p-8 bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 text-white shadow-2xl space-y-6 border border-blue-800/60">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-white/10 backdrop-blur">
                  <Award className="w-8 h-8 text-amber-400" />
                </div>
                <Badge variant="purple">Unified Portal</Badge>
              </div>
              <div>
                <h3 className="text-2xl font-bold">One Single Login for All Roles</h3>
                <p className="text-sm text-slate-300 mt-2">
                  Our system seamlessly detects whether you are an Administrator, Faculty Member, or Enrolled Student, redirecting you immediately to your personalized command center.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span>Admin Credentials:</span>
                  <code className="text-amber-300 font-mono">admin@kumarclasses.com</code>
                </div>
                <div className="flex items-center justify-between">
                  <span>Teacher Credentials:</span>
                  <code className="text-blue-300 font-mono">teacher.sharma@kumarclasses.com</code>
                </div>
                <div className="flex items-center justify-between">
                  <span>Student Credentials:</span>
                  <code className="text-emerald-300 font-mono">aarav@example.com</code>
                </div>
              </div>

              <Link
                to="/login"
                className="w-full py-3 rounded-xl bg-white text-blue-900 font-extrabold text-sm text-center block shadow hover:bg-slate-100 transition-colors"
              >
                Access Portal Login Now →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <Badge variant="primary">Distinguished Mentors</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Learn From Seasoned Engineers
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Our faculty brings years of software design, database optimization, and pedagogical experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {faculty.map((teacher) => (
            <div
              key={teacher._id}
              className="rounded-2xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-teal-500 text-white font-extrabold text-xl flex items-center justify-center shadow-md">
                  {teacher.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">{teacher.name}</h4>
                  <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">{teacher.qualification}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Experience: {teacher.experience || 'Experienced Computer Science Instructor'}
              </p>
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
                {teacher.assignedCourses?.map((c) => (
                  <span
                    key={c._id}
                    className="text-[11px] font-bold px-2 py-0.5 rounded text-white"
                    style={{ backgroundColor: c.color || '#2563EB' }}
                  >
                    {c.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-100/50 dark:bg-slate-900/30 py-16 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <Badge variant="purple">Alumni Voices</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Student Success Stories
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                "The C++ course by Prof. Sharma cleared all my pointer & memory management confusion. Within 4 months I passed technical rounds at my dream product company!"
              </p>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="font-bold text-sm text-slate-900 dark:text-white">Aarav Patel</div>
                <div className="text-xs text-slate-400">Software Engineer @ FinTech</div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                "Priya Ma'am's MySQL and Python classes are pure gold. The indexing drills and query optimization examples are directly applicable to production systems."
              </p>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="font-bold text-sm text-slate-900 dark:text-white">Diya Sharma</div>
                <div className="text-xs text-slate-400">Data Engineer @ Cloud Analytics</div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                "The web timetable system is incredible! Any schedule change notification pops up immediately, and I can ask doubts directly under each lecture."
              </p>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="font-bold text-sm text-slate-900 dark:text-white">Kabir Singh</div>
                <div className="text-xs text-slate-400">Full Stack Developer</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Admission Enquiry Form */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          {/* Left: Contact Info */}
          <div className="p-8 sm:p-12 text-white flex flex-col justify-between space-y-8" style={{ backgroundColor: settings.primaryColor || '#1E40AF' }}>
            <div className="space-y-4">
              <Badge variant="purple" className="bg-white/20 text-white border-none">Get In Touch</Badge>
              <h3 className="text-3xl font-extrabold">Ready to Elevate Your Programming Skills?</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                Visit our campus or drop an enquiry. Our academic counselors will schedule your free demo class and guide your curriculum choice.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <span>{settings.address || 'A-42, Tech Horizon Complex, Sector 62, Noida, NCR, India'}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-300 shrink-0" />
                <span>{settings.contactPhone || '+91 98765 43210'}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-200 shrink-0" />
                <span>{settings.contactEmail || 'contact@kumarclasses.com'}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <span>{settings.workingHours || 'Monday – Saturday: 8:00 AM – 8:00 PM'}</span>
              </div>
            </div>

            <div className="text-xs text-white/60">
              ⚡ Free Demo Classes available on every Saturday at 11:00 AM.
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="p-8 sm:p-12">
            <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Request Free Demo & Syllabus</h4>
            <p className="text-xs text-slate-500 mb-6">Fill out your details and we will reach out within 2 hours.</p>

            {inquirySent ? (
              <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h5 className="font-bold text-emerald-900 dark:text-emerald-200">Enquiry Received!</h5>
                <p className="text-xs text-emerald-700 dark:text-emerald-300">
                  Thank you, {inquiryName}. Our counselor will call you shortly on {inquiryPhone}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 00000"
                      value={inquiryPhone}
                      onChange={(e) => setInquiryPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Preferred Track</label>
                    <select
                      value={inquiryCourse}
                      onChange={(e) => setInquiryCourse(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="C++">C++ (OOPs & STL)</option>
                      <option value="Java">Java (Core & Advanced)</option>
                      <option value="Python">Python (Full Stack / Automation)</option>
                      <option value="MySQL">MySQL (Database Mastery)</option>
                      <option value="All">All 4 Programs Combo</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Questions / Background (Optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your current college/work background or any questions..."
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry & Book Demo</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

