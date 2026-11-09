import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Bell, Sparkles, AlertCircle } from 'lucide-react';
import { Badge } from '../../components/Common/Badge';

export const StudentAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const res = await api.get('/announcements');
        if (res.data.success) {
          setAnnouncements(res.data.announcements);
        }
      } catch (err) {
        console.error('Error loading notices:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchNotices();
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Bell className="w-7 h-7 text-blue-600" />
          <span>Student Announcements & Notice Board</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Exam assessment alerts, timetable shift advisories, and holiday notices.
        </p>
      </div>

      <div className="space-y-4">
        {announcements.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs italic">
            No active student announcements found at this moment.
          </div>
        ) : (
          announcements.map((item) => (
            <div
              key={item._id}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant={
                    item.priority === 'urgent'
                      ? 'danger'
                      : item.priority === 'important'
                      ? 'warning'
                      : 'primary'
                  }
                >
                  {item.priority}
                </Badge>
                <Badge variant="purple">{item.category}</Badge>
                <span className="text-[11px] text-slate-400">
                  {new Date(item.createdAt).toLocaleDateString()} • Posted by {item.author?.name || 'Academic Dean'}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.content}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

