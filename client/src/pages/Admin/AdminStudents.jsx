import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import {
  Plus,
  Edit2,
  Trash2,
  GraduationCap,
  Search,
  Mail,
  Phone,
  CheckSquare,
  AlertCircle,
  BookOpen,
} from 'lucide-react';
import { Badge } from '../../components/Common/Badge';
import { Modal } from '../../components/Common/Modal';

export const AdminStudents = () => {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [password, setPassword] = useState('');
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [selectedBatches, setSelectedBatches] = useState([]);
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      const [sRes, cRes, bRes] = await Promise.all([
        api.get('/users/students'),
        api.get('/courses'),
        api.get('/batches'),
      ]);
      if (sRes.data.success) setStudents(sRes.data.students);
      if (cRes.data.success) setCourses(cRes.data.courses);
      if (bRes.data.success) setBatches(bRes.data.batches);
    } catch (err) {
      console.error('Error fetching students data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAddModal = () => {
    setEditingStudent(null);
    setName('');
    setEmail('');
    setPhone('');
    setRollNumber(`STU-${Date.now().toString().slice(-4)}`);
    setPassword('student123');
    setSelectedCourses([]);
    setSelectedBatches([]);
    setError('');
    setModalOpen(true);
  };

  const openEditModal = (stu) => {
    setEditingStudent(stu);
    setName(stu.name);
    setEmail(stu.email);
    setPhone(stu.phone || '');
    setRollNumber(stu.rollNumber || '');
    setPassword('');
    setSelectedCourses((stu.assignedCourses || []).map((c) => (typeof c === 'object' ? c._id : c)));
    setSelectedBatches((stu.assignedBatches || []).map((b) => (typeof b === 'object' ? b._id : b)));
    setError('');
    setModalOpen(true);
  };

  const toggleCourse = (id) => {
    setSelectedCourses((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const toggleBatch = (id) => {
    setSelectedBatches((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    );
  };

  const handleSaveStudent = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const payload = {
        name,
        email,
        phone,
        rollNumber,
        assignedCourses: selectedCourses,
        assignedBatches: selectedBatches,
      };
      if (password) payload.password = password;

      if (editingStudent) {
        await api.put(`/users/students/${editingStudent._id}`, payload);
      } else {
        await api.post('/users/students', payload);
      }

      setModalOpen(false);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving student.');
    }
  };

  const handleDelete = async (id, sName) => {
    if (!window.confirm(`Are you sure you want to remove student "${sName}"?`)) return;
    try {
      await api.delete(`/users/students/${id}`);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting student.');
    }
  };

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      (s.rollNumber && s.rollNumber.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Student Management & Course Enrollment
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Enroll students, assign them to active course tracks and batch slots.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow transition-colors flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Student</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
        <input
          type="text"
          placeholder="Search students by name, email, roll number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
        />
      </div>

      {/* Students Table */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5">Student</th>
                <th className="px-5 py-3.5">Roll No</th>
                <th className="px-5 py-3.5">Enrolled Courses</th>
                <th className="px-5 py-3.5">Assigned Batches</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((stu) => (
                <tr key={stu._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-center">
                        {stu.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{stu.name}</div>
                        <div className="text-[11px] text-slate-400 font-mono">{stu.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 font-mono font-bold text-slate-600 dark:text-slate-300">
                    {stu.rollNumber || 'N/A'}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1">
                      {stu.assignedCourses?.map((c) => (
                        <span
                          key={c._id || c}
                          className="px-2 py-0.5 rounded text-[10px] font-bold text-white"
                          style={{ backgroundColor: c.color || '#2563EB' }}
                        >
                          {c.name || 'Course'}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1">
                      {stu.assignedBatches?.map((b) => (
                        <Badge key={b._id || b} variant="neutral">
                          {b.name || 'Batch'}
                        </Badge>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(stu)}
                        className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                        title="Edit Student"
                      >
                        <Edit2 className="w-3.5 h-3.5 text-blue-500" />
                      </button>
                      <button
                        onClick={() => handleDelete(stu._id, stu.name)}
                        className="p-1.5 rounded-lg border border-rose-200 dark:border-rose-900/60 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600"
                        title="Delete Student"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingStudent ? `Edit Student: ${editingStudent.name}` : 'Register New Student'}
      >
        <form onSubmit={handleSaveStudent} className="space-y-4 text-xs sm:text-sm">
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 text-rose-700 text-xs border border-rose-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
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
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Roll Number</label>
              <input
                type="text"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700 font-mono"
              />
            </div>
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
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Password {editingStudent && '(Leave blank to keep)'}
              </label>
              <input
                type="password"
                placeholder={editingStudent ? 'Unchanged' : 'student123'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
          </div>

          {/* Course Assignment Multi-Select */}
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Assign Enrolled Courses
            </label>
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
                        ? 'border-blue-600 bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 ring-2 ring-blue-500/30'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{course.name}</span>
                      {isSelected && <span className="text-blue-600">✓</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Batch Assignment */}
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Assign to Batches
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {batches.map((batch) => {
                const isSelected = selectedBatches.includes(batch._id);
                return (
                  <button
                    type="button"
                    key={batch._id}
                    onClick={() => toggleBatch(batch._id)}
                    className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-all ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 ring-2 ring-emerald-500/30'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold">{batch.name}</div>
                        <div className="text-[10px] text-slate-400">Course: {batch.course?.name}</div>
                      </div>
                      {isSelected && <span className="text-emerald-600 font-bold">✓</span>}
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
              {editingStudent ? 'Save Student' : 'Register Student'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

