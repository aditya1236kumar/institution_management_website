import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { CheckSquare, CheckCircle, Clock, AlertTriangle, Calendar, BookOpen } from 'lucide-react';
import { Badge } from '../../components/Common/Badge';

export const StudentAttendance = () => {
  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await api.get('/attendance/student/my-attendance');
        if (res.data.success) {
          setStats(res.data.stats);
          setHistory(res.data.history);
        }
      } catch (err) {
        console.error('Error fetching student attendance:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const { totalClasses = 0, presentCount = 0, lateCount = 0, absentCount = 0, percentage = 100 } = stats || {};

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <CheckSquare className="w-7 h-7 text-blue-600" />
          <span>My Attendance Record & Presence Statistics</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Monitor your lecture attendance percentage to ensure you satisfy the 75% examination eligibility requirement.
        </p>
      </div>

      {/* 4 Attendance Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Attendance %</div>
          <div className="text-3xl font-black text-blue-600 dark:text-blue-400">{percentage}%</div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full ${percentage >= 75 ? 'bg-emerald-500' : 'bg-amber-500'}`}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Classes</div>
          <div className="text-3xl font-black text-slate-800 dark:text-slate-100">{totalClasses}</div>
          <span className="text-[11px] text-slate-400">Scheduled Sessions</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Present</div>
          <div className="text-3xl font-black text-emerald-600">{presentCount}</div>
          <span className="text-[11px] text-slate-400">Attended on time</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="text-xs font-bold text-rose-600 uppercase tracking-wider">Absent / Late</div>
          <div className="text-3xl font-black text-rose-600">{absentCount + lateCount}</div>
          <span className="text-[11px] text-slate-400">
            {absentCount} Absent • {lateCount} Late
          </span>
        </div>
      </div>

      {/* Detailed Session Logs */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden space-y-4 p-6">
        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-500" />
          <span>Classroom Attendance Session History</span>
        </h3>

        {history.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs italic">
            No attendance recorded for your enrolled cohorts yet.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {history.map((item) => (
              <div
                key={item._id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-bold text-white"
                      style={{ backgroundColor: item.course?.color || '#2563EB' }}
                    >
                      {item.course?.name || 'Class'}
                    </span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                      {new Date(item.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="text-slate-500 text-[11px]">
                    Topic: <strong>{item.topicCovered || 'Regular Syllabus Session'}</strong> • Batch: {item.batch?.name}
                  </div>
                  {item.remark && (
                    <div className="text-slate-400 text-[11px] italic">
                      Instructor Note: "{item.remark}"
                    </div>
                  )}
                </div>

                <div>
                  <Badge
                    variant={
                      item.status === 'present'
                        ? 'success'
                        : item.status === 'late'
                          ? 'warning'
                          : 'danger'
                    }
                  >
                    {item.status.toUpperCase()}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

