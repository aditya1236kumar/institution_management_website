import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import {
  Calendar as CalendarIcon,
  Grid,
  CalendarDays,
  LayoutGrid,
  Check,
  ThumbsUp,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { Badge } from '../../components/Common/Badge';
import { TimetableWeekly } from '../../components/Timetable/TimetableWeekly';
import { TimetableMonthly } from '../../components/Timetable/TimetableMonthly';
import { TimetableYearly } from '../../components/Timetable/TimetableYearly';
import { SlotModal } from '../../components/Timetable/SlotModal';

export const StudentTimetable = () => {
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
      console.error('Error fetching student timetable:', err);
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
            <CalendarIcon className="w-7 h-7 text-blue-600" />
            <span>My Class Schedule & Doubts Portal</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Personal timetable of your enrolled cohorts. Click any class to Acknowledge, Like, or post questions to your instructors!
          </p>
        </div>

        {/* View Switcher */}
        <div className="p-1 rounded-xl bg-slate-200 dark:bg-slate-800 flex items-center text-xs font-bold text-slate-700 dark:text-slate-300 self-start sm:self-auto">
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
      </div>

      {/* Helpful banner */}
      <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/60 flex items-center justify-between text-xs text-blue-900 dark:text-blue-200">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
          <span>
            <strong>Interactive Lectures:</strong> Click any class slot to view room directions, join Google Meet online links, or ask a doubt to your faculty instructor!
          </span>
        </div>
      </div>

      {/* Timetable view */}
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

