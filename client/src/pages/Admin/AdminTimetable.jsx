import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import {
  Calendar as CalendarIcon,
  Plus,
  Clock,
  MapPin,
  Video,
  AlertTriangle,
  CheckCircle,
  Filter,
  Grid,
  CalendarDays,
  LayoutGrid,
} from 'lucide-react';
import { Badge } from '../../components/Common/Badge';
import { Modal } from '../../components/Common/Modal';
import { TimetableWeekly } from '../../components/Timetable/TimetableWeekly';
import { TimetableMonthly } from '../../components/Timetable/TimetableMonthly';
import { TimetableYearly } from '../../components/Timetable/TimetableYearly';
import { SlotModal } from '../../components/Timetable/SlotModal';

export const AdminTimetable = () => {
  const [view, setView] = useState('weekly'); // 'weekly' | 'monthly' | 'yearly'
  const [slots, setSlots] = useState([]);
  const [courses, setCourses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('');

  // Selected slot for detail modal
  const [activeSlot, setActiveSlot] = useState(null);
  const [slotDetailOpen, setSlotDetailOpen] = useState(false);

  // Add/Edit Slot Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null);

  // Form states
  const [formCourse, setFormCourse] = useState('');
  const [formBatch, setFormBatch] = useState('');
  const [formTeacher, setFormTeacher] = useState('');
  const [formSlotType, setFormSlotType] = useState('recurring');
  const [formDayOfWeek, setFormDayOfWeek] = useState('Monday');
  const [formDate, setFormDate] = useState('');
  const [formStartTime, setFormStartTime] = useState('09:00');
  const [formEndTime, setFormEndTime] = useState('10:30');
  const [formLocationType, setFormLocationType] = useState('room');
  const [formRoom, setFormRoom] = useState('Lab 1');
  const [formOnlineLink, setFormOnlineLink] = useState('');
  const [formNotes, setFormNotes] = useState('');
  const [conflictWarning, setConflictWarning] = useState(null);
  const [savingSlot, setSavingSlot] = useState(false);

  const fetchTimetableData = async () => {
    try {
      const [sRes, cRes, tRes, bRes] = await Promise.all([
        api.get('/timetable'),
        api.get('/courses'),
        api.get('/users/teachers'),
        api.get('/batches'),
      ]);
      if (sRes.data.success) setSlots(sRes.data.slots);
      if (cRes.data.success) setCourses(cRes.data.courses);
      if (tRes.data.success) setTeachers(tRes.data.teachers);
      if (bRes.data.success) setBatches(bRes.data.batches);
    } catch (err) {
      console.error('Error fetching timetable data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTimetableData();
  }, []);

  const openAddSlotModal = () => {
    setEditingSlot(null);
    setFormCourse(courses[0]?._id || '');
    setFormBatch(batches[0]?._id || '');
    setFormTeacher(teachers[0]?._id || '');
    setFormSlotType('recurring');
    setFormDayOfWeek('Monday');
    setFormDate(new Date().toISOString().slice(0, 10));
    setFormStartTime('09:00');
    setFormEndTime('10:30');
    setFormLocationType('room');
    setFormRoom('Lab 1');
    setFormOnlineLink('');
    setFormNotes('');
    setConflictWarning(null);
    setModalOpen(true);
  };

  const handleBatchChange = (batchId) => {
    setFormBatch(batchId);
    const found = batches.find((b) => b._id === batchId);
    if (found) {
      if (found.course) setFormCourse(found.course._id || found.course);
      if (found.teacher) setFormTeacher(found.teacher._id || found.teacher);
      if (found.room) setFormRoom(found.room);
    }
  };

  const handleSaveSlot = async (e, force = false) => {
    if (e) e.preventDefault();
    setConflictWarning(null);
    setSavingSlot(true);

    try {
      const payload = {
        course: formCourse,
        batch: formBatch,
        teacher: formTeacher,
        slotType: formSlotType,
        dayOfWeek: formSlotType === 'recurring' ? formDayOfWeek : undefined,
        specificDate: formSlotType === 'one-time' ? formDate : undefined,
        startTime: formStartTime,
        endTime: formEndTime,
        locationType: formLocationType,
        room: formLocationType === 'room' ? formRoom : undefined,
        onlineLink: formLocationType === 'online' ? formOnlineLink : undefined,
        notes: formNotes,
        ignoreConflict: force,
      };

      if (editingSlot) {
        await api.put(`/timetable/${editingSlot._id}`, payload);
      } else {
        await api.post('/timetable', payload);
      }

      setModalOpen(false);
      fetchTimetableData();
    } catch (err) {
      if (err.response && err.response.status === 409) {
        // Conflict detected!
        setConflictWarning(err.response.data.message);
      } else {
        alert(err.response?.data?.message || 'Error saving timetable slot.');
      }
    } finally {
      setSavingSlot(false);
    }
  };

  const handleSelectSlot = (slot) => {
    setActiveSlot(slot);
    setSlotDetailOpen(true);
  };

  const handleSlotUpdated = (updated) => {
    setSlots((prev) => prev.map((s) => (s._id === updated._id ? updated : s)));
    fetchTimetableData();
  };

  // Filter slots
  const visibleSlots = selectedCourseFilter
    ? slots.filter((s) => (s.course?._id || s.course) === selectedCourseFilter)
    : slots;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Timetable & Schedule Manager
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Dynamic scheduling engine with automated conflict prevention for teachers and lab rooms.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* View Toggle Buttons */}
          <div className="p-1 rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center text-xs font-bold text-slate-700 dark:text-slate-300">
            <button
              onClick={() => setView('weekly')}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                view === 'weekly' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm' : ''
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Weekly</span>
            </button>
            <button
              onClick={() => setView('monthly')}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                view === 'monthly' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm' : ''
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Monthly</span>
            </button>
            <button
              onClick={() => setView('yearly')}
              className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                view === 'yearly' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm' : ''
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Yearly</span>
            </button>
          </div>

          <button
            onClick={openAddSlotModal}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Class Slot</span>
          </button>
        </div>
      </div>

      {/* Filter by Course Pill Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Filter Track:</span>
        <button
          onClick={() => setSelectedCourseFilter('')}
          className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
            !selectedCourseFilter
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
          }`}
        >
          All Tracks ({slots.length})
        </button>
        {courses.map((c) => {
          const isSelected = selectedCourseFilter === c._id;
          return (
            <button
              key={c._id}
              onClick={() => setSelectedCourseFilter(c._id)}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'text-white shadow-sm ring-2 ring-blue-500/30'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
              }`}
              style={{ backgroundColor: isSelected ? c.color : undefined }}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }}></span>
              <span>{c.name}</span>
            </button>
          );
        })}
      </div>

      {/* Main View Render */}
      {view === 'weekly' && (
        <TimetableWeekly slots={visibleSlots} onSelectSlot={handleSelectSlot} />
      )}

      {view === 'monthly' && (
        <TimetableMonthly slots={visibleSlots} onSelectSlot={handleSelectSlot} />
      )}

      {view === 'yearly' && (
        <TimetableYearly
          slots={visibleSlots}
          onSelectMonth={(monthIdx) => {
            setView('monthly');
          }}
        />
      )}

      {/* Slot Details and Reaction Management Modal */}
      <SlotModal
        isOpen={slotDetailOpen}
        onClose={() => setSlotDetailOpen(false)}
        slot={activeSlot}
        onSlotUpdated={handleSlotUpdated}
      />

      {/* Add / Edit Class Slot Modal with Conflict Detection */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingSlot ? 'Edit Timetable Slot' : 'Create Class Slot (Conflict-Checked)'}
        maxWidth="max-w-xl"
      >
        <form onSubmit={(e) => handleSaveSlot(e, false)} className="space-y-4 text-xs sm:text-sm">
          {/* Conflict Alert Banner */}
          {conflictWarning && (
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-sm">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Scheduling Conflict Detected!</span>
              </div>
              <p>{conflictWarning}</p>
              <div className="pt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSaveSlot(null, true)}
                  disabled={savingSlot}
                  className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg text-xs shadow"
                >
                  Override & Save Anyway
                </button>
                <button
                  type="button"
                  onClick={() => setConflictWarning(null)}
                  className="px-3 py-1 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
                >
                  Change Time/Room
                </button>
              </div>
            </div>
          )}

          {/* Batch Selector */}
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Select Batch</label>
            <select
              value={formBatch}
              onChange={(e) => handleBatchChange(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
            >
              {batches.map((b) => (
                <option key={b._id} value={b._id}>
                  {b.name} ({b.course?.name || 'Course'})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Course</label>
              <select
                value={formCourse}
                onChange={(e) => setFormCourse(e.target.value)}
                required
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              >
                {courses.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name} ({c.code})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Assigned Teacher</label>
              <select
                value={formTeacher}
                onChange={(e) => setFormTeacher(e.target.value)}
                required
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              >
                {teachers.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Slot Type */}
          <div className="grid grid-cols-2 gap-3 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-center">
            <button
              type="button"
              onClick={() => setFormSlotType('recurring')}
              className={`py-2 rounded-lg transition-all ${
                formSlotType === 'recurring' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow' : 'text-slate-500'
              }`}
            >
              Weekly Recurring
            </button>
            <button
              type="button"
              onClick={() => setFormSlotType('one-time')}
              className={`py-2 rounded-lg transition-all ${
                formSlotType === 'one-time' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow' : 'text-slate-500'
              }`}
            >
              One-Time Class
            </button>
          </div>

          {formSlotType === 'recurring' ? (
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Day of Week</label>
              <select
                value={formDayOfWeek}
                onChange={(e) => setFormDayOfWeek(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              >
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Specific Date</label>
              <input
                type="date"
                required
                value={formDate}
                onChange={(e) => setFormDate(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
          )}

          {/* Time Start and End */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Start Time</label>
              <input
                type="time"
                required
                value={formStartTime}
                onChange={(e) => setFormStartTime(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">End Time</label>
              <input
                type="time"
                required
                value={formEndTime}
                onChange={(e) => setFormEndTime(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              />
            </div>
          </div>

          {/* Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Location Format</label>
              <select
                value={formLocationType}
                onChange={(e) => setFormLocationType(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
              >
                <option value="room">In-Person Classroom / Lab</option>
                <option value="online">Online Video Session</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {formLocationType === 'room' ? 'Room / Lab Name' : 'Meeting Link (URL)'}
              </label>
              {formLocationType === 'room' ? (
                <input
                  type="text"
                  placeholder="e.g. Lab 1, Room 204"
                  value={formRoom}
                  onChange={(e) => setFormRoom(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
                />
              ) : (
                <input
                  type="url"
                  placeholder="https://meet.google.com/xyz"
                  value={formOnlineLink}
                  onChange={(e) => setFormOnlineLink(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
                />
              )}
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Agenda / Lecture Notes</label>
            <input
              type="text"
              placeholder="e.g. STL Vectors and Iterator deep dive"
              value={formNotes}
              onChange={(e) => setFormNotes(e.target.value)}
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
              disabled={savingSlot}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow flex items-center gap-1.5"
            >
              <CheckCircle className="w-4 h-4" />
              <span>{savingSlot ? 'Checking Conflicts...' : 'Save Class Slot'}</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

