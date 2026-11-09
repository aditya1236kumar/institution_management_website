import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock } from 'lucide-react';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const FULL_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const TimetableMonthly = ({ slots, onSelectSlot }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // First day of current month
  const firstDayIndex = new Date(year, month, 1).getDay();
  // Total days in current month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // Total days in previous month
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  // Build calendar matrix
  const calendarCells = [];

  // Previous month trailing days
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    calendarCells.push({
      dayNumber: daysInPrevMonth - i,
      isCurrentMonth: false,
      date: new Date(year, month - 1, daysInPrevMonth - i),
    });
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    calendarCells.push({
      dayNumber: d,
      isCurrentMonth: true,
      date: new Date(year, month, d),
    });
  }

  // Next month leading days to complete full weeks
  const remainingCells = 42 - calendarCells.length;
  for (let d = 1; d <= remainingCells && calendarCells.length < 35; d++) {
    calendarCells.push({
      dayNumber: d,
      isCurrentMonth: false,
      date: new Date(year, month + 1, d),
    });
  }

  // Match slots for a given date
  const getSlotsForDate = (date) => {
    const dayName = FULL_DAYS[date.getDay()];
    const dateStr = date.toISOString().slice(0, 10);

    return slots.filter((slot) => {
      if (slot.slotType === 'recurring') {
        return slot.dayOfWeek === dayName;
      }
      if (slot.slotType === 'one-time' && slot.specificDate) {
        return new Date(slot.specificDate).toISOString().slice(0, 10) === dateStr;
      }
      return false;
    });
  };

  const isToday = (date) => {
    const now = new Date();
    return (
      date.getDate() === now.getDate() &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  };

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      {/* Calendar Header */}
      <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">{monthName}</h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleToday}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            Current Month
          </button>
          <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
            <button
              onClick={handlePrevMonth}
              className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Weekday Labels */}
      <div className="grid grid-cols-7 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-center py-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
        {WEEKDAYS.map((w, idx) => (
          <div key={w} className={idx === 0 || idx === 6 ? 'text-blue-500' : ''}>
            {w}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 divide-x divide-y divide-slate-100 dark:divide-slate-800">
        {calendarCells.map((cell, idx) => {
          const daySlots = getSlotsForDate(cell.date);
          const cellIsToday = isToday(cell.date);

          return (
            <div
              key={idx}
              className={`min-h-[110px] p-1.5 sm:p-2 flex flex-col transition-colors ${
                !cell.isCurrentMonth
                  ? 'bg-slate-50/40 dark:bg-slate-950/40 text-slate-400'
                  : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100'
              } ${cellIsToday ? 'ring-2 ring-inset ring-blue-500/80 bg-blue-50/20' : ''}`}
            >
              <div className="flex items-center justify-between mb-1">
                <span
                  className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ${
                    cellIsToday
                      ? 'bg-blue-600 text-white font-extrabold shadow'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {cell.dayNumber}
                </span>
                {daySlots.length > 0 && (
                  <span className="text-[10px] font-semibold text-slate-400 hidden sm:inline">
                    {daySlots.length} class{daySlots.length > 1 ? 'es' : ''}
                  </span>
                )}
              </div>

              {/* Slot mini badges inside day cell */}
              <div className="space-y-1 overflow-hidden flex-1">
                {daySlots.slice(0, 3).map((slot) => {
                  const courseColor = slot.course?.color || '#2563EB';

                  return (
                    <div
                      key={slot._id}
                      onClick={() => onSelectSlot(slot)}
                      className="group cursor-pointer rounded px-1.5 py-0.5 text-[10px] font-semibold text-white truncate shadow-sm transition-transform hover:scale-[1.02] flex items-center gap-1"
                      style={{ backgroundColor: courseColor }}
                      title={`${slot.course?.name} (${slot.startTime}-${slot.endTime})`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white/70"></span>
                      <span className="font-bold">{slot.startTime}</span>
                      <span className="truncate">{slot.course?.name}</span>
                    </div>
                  );
                })}

                {daySlots.length > 3 && (
                  <div className="text-[10px] font-bold text-blue-600 dark:text-blue-400 pl-1 cursor-pointer">
                    +{daySlots.length - 3} more classes
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

