import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { FileText, Link as LinkIcon, Clock, BookOpen, Download, ExternalLink } from 'lucide-react';
import { Badge } from '../../components/Common/Badge';

export const StudentMaterials = () => {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        const res = await api.get('/materials');
        if (res.data.success) {
          setMaterials(res.data.materials);
        }
      } catch (err) {
        console.error('Error loading materials:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMaterials();
  }, []);

  const filtered = filterType === 'all'
    ? materials
    : materials.filter((m) => m.type === filterType);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-7 h-7 text-blue-600" />
            <span>Course Study Materials & Assignments</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Access lecture slides, GitHub repositories, algorithm problem sheets, and homework assignments.
          </p>
        </div>

        {/* Type Filter Buttons */}
        <div className="p-1 rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center text-xs font-bold text-slate-700 dark:text-slate-300 self-start sm:self-auto">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-lg transition-all ${filterType === 'all' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow' : ''}`}
          >
            All ({materials.length})
          </button>
          <button
            onClick={() => setFilterType('note')}
            className={`px-3 py-1.5 rounded-lg transition-all ${filterType === 'note' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow' : ''}`}
          >
            Notes
          </button>
          <button
            onClick={() => setFilterType('assignment')}
            className={`px-3 py-1.5 rounded-lg transition-all ${filterType === 'assignment' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow' : ''}`}
          >
            Assignments
          </button>
        </div>
      </div>

      {/* Materials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.length === 0 ? (
          <div className="p-12 text-center col-span-2 text-slate-400 text-xs italic">
            No study materials or assignments found in this category.
          </div>
        ) : (
          filtered.map((mat) => (
            <div
              key={mat._id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant={mat.type === 'assignment' ? 'danger' : 'primary'}>
                    {mat.type.toUpperCase()}
                  </Badge>
                  <span className="text-[11px] text-slate-400">
                    Uploaded on {new Date(mat.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{mat.title}</h3>
                  <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-0.5">
                    Course: {mat.course?.name} • Faculty: {mat.author?.name}
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {mat.description}
                </p>

                {mat.dueDate && (
                  <div className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400 font-bold">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Submission Due: {new Date(mat.dueDate).toLocaleDateString()}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                {mat.resourceLink ? (
                  <a
                    href={mat.resourceLink}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 shadow transition-colors"
                  >
                    <span>Access Resource Material</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-xs text-slate-400 italic">No external resource URL attached</span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

