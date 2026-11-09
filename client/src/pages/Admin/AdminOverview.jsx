import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import {
  GraduationCap,
  Users,
  BookOpen,
  Calendar,
  AlertCircle,
  Clock,
  Video,
  MapPin,
  CheckCircle,
  XCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Badge } from '../../components/Common/Badge';

export const AdminOverview = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchOverview = async () => {
    try {
      const res = await api.get('/stats/admin-overview');
      if (res.data.success) {
        setData(res.data);
      }
    } catch (err) {
      console.error('Error fetching admin stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  const handleResolveRequest = async (slotId, action) => {
    try {
      setActionLoading(true);
      const res = await api.post(`/timetable/${slotId}/resolve-reaction`, {
        adminResponse: action,
        adminComment: `Processed via dashboard overview (${action})`,
      });
      if (res.data.success) {
        fetchOverview();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error processing request.');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const { stats, todayClasses, pendingChangeRequests, recentAnnouncements } = data || {};

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Welcome Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Administrative Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time enrollment metrics, today's schedule, and pending faculty requests.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/timetable"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow transition-colors flex items-center gap-1.5"
          >
            <Calendar className="w-4 h-4" />
            <span>Manage Timetable</span>
          </Link>
          <Link
            to="/admin/settings"
            className="px-4 py-2 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-xs font-bold transition-colors text-slate-700 dark:text-slate-200"
          >
            Theme Settings
          </Link>
        </div>
      </div>

      {/* 4 Core Stat Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Students</span>
            <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
              <GraduationCap className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">{stats?.totalStudents || 0}</div>
          <Link to="/admin/students" className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1">
            <span>Manage Students</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Faculty Teachers</span>
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">{stats?.totalTeachers || 0}</div>
          <Link to="/admin/teachers" className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
            <span>Manage Teachers</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Courses</span>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">{stats?.totalCourses || 0}</div>
          <Link to="/admin/courses" className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <span>View All Courses</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Today's Classes</span>
            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">{stats?.todayClassesCount || 0}</div>
          <Link to="/admin/timetable" className="text-xs font-bold text-purple-600 dark:text-purple-400 flex items-center gap-1">
            <span>Open Schedule</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Pending Teacher Change Requests Notification Box */}
      {pendingChangeRequests && pendingChangeRequests.length > 0 && (
        <div className="rounded-2xl p-5 border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/20 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-600 animate-bounce" />
              <h3 className="font-extrabold text-sm sm:text-base text-amber-900 dark:text-amber-200">
                Action Required: {pendingChangeRequests.length} Pending Teacher Change Request{pendingChangeRequests.length > 1 ? 's' : ''}
              </h3>
            </div>
            <Badge variant="warning">Needs Approval</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {pendingChangeRequests.map((slot) => (
              <div
                key={slot._id}
                className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800 shadow-sm space-y-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">{slot.course?.name} ({slot.batch?.name})</span>
                  <span className="text-slate-400">{slot.dayOfWeek} • {slot.startTime}-{slot.endTime}</span>
                </div>

                <div className="text-slate-600 dark:text-slate-300">
                  <strong>Teacher:</strong> {slot.teacher?.name}
                </div>

                <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300">
                  <div><strong>Preferred Day/Time:</strong> {slot.teacherReaction?.requestedChange?.preferredDay} ({slot.teacherReaction?.requestedChange?.preferredTime || 'Flexible'})</div>
                  <div><strong>Reason:</strong> {slot.teacherReaction?.requestedChange?.reason || 'None provided'}</div>
                </div>

                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => handleResolveRequest(slot._id, 'approved')}
                    disabled={actionLoading}
                    className="flex-1 py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center justify-center gap-1.5 shadow"
                  >
                    <CheckCircle className="w-3.5 h-3.5" /> Approve & Reschedule
                  </button>
                  <button
                    onClick={() => handleResolveRequest(slot._id, 'rejected')}
                    disabled={actionLoading}
                    className="flex-1 py-1.5 px-3 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold flex items-center justify-center gap-1.5 shadow"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Reject Request
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Today's Scheduled Classes List */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Classes Scheduled For Today
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-semibold">
            {todayClasses?.length || 0} Session{todayClasses?.length === 1 ? '' : 's'}
          </span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {!todayClasses || todayClasses.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs italic">
              No classes scheduled for today. Enjoy the break or schedule a revision class!
            </div>
          ) : (
            todayClasses.map((cls) => (
              <div key={cls._id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                <div className="flex items-start gap-3">
                  <div
                    className="w-3 h-10 rounded-full shrink-0"
                    style={{ backgroundColor: cls.course?.color || '#2563EB' }}
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">{cls.course?.name}</h4>
                      <Badge variant="primary">{cls.batch?.name}</Badge>
                      {cls.slotType === 'one-time' && <Badge variant="warning">Special</Badge>}
                    </div>
                    <div className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-3">
                      <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                        <Clock className="w-3.5 h-3.5 text-slate-400" /> {cls.startTime} – {cls.endTime}
                      </span>
                      <span>•</span>
                      <span>Faculty: <strong>{cls.teacher?.name}</strong></span>
                      <span>•</span>
                      <span>
                        {cls.locationType === 'online' ? (
                          <span className="text-emerald-600 font-semibold flex items-center gap-1">
                            <Video className="w-3.5 h-3.5" /> Online Link
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-rose-500" /> {cls.batch?.room || cls.room}
                          </span>
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to="/admin/timetable"
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    View in Timetable
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

