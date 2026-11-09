import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import {
  Plus,
  Edit2,
  Trash2,
  BookOpen,
  IndianRupee,
  Clock,
  Layers,
  AlertCircle,
  Check,
} from 'lucide-react';
import { Badge } from '../../components/Common/Badge';
import { Modal } from '../../components/Common/Modal';

export const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);

  // Form states
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('');
  const [fee, setFee] = useState('');
  const [color, setColor] = useState('#2563EB');
  const [badge, setBadge] = useState('Popular');
  const [level, setLevel] = useState('Beginner to Advanced');
  const [syllabusText, setSyllabusText] = useState('');
  const [error, setError] = useState('');

  const fetchCourses = async () => {
    try {
      const res = await api.get('/courses');
      if (res.data.success) {
        setCourses(res.data.courses);
      }
    } catch (err) {
      console.error('Error fetching courses:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const openAddModal = () => {
    setEditingCourse(null);
    setName('');
    setCode('');
    setDescription('');
    setDuration('3 Months (48 Hours)');
    setFee('8000');
    setColor('#2563EB');
    setBadge('Popular');
    setLevel('Beginner to Advanced');
    setSyllabusText('Module 1: Foundations\nModule 2: Advanced Concepts\nModule 3: Project & Assessment');
    setError('');
    setModalOpen(true);
  };

  const openEditModal = (c) => {
    setEditingCourse(c);
    setName(c.name);
    setCode(c.code);
    setDescription(c.description);
    setDuration(c.duration);
    setFee(c.fee.toString());
    setColor(c.color || '#2563EB');
    setBadge(c.badge || 'Popular');
    setLevel(c.level || 'Beginner to Advanced');
    const modLines = (c.syllabus || []).map((m) => m.title).join('\n');
    setSyllabusText(modLines || 'Module 1: Core Fundamentals');
    setError('');
    setModalOpen(true);
  };

  const handleSaveCourse = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const syllabusModules = syllabusText
        .split('\n')
        .filter((line) => line.trim())
        .map((line, idx) => ({
          title: line.trim(),
          topics: ['Practical Lab Drills', 'Code Implementation', 'Doubt Clearing'],
          durationHours: 12,
        }));

      const payload = {
        name,
        code,
        description,
        duration,
        fee: Number(fee),
        color,
        badge,
        level,
        syllabus: syllabusModules,
      };

      if (editingCourse) {
        await api.put(`/courses/${editingCourse._id}`, payload);
      } else {
        await api.post('/courses', payload);
      }

      setModalOpen(false);
      fetchCourses();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving course.');
    }
  };

  const handleDeleteCourse = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete the course "${name}"?`)) return;
    try {
      await api.delete(`/courses/${id}`);
      fetchCourses();
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting course.');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Course Catalog Manager
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Add, update fees, modify syllabus modules, or delete programming tracks.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow transition-colors flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Course</span>
        </button>
      </div>

      {/* Courses Table / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <div
            key={course._id}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3.5 h-3.5 rounded-full"
                    style={{ backgroundColor: course.color || '#2563EB' }}
                  />
                  <span className="font-mono text-xs font-bold text-slate-400 uppercase">
                    {course.code}
                  </span>
                </div>
                <Badge variant={course.badge === 'Most Popular' ? 'success' : 'primary'}>
                  {course.badge}
                </Badge>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {course.name}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                {course.description}
              </p>

              <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 text-xs text-slate-600 dark:text-slate-300">
                <div>
                  <span className="text-slate-400 block">Duration</span>
                  <strong>{course.duration}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Fee</span>
                  <strong className="text-slate-900 dark:text-white">₹{course.fee.toLocaleString()}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Enrolled</span>
                  <strong>{course.studentCount || 0} Students</strong>
                </div>
              </div>

              {/* Syllabus items count */}
              <div className="text-xs text-slate-500 font-medium">
                Syllabus: {course.syllabus?.length || 0} Modules configured
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <button
                onClick={() => openEditModal(course)}
                className="px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5 text-blue-500" />
                <span>Edit Course</span>
              </button>
              <button
                onClick={() => handleDeleteCourse(course._id, course.name)}
                className="px-3.5 py-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Course Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCourse ? `Edit Course: ${editingCourse.name}` : 'Add New Course'}
      >
        <form onSubmit={handleSaveCourse} className="space-y-4 text-xs sm:text-sm">
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 text-rose-700 text-xs border border-rose-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Course Name</label>
              <input
                type="text"
                required
                placeholder="e.g. C++ Programming"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Course Code</label>
              <input
                type="text"
                required
                placeholder="e.g. CPP-101"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700 uppercase"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Description</label>
            <textarea
              rows={2}
              required
              placeholder="What students will learn in this course..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Duration</label>
              <input
                type="text"
                required
                placeholder="e.g. 3 Months (48 Hours)"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Tuition Fee (₹)</label>
              <input
                type="number"
                required
                placeholder="8000"
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Badge Color (Hex)</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-10 h-9 p-0.5 border rounded-lg cursor-pointer"
                />
                <input
                  type="text"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-full px-2 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-xs font-mono"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Syllabus Modules (One title per line)
            </label>
            <textarea
              rows={4}
              placeholder="Module 1: Syntax & Variables&#10;Module 2: OOP & Memory&#10;Module 3: Algorithms & Project"
              value={syllabusText}
              onChange={(e) => setSyllabusText(e.target.value)}
              className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700 font-mono text-xs"
            />
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 border rounded-xl text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow"
            >
              {editingCourse ? 'Save Changes' : 'Create Course'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

