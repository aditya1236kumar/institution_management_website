import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import {
  Code2,
  Terminal,
  Database,
  Layers,
  Search,
  Clock,
  IndianRupee,
  BookOpen,
  CheckCircle,
  Sparkles,
  ChevronRight,
  UserCheck,
} from 'lucide-react';
import { Badge } from '../../components/Common/Badge';
import { Modal } from '../../components/Common/Modal';

export const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [syllabusModalOpen, setSyllabusModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get('/courses');
        if (res.data.success) {
          setCourses(res.data.courses);
        }
      } catch (err) {
        console.error('Failed to fetch courses:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const filtered = courses.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.code.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  const getCourseIcon = (code) => {
    if (code?.includes('CPP')) return <Code2 className="w-9 h-9 text-blue-500" />;
    if (code?.includes('JAVA')) return <Layers className="w-9 h-9 text-orange-500" />;
    if (code?.includes('PY')) return <Terminal className="w-9 h-9 text-emerald-500" />;
    if (code?.includes('SQL')) return <Database className="w-9 h-9 text-purple-500" />;
    return <BookOpen className="w-9 h-9 text-blue-500" />;
  };

  const handleOpenSyllabus = (course) => {
    setSelectedCourse(course);
    setSyllabusModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-10">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <Badge variant="primary">Comprehensive Curriculum</Badge>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Our Programming & Database Programs
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
          Explore our structured modules in C++, Java, Python, and MySQL. From core syntax to algorithms and production-grade architectures.
        </p>

        {/* Search Bar */}
        <div className="pt-4 max-w-md mx-auto relative">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by course name, topic, code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />
        </div>
      </div>

      {/* Courses Cards Grid */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-slate-500 text-sm">
          No courses found matching "{search}".
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filtered.map((course) => (
            <div
              key={course._id}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between"
            >
              {/* Card Header Top */}
              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                      {getCourseIcon(course.code)}
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                        {course.code}
                      </span>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                        {course.name}
                      </h2>
                    </div>
                  </div>
                  <Badge variant={course.badge === 'Most Popular' ? 'success' : 'primary'}>
                    {course.badge}
                  </Badge>
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {course.description}
                </p>

                {/* Details Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-xs">
                  <div>
                    <span className="text-slate-400 block font-medium">Duration</span>
                    <strong className="text-slate-800 dark:text-slate-100 font-bold">{course.duration}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Tuition Fee</span>
                    <strong className="text-slate-900 dark:text-white font-extrabold text-sm">
                      ₹{course.fee.toLocaleString()}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Level</span>
                    <strong className="text-slate-800 dark:text-slate-100 font-bold">{course.level || 'All Levels'}</strong>
                  </div>
                </div>

                {/* Quick Syllabus Topics Preview */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Syllabus Highlights ({course.syllabus?.length || 0} Modules)
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {course.syllabus?.slice(0, 3).map((mod, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span className="font-semibold">{mod.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 bg-slate-50/70 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                <button
                  onClick={() => handleOpenSyllabus(course)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold shadow-sm transition-colors"
                >
                  View Complete Syllabus
                </button>
                <a
                  href="/#contact"
                  className="px-5 py-2.5 rounded-xl text-white text-xs font-bold shadow-md hover:shadow-lg transition-all"
                  style={{ backgroundColor: course.color || '#2563EB' }}
                >
                  Enrol / Book Demo →
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Syllabus Modal */}
      {selectedCourse && (
        <Modal
          isOpen={syllabusModalOpen}
          onClose={() => setSyllabusModalOpen(false)}
          title={`${selectedCourse.name} (${selectedCourse.code}) — Comprehensive Syllabus`}
          maxWidth="max-w-3xl"
        >
          <div className="space-y-6 text-sm">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs text-slate-400">Duration:</span>
                <div className="font-bold text-slate-900 dark:text-white">{selectedCourse.duration}</div>
              </div>
              <div>
                <span className="text-xs text-slate-400">Total Modules:</span>
                <div className="font-bold text-slate-900 dark:text-white">{selectedCourse.syllabus?.length || 0} Modules</div>
              </div>
              <div>
                <span className="text-xs text-slate-400">Fee:</span>
                <div className="font-bold text-emerald-600 text-base">₹{selectedCourse.fee.toLocaleString()}</div>
              </div>
            </div>

            {/* Modules List */}
            <div className="space-y-4">
              {selectedCourse.syllabus?.map((module, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-xs font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span>{module.title}</span>
                    </h4>
                    {module.durationHours && (
                      <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {module.durationHours} Hours
                      </span>
                    )}
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300 pl-8">
                    {module.topics?.map((topic, tIdx) => (
                      <li key={tIdx} className="flex items-start gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 mt-1.5"></span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <a
                href="/#contact"
                onClick={() => setSyllabusModalOpen(false)}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow"
              >
                Enroll in This Course
              </a>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

