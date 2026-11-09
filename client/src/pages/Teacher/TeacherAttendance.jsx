import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { CheckSquare, Calendar, Check, X, Clock, Save, History, BookOpen } from 'lucide-react';
import { Badge } from '../../components/Common/Badge';

export const TeacherAttendance = () => {
  const [batches, setBatches] = useState([]);
  const [selectedBatchId, setSelectedBatchId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [topicCovered, setTopicCovered] = useState('');
  const [records, setRecords] = useState([]); // [{ student: id, status: 'present'|'absent'|'late', remark: '' }]
  const [history, setHistory] = useState([]);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const fetchBatches = async () => {
      try {
        const res = await api.get('/users/teacher/my-students');
        if (res.data.success && res.data.batches.length > 0) {
          setBatches(res.data.batches);
          setSelectedBatchId(res.data.batches[0]._id);
        }
      } catch (err) {
        console.error('Error fetching teacher batches:', err);
      }
    };
    fetchBatches();
  }, []);

  // When selectedBatchId or date changes, initialize records and fetch past attendance
  useEffect(() => {
    if (!selectedBatchId) return;
    const batch = batches.find((b) => b._id === selectedBatchId);
    if (batch && batch.students) {
      // Default all to 'present'
      setRecords(
        batch.students.map((s) => ({
          student: s._id,
          name: s.name,
          rollNumber: s.rollNumber,
          status: 'present',
          remark: '',
        }))
      );
    }

    // Fetch history
    const loadHistory = async () => {
      try {
        const res = await api.get(`/attendance/batch/${selectedBatchId}`);
        if (res.data.success) {
          setHistory(res.data.records);
        }
      } catch (err) {
        console.error('Error loading attendance history:', err);
      }
    };
    loadHistory();
  }, [selectedBatchId, batches]);

  const setStudentStatus = (studentId, status) => {
    setRecords((prev) =>
      prev.map((r) => (r.student === studentId ? { ...r, status } : r))
    );
  };

  const setStudentRemark = (studentId, remark) => {
    setRecords((prev) =>
      prev.map((r) => (r.student === studentId ? { ...r, remark } : r))
    );
  };

  const handleMarkAll = (status) => {
    setRecords((prev) => prev.map((r) => ({ ...r, status })));
  };

  const handleSaveAttendance = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');

    try {
      const payload = {
        batchId: selectedBatchId,
        date,
        records: records.map((r) => ({
          student: r.student,
          status: r.status,
          remark: r.remark,
        })),
        topicCovered,
      };

      const res = await api.post('/attendance', payload);
      if (res.data.success) {
        setSuccessMsg('Attendance records successfully saved!');
        // Refresh history
        const hRes = await api.get(`/attendance/batch/${selectedBatchId}`);
        if (hRes.data.success) setHistory(hRes.data.records);
        setTimeout(() => setSuccessMsg(''), 4000);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving attendance.');
    } finally {
      setSaving(false);
    }
  };

  const currentBatch = batches.find((b) => b._id === selectedBatchId);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <CheckSquare className="w-7 h-7 text-amber-500" />
            <span>Classroom Attendance Tracker</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Mark daily attendance per cohort, record topics covered, and track student presence.
          </p>
        </div>

        {successMsg && (
          <div className="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 text-xs font-bold flex items-center gap-1.5 shadow-sm">
            <Check className="w-4 h-4" />
            <span>{successMsg}</span>
          </div>
        )}
      </div>

      {/* Select Batch & Date Bar */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Select Batch</label>
          <select
            value={selectedBatchId}
            onChange={(e) => setSelectedBatchId(e.target.value)}
            className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
          >
            {batches.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name} ({b.course?.name})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Session Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
          />
        </div>

        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Lecture Topic Covered</label>
          <input
            type="text"
            placeholder="e.g. C++ OOPs Inheritance & Virtual Functions"
            value={topicCovered}
            onChange={(e) => setTopicCovered(e.target.value)}
            className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
          />
        </div>
      </div>

      {/* Roster & Quick Mark Buttons */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden space-y-4 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Student Roster ({records.length} Students)
            </h3>
            <span className="text-xs text-slate-500">Cohort: {currentBatch?.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleMarkAll('present')}
              className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 text-xs font-bold hover:bg-emerald-100 transition-colors"
            >
              Mark All Present
            </button>
            <button
              type="button"
              onClick={() => handleMarkAll('absent')}
              className="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-300 text-xs font-bold hover:bg-rose-100 transition-colors"
            >
              Mark All Absent
            </button>
          </div>
        </div>

        {/* Student Records List */}
        <div className="space-y-3">
          {records.map((r) => (
            <div
              key={r.student}
              className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 font-bold flex items-center justify-center">
                  {r.name?.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">{r.name}</div>
                  <div className="text-[11px] text-slate-400 font-mono">{r.rollNumber || 'STU-NEW'}</div>
                </div>
              </div>

              {/* Status Selector Pills */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStudentStatus(r.student, 'present')}
                  className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 transition-all ${
                    r.status === 'present'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'border border-slate-200 dark:border-slate-700 text-slate-600 hover:bg-emerald-50'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" /> Present
                </button>

                <button
                  type="button"
                  onClick={() => setStudentStatus(r.student, 'late')}
                  className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 transition-all ${
                    r.status === 'late'
                      ? 'bg-amber-500 text-white shadow-sm'
                      : 'border border-slate-200 dark:border-slate-700 text-slate-600 hover:bg-amber-50'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" /> Late
                </button>

                <button
                  type="button"
                  onClick={() => setStudentStatus(r.student, 'absent')}
                  className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1 transition-all ${
                    r.status === 'absent'
                      ? 'bg-rose-600 text-white shadow-sm'
                      : 'border border-slate-200 dark:border-slate-700 text-slate-600 hover:bg-rose-50'
                  }`}
                >
                  <X className="w-3.5 h-3.5" /> Absent
                </button>
              </div>

              {/* Optional Remark */}
              <div className="w-full sm:w-48">
                <input
                  type="text"
                  placeholder="Optional remark..."
                  value={r.remark}
                  onChange={(e) => setStudentRemark(r.student, e.target.value)}
                  className="w-full px-2.5 py-1.5 border rounded-lg bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-[11px]"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={handleSaveAttendance}
            disabled={saving || records.length === 0}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs shadow flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving Records...' : 'Save Attendance'}</span>
          </button>
        </div>
      </div>

      {/* Attendance History for this Batch */}
      {history.length > 0 && (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <History className="w-5 h-5 text-blue-500" />
            <span>Past Attendance Sessions</span>
          </h3>

          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {history.map((h) => {
              const presentCount = h.records.filter((r) => r.status === 'present').length;
              const total = h.records.length;
              const pct = total > 0 ? Math.round((presentCount / total) * 100) : 0;

              return (
                <div key={h._id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-slate-800 dark:text-slate-200">
                      {new Date(h.date).toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
                    </div>
                    <div className="text-slate-500 text-[11px]">Topic: {h.topicCovered || 'Regular Class Lecture'}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      {presentCount} / {total} Present ({pct}%)
                    </span>
                    <Badge variant={pct >= 75 ? 'success' : pct >= 50 ? 'warning' : 'danger'}>
                      {pct >= 75 ? 'Good' : 'Low'}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

