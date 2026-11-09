import React from 'react';
import { Clock, MapPin, Video, CheckCircle, AlertCircle, ThumbsUp, MessageSquare } from 'lucide-react';
import { Badge } from '../Common/Badge';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const TimetableWeekly = ({ slots, onSelectSlot }) => {
  // Group slots by day
  const slotsByDay = DAYS.reduce((acc, day) => {
    acc[day] = slots.filter((s) => {
      if (s.slotType === 'recurring') {
        return s.dayOfWeek === day;
      }
      if (s.slotType === 'one-time' && s.specificDate) {
        const d = new Date(s.specificDate);
        const dayName = DAYS[d.getDay() === 0 ? 6 : d.getDay() - 1]; // Convert 0 (Sun) to index 6
        return dayName === day;
      }
      return false;
    }).sort((a, b) => a.startTime.localeCompare(b.startTime));
    return acc;
  }, {});

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-4">
      {DAYS.map((day) => {
        const daySlots = slotsByDay[day] || [];
        const isWeekend = day === 'Saturday' || day === 'Sunday';

        return (
          <div
            key={day}
            className={`rounded-2xl border transition-all flex flex-col ${
              isWeekend
                ? 'bg-slate-50/60 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800/60'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm'
            }`}
          >
            {/* Day Header */}
            <div className="p-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">{day}</h3>
                <span className="text-[11px] text-slate-400 font-medium">
                  {daySlots.length} {daySlots.length === 1 ? 'class' : 'classes'}
                </span>
              </div>
              {daySlots.length > 0 && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              )}
            </div>

            {/* Slots List */}
            <div className="p-2.5 space-y-2.5 flex-1 min-h-[140px]">
              {daySlots.length === 0 ? (
                <div className="h-full flex items-center justify-center py-8 text-center">
                  <span className="text-xs text-slate-400 italic">No scheduled slots</span>
                </div>
              ) : (
                daySlots.map((slot) => {
                  const courseColor = slot.course?.color || '#2563EB';

                  return (
                    <div
                      key={slot._id}
                      onClick={() => onSelectSlot(slot)}
                      className="group cursor-pointer rounded-xl p-3 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-md transition-all relative overflow-hidden bg-white dark:bg-slate-800/80"
                    >
                      {/* Left Course Color Indicator */}
                      <div
                        className="absolute left-0 top-0 bottom-0 w-1.5 transition-all group-hover:w-2"
                        style={{ backgroundColor: courseColor }}
                      />

                      <div className="pl-1 space-y-1.5">
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className="text-xs font-black uppercase tracking-wider px-1.5 py-0.5 rounded text-white"
                            style={{ backgroundColor: courseColor }}
                          >
                            {slot.course?.name || 'Class'}
                          </span>
                          {slot.slotType === 'one-time' && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 rounded">
                              One-Time
                            </span>
                          )}
                        </div>

                        <div className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                          {slot.batch?.name}
                        </div>

                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>{slot.startTime} – {slot.endTime}</span>
                        </div>

                        <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-700/60 text-[10px] text-slate-500">
                          <div className="flex items-center gap-1 truncate">
                            {slot.locationType === 'online' ? (
                              <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                                <Video className="w-3 h-3" /> Online
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 text-slate-500 truncate">
                                <MapPin className="w-3 h-3 text-rose-500" /> {slot.room || 'Lab'}
                              </span>
                            )}
                          </div>

                          {/* Reaction indicator badge */}
                          {slot.teacherReaction?.status === 'accepted' && (
                            <span className="text-emerald-600" title="Teacher accepted">
                              <CheckCircle className="w-3.5 h-3.5" />
                            </span>
                          )}
                          {slot.teacherReaction?.status === 'change_requested' && (
                            <span className="text-amber-500 font-bold" title="Change requested">
                              <AlertCircle className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

