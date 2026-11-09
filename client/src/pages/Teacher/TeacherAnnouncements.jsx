import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Bell, Sparkles } from 'lucide-react';
import { Badge } from '../../components/Common/Badge';

export const TeacherAnnouncements = () => {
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
        console.error('Error fetching teacher announcements:', err);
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
          <Bell className="w-7 h-7 text-amber-500" />
          <span>Faculty Notice Board</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Stay updated with administrative circulars, holiday notifications, and exam schedules.
        </p>
      </div>

      <div className="space-y-4">
        {announcements.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs italic">
            No notices published for faculty at this time.
          </div>
        ) : (
          announcements.map((item) => (
            <div
              key={item._id}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2"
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
                  {new Date(item.createdAt).toLocaleDateString()} • Posted by {item.author?.name || 'Administration'}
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

