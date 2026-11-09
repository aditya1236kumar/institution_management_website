import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { BookOpen, Calendar, Clock, User, CheckCircle, ArrowRight, Layers } from 'lucide-react';
import { Badge } from '../../components/Common/Badge';

export const StudentCourses = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const res = await api.get('/auth/me');
        if (res.data.success) {
          setProfile(res.data.user);
        }
      } catch (err) {
        console.error('Error loading student profile:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMe();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const enrolledCourses = profile?.assignedCourses || [];
  const assignedBatches = profile?.assignedBatches || [];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-7 h-7 text-blue-600" />
            <span>My Enrolled Courses & Cohorts</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track your curriculum progress, classroom batches, and faculty mentors.
          </p>
        </div>

        <Link
          to="/student/timetable"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow flex items-center gap-1.5 self-start"
        >
          <Calendar className="w-4 h-4" />
          <span>View My Timetable</span>
        </Link>
      </div>

      {enrolledCourses.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <BookOpen className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="font-bold text-lg text-slate-800 dark:text-slate-200">No Courses Assigned Yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Please contact the administration office or Prof. Kumar to enroll in C++, Java, Python, or MySQL batches.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {enrolledCourses.map((course) => {
            const courseBatch = assignedBatches.find(
              (b) => b.course === course._id || b.course?._id === course._id
            );

            return (
              <div
                key={course._id}
                className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs font-mono font-bold text-slate-400 uppercase">
                        {course.code}
                      </span>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                        {course.name}
                      </h2>
                    </div>
                    <Badge variant="primary" style={{ backgroundColor: course.color, color: '#fff' }}>
                      Active Enrollment
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 text-xs">
                    <div>
                      <span className="text-slate-400 block font-medium">Batch</span>
                      <strong className="text-slate-800 dark:text-slate-100">{courseBatch?.name || 'Assigned Alpha'}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-medium">Classroom</span>
                      <strong className="text-slate-800 dark:text-slate-100">{courseBatch?.room || 'Lab 1'}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-medium">Duration</span>
                      <strong className="text-slate-800 dark:text-slate-100">{course.duration}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-medium">Progress</span>
                      <strong className="text-emerald-600 font-bold">On Schedule</strong>
                    </div>
                  </div>

                  {/* Quick Syllabus outline */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Curriculum Tracks
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>Core Syntax & Practical Laboratory Drills</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>Object-Oriented Design & Problem Solving</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>Real-World Capstone Assessment</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <Link
                    to="/student/materials"
                    className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                  >
                    <span>View Notes & Assignments</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    to="/student/timetable"
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white shadow"
                    style={{ backgroundColor: course.color || '#2563EB' }}
                  >
                    View Timetable
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

