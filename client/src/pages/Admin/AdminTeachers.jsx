import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import {
  Plus,
  Edit2,
  Trash2,
  Users,
  Search,
  BookOpen,
  Briefcase,
  AlertCircle,
  Phone,
  Mail,
} from 'lucide-react';
import { Badge } from '../../components/Common/Badge';
import { Modal } from '../../components/Common/Modal';

export const AdminTeachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [qualification, setQualification] = useState('');
  const [experience, setExperience] = useState('');
  const [password, setPassword] = useState('');
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      const [tRes, cRes] = await Promise.all([
        api.get('/users/teachers'),
        api.get('/courses'),
      ]);
      if (tRes.data.success) setTeachers(tRes.data.teachers);
      if (cRes.data.success) setCourses(cRes.data.courses);
    } catch (err) {
      console.error('Error loading teachers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAddModal = () => {
    setEditingTeacher(null);
    setName('');
    setEmail('');
    setPhone('');
    setQualification('M.Tech in Computer Science');
    setExperience('5+ Years Industry Experience');
    setPassword('teacher123');
    setSelectedCourses([]);
    setError('');
    setModalOpen(true);
  };

  const openEditModal = (t) => {
    setEditingTeacher(t);
    setName(t.name);
    setEmail(t.email);
    setPhone(t.phone || '');
    setQualification(t.qualification || '');
    setExperience(t.experience || '');
    setPassword('');
    setSelectedCourses((t.assignedCourses || []).map((c) => (typeof c === 'object' ? c._id : c)));
    setError('');
    setModalOpen(true);
  };

  const toggleCourse = (id) => {
    setSelectedCourses((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleSaveTeacher = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const payload = {
        name,
        email,
        phone,
        qualification,
        experience,
        assignedCourses: selectedCourses,
      };
      if (password) payload.password = password;

      if (editingTeacher) {
        await api.put(`/users/teachers/${editingTeacher._id}`, payload);
      } else {
        await api.post('/users/teachers', payload);
      }

      setModalOpen(false);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving teacher.');
    }
  };

  const handleDelete = async (id, tName) => {
    if (!window.confirm(`Are you sure you want to remove teacher "${tName}"?`)) return;
    try {
      await api.delete(`/users/teachers/${id}`);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting teacher.');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Faculty & Instructors Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage teaching staff and map faculty to programming disciplines.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow transition-colors flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Teacher</span>
        </button>
      </div>

      {/* Teachers Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {teachers.map((teacher) => (
          <div
            key={teacher._id}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white font-black text-lg flex items-center justify-center shadow">
                    {teacher.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{teacher.name}</h3>
                    <p className="text-xs text-slate-500 font-mono">{teacher.email}</p>
                  </div>
                </div>
                <Badge variant="warning">Faculty</Badge>
              </div>

              <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                <div><strong>Qualification:</strong> {teacher.qualification || 'M.Tech Computer Science'}</div>
                <div><strong>Experience:</strong> {teacher.experience || 'Industry Professional'}</div>
                {teacher.phone && <div><strong>Contact:</strong> {teacher.phone}</div>}
              </div>

              {/* Assigned courses */}
              <div className="pt-2">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Assigned Teaching Disciplines
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {teacher.assignedCourses?.length === 0 ? (
                    <span className="text-xs text-slate-400 italic">No courses assigned yet</span>
                  ) : (
                    teacher.assignedCourses?.map((c) => (
                      <span
                        key={c._id || c}
                        className="px-2 py-0.5 rounded text-xs font-bold text-white shadow-sm"
                        style={{ backgroundColor: c.color || '#2563EB' }}
                      >
                        {c.name || 'Course'}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <button
                onClick={() => openEditModal(teacher)}
                className="px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5 text-blue-500" />
                <span>Edit Faculty</span>
              </button>
              <button
                onClick={() => handleDelete(teacher._id, teacher.name)}
                className="px-3.5 py-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingTeacher ? `Edit Faculty: ${editingTeacher.name}` : 'Add New Teacher'}
      >
        <form onSubmit={handleSaveTeacher} className="space-y-4 text-xs sm:text-sm">
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 text-rose-700 text-xs border border-rose-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Teacher Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Qualification</label>
              <input
                type="text"
                placeholder="e.g. M.Tech in CS"
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Password {editingTeacher && '(Leave blank to keep)'}
              </label>
              <input
                type="password"
                placeholder={editingTeacher ? 'Unchanged' : 'teacher123'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Teaching Experience</label>
            <input
              type="text"
              placeholder="e.g. 8+ Years Teaching C++ & Java"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Assign Courses To Teach</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {courses.map((course) => {
                const isSelected = selectedCourses.includes(course._id);
                return (
                  <button
                    type="button"
                    key={course._id}
                    onClick={() => toggleCourse(course._id)}
                    className={`p-2.5 rounded-xl border text-left text-xs font-bold transition-all ${
                      isSelected
                        ? 'border-amber-600 bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 ring-2 ring-amber-500/30'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{course.name}</span>
                      {isSelected && <span className="text-amber-600">✓</span>}
                    </div>
                  </button>
                );
              })}
            </div>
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
              {editingTeacher ? 'Save Faculty' : 'Add Teacher'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

