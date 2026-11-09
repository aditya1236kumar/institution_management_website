import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { FileText, Plus, Trash2, Link as LinkIcon, BookOpen, Clock, AlertCircle } from 'lucide-react';
import { Badge } from '../../components/Common/Badge';
import { Modal } from '../../components/Common/Modal';

export const TeacherMaterials = () => {
  const [materials, setMaterials] = useState([]);
  const [courses, setCourses] = useState([]);
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('note');
  const [course, setCourse] = useState('');
  const [batch, setBatch] = useState('');
  const [resourceLink, setResourceLink] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      const [mRes, cRes, bRes] = await Promise.all([
        api.get('/materials'),
        api.get('/courses'),
        api.get('/batches'),
      ]);
      if (mRes.data.success) setMaterials(mRes.data.materials);
      if (cRes.data.success) {
        setCourses(cRes.data.courses);
        if (cRes.data.courses.length > 0) setCourse(cRes.data.courses[0]._id);
      }
      if (bRes.data.success) setBatches(bRes.data.batches);
    } catch (err) {
      console.error('Error fetching materials:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAddModal = () => {
    setTitle('');
    setDescription('');
    setType('note');
    setResourceLink('');
    setDueDate('');
    setError('');
    setModalOpen(true);
  };

  const handleSaveMaterial = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const payload = {
        title,
        description,
        type,
        course,
        batch: batch || undefined,
        resourceLink,
        dueDate: dueDate || undefined,
      };

      const res = await api.post('/materials', payload);
      if (res.data.success) {
        setModalOpen(false);
        fetchData();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error uploading material.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this resource?')) return;
    try {
      await api.delete(`/materials/${id}`);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting material.');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-7 h-7 text-amber-500" />
            <span>Study Notes, Code & Assignments</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Distribute PDF notes, code repositories, and weekly homework assignments to students.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow transition-colors flex items-center gap-1.5 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Study Material</span>
        </button>
      </div>

      {/* Materials List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {materials.map((mat) => (
          <div
            key={mat._id}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant={mat.type === 'assignment' ? 'danger' : 'primary'}>
                  {mat.type.toUpperCase()}
                </Badge>
                <span className="text-[11px] text-slate-400">
                  {new Date(mat.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{mat.title}</h3>
                <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-0.5">
                  Track: {mat.course?.name} {mat.batch ? `(${mat.batch.name})` : ''}
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {mat.description}
              </p>

              {mat.dueDate && (
                <div className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400 font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Due Date: {new Date(mat.dueDate).toLocaleDateString()}</span>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              {mat.resourceLink ? (
                <a
                  href={mat.resourceLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-xs font-bold flex items-center gap-1.5 hover:bg-blue-100 transition-colors"
                >
                  <LinkIcon className="w-3.5 h-3.5" />
                  <span>Open Resource / Code</span>
                </a>
              ) : (
                <span className="text-xs text-slate-400 italic">No external URL</span>
              )}

              <button
                onClick={() => handleDelete(mat._id)}
                className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                title="Delete Resource"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Upload Study Material / Assignment"
      >
        <form onSubmit={handleSaveMaterial} className="space-y-4 text-xs sm:text-sm">
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 text-rose-700 text-xs border border-rose-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Title</label>
            <input
              type="text"
              required
              placeholder="e.g. C++ STL Practice Questions Set #1"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              >
                <option value="note">Study Note / PDF</option>
                <option value="assignment">Homework Assignment</option>
                <option value="code">Source Code Snippet</option>
                <option value="syllabus">Syllabus Guide</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Course</label>
              <select
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                required
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              >
                {courses.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Batch (Optional)</label>
              <select
                value={batch}
                onChange={(e) => setBatch(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              >
                <option value="">All Batches in Course</option>
                {batches.map((b) => (
                  <option key={b._id} value={b._id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Resource Link (Google Drive / GitHub / URL)
            </label>
            <input
              type="url"
              placeholder="https://github.com/kumar-classes/..."
              value={resourceLink}
              onChange={(e) => setResourceLink(e.target.value)}
              className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
            />
          </div>

          {type === 'assignment' && (
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Submission Deadline</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
          )}

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Instructions / Description</label>
            <textarea
              rows={3}
              placeholder="Detailed guidelines for students..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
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
              Post Material
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

