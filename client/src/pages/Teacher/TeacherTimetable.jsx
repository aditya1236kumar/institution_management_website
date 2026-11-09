import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import {
  Calendar as CalendarIcon,
  Grid,
  CalendarDays,
  LayoutGrid,
  CheckCircle,
  AlertCircle,
  Clock,
  Video,
  MapPin,
} from 'lucide-react';
import { Badge } from '../../components/Common/Badge';
import { TimetableWeekly } from '../../components/Timetable/TimetableWeekly';
import { TimetableMonthly } from '../../components/Timetable/TimetableMonthly';
import { TimetableYearly } from '../../components/Timetable/TimetableYearly';
import { SlotModal } from '../../components/Timetable/SlotModal';

export const TeacherTimetable = () => {
  const [view, setView] = useState('weekly');
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSlot, setActiveSlot] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchSlots = async () => {
    try {
      const res = await api.get('/timetable');
      if (res.data.success) {
        setSlots(res.data.slots);
      }
    } catch (err) {
      console.error('Error fetching teacher timetable:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  const handleSelectSlot = (slot) => {
    setActiveSlot(slot);
    setModalOpen(true);
  };

  const handleSlotUpdated = (updated) => {
    setSlots((prev) => prev.map((s) => (s._id === updated._id ? updated : s)));
    fetchSlots();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <CalendarIcon className="w-7 h-7 text-amber-500" />
            <span>My Teaching Schedule</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Weekly, monthly, and yearly view. Click any class slot to Accept, Request Change, or answer student doubts.
          </p>
        </div>

        {/* View Switcher */}
        <div className="p-1 rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center text-xs font-bold text-slate-700 dark:text-slate-300 self-start sm:self-auto">
          <button
            onClick={() => setView('weekly')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              view === 'weekly' ? 'bg-white dark:bg-slate-900 text-amber-600 shadow-sm' : ''
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>Weekly</span>
          </button>
          <button
            onClick={() => setView('monthly')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              view === 'monthly' ? 'bg-white dark:bg-slate-900 text-amber-600 shadow-sm' : ''
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" />
            <span>Monthly</span>
          </button>
          <button
            onClick={() => setView('yearly')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              view === 'yearly' ? 'bg-white dark:bg-slate-900 text-amber-600 shadow-sm' : ''
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Yearly</span>
          </button>
        </div>
      </div>

      {/* Quick Reaction Guide Pill */}
      <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/60 flex items-center justify-between text-xs text-amber-900 dark:text-amber-200">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Pro Tip:</strong> Click on any slot to respond with <em>Accept</em>, <em>Request Change (with your preferred day/time)</em>, or answer student questions.
          </span>
        </div>
      </div>

      {/* Main View */}
      {view === 'weekly' && (
        <TimetableWeekly slots={slots} onSelectSlot={handleSelectSlot} />
      )}

      {view === 'monthly' && (
        <TimetableMonthly slots={slots} onSelectSlot={handleSelectSlot} />
      )}

      {view === 'yearly' && (
        <TimetableYearly slots={slots} onSelectMonth={() => setView('monthly')} />
      )}

      <SlotModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        slot={activeSlot}
        onSlotUpdated={handleSlotUpdated}
      />
    </div>
  );
};

