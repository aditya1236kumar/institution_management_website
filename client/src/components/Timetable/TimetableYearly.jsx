import React, { useState } from 'react';
import { Calendar, Award, Star, Flag, Clock } from 'lucide-react';
import { Badge } from '../Common/Badge';

const MONTHS = [
  { name: 'January', num: 0, events: ['Spring Session Commences', 'Republic Day (Holiday)'], badge: 'Term Start' },
  { name: 'February', num: 1, events: ['C++ OOPs Practical Evaluation', 'Mahashivratri (Holiday)'], badge: 'Assessments' },
  { name: 'March', num: 2, events: ['Java Multithreading Hackathon', 'Holi Festival (Break)'], badge: 'Coding Marathon' },
  { name: 'April', num: 3, events: ['Mid-Year DSA Mock Interviews', 'Batch Alpha Completion'], badge: 'Milestone' },
  { name: 'May', num: 4, events: ['Summer Fast-Track Batches Launch', 'Python Automation Camp'], badge: 'Admissions' },
  { name: 'June', num: 5, events: ['Database Schema Design Week', 'MySQL Indexing Drills'], badge: 'Workshops' },
  { name: 'July', num: 6, events: ['Mid-Term Capstone Presentations'], badge: 'Projects' },
  { name: 'August', num: 7, events: ['Independence Day (Celebration)', 'Algorithms Challenge'], badge: 'Event' },
  { name: 'September', num: 8, events: ['Backend Engineering Bootcamp', 'Teacher\'s Day Special'], badge: 'Bootcamp' },
  { name: 'October', num: 9, events: ['Dussehra & Gandhi Jayanti Breaks', 'Java Enterprise Intro'], badge: 'Holiday Season' },
  { name: 'November', num: 10, events: ['Diwali Week Vacation', 'Fall Final Assessments'], badge: 'Finals' },
  { name: 'December', num: 11, events: ['Annual Tech Project Exhibition', 'Winter Placements Drive'], badge: 'Exhibition' },
];

export const TimetableYearly = ({ slots, onSelectMonth }) => {
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  return (
    <div className="space-y-6">
      {/* Yearly Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-blue-300 text-xs font-bold uppercase tracking-wider mb-1">
            <Calendar className="w-4 h-4" /> Academic Year Overview
          </div>
          <h2 className="text-2xl font-black">{selectedYear} Master Academic Schedule</h2>
          <p className="text-sm text-slate-300 mt-1">
            12-Month roadmap with weekly class slots, planned mid-terms, project exhibitions, and scheduled holidays.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedYear((y) => y - 1)}
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors"
          >
            {selectedYear - 1}
          </button>
          <span className="px-4 py-1.5 rounded-lg bg-blue-600 text-white text-sm font-extrabold shadow">
            {selectedYear}
          </span>
          <button
            onClick={() => setSelectedYear((y) => y + 1)}
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors"
          >
            {selectedYear + 1}
          </button>
        </div>
      </div>

      {/* 12 Months Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {MONTHS.map((m) => {
          const isCurrentMonth = new Date().getMonth() === m.num && new Date().getFullYear() === selectedYear;

          return (
            <div
              key={m.num}
              className={`rounded-2xl p-4 border transition-all hover:shadow-md flex flex-col justify-between ${
                isCurrentMonth
                  ? 'bg-blue-50/50 dark:bg-blue-950/20 border-blue-500/80 ring-2 ring-blue-500/30'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>{m.name}</span>
                    {isCurrentMonth && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-600 text-white">
                        Current
                      </span>
                    )}
                  </h3>
                  <Badge variant="purple">{m.badge}</Badge>
                </div>

                {/* Course recurring slot breakdown */}
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-3 space-y-1">
                  <div className="flex items-center justify-between font-medium">
                    <span>Active Weekly Classes:</span>
                    <strong className="text-slate-800 dark:text-slate-200">{slots.length} Slots/Wk</strong>
                  </div>
                  <div className="flex items-center justify-between font-medium">
                    <span>Estimated Sessions:</span>
                    <strong className="text-slate-800 dark:text-slate-200">{slots.length * 4} Lectures</strong>
                  </div>
                </div>

                {/* Major Highlights / Exams / Holidays */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Key Highlights</div>
                  {m.events.map((ev, i) => (
                    <div
                      key={i}
                      className="text-xs flex items-center gap-1.5 text-slate-700 dark:text-slate-300 font-medium"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></span>
                      <span className="truncate">{ev}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60">
                <button
                  onClick={() => onSelectMonth && onSelectMonth(m.num)}
                  className="w-full py-1.5 px-3 rounded-lg text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 text-center transition-colors border border-blue-200 dark:border-blue-900"
                >
                  View Monthly Timetable →
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

