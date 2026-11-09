import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Users, Mail, Phone, BookOpen, GraduationCap, Search } from 'lucide-react';
import { Badge } from '../../components/Common/Badge';

export const TeacherStudents = () => {
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await api.get('/users/teacher/my-students');
        if (res.data.success) {
          setBatches(res.data.batches);
        }
      } catch (err) {
        console.error('Error fetching teacher students:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Users className="w-7 h-7 text-amber-500" />
          <span>My Course Batches & Enrolled Students</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Review students enrolled across your assigned C++, Java, Python, or MySQL cohorts.
        </p>
      </div>

      <div className="space-y-6">
        {batches.map((batch) => (
          <div
            key={batch._id}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden"
          >
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="w-3.5 h-3.5 rounded-full"
                  style={{ backgroundColor: batch.course?.color || '#2563EB' }}
                />
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">{batch.name}</h3>
                  <div className="text-xs text-slate-400">
                    Track: <strong className="text-slate-700 dark:text-slate-300">{batch.course?.name}</strong> • Room: {batch.room}
                  </div>
                </div>
              </div>
              <Badge variant="primary">{batch.students?.length || 0} Students Enrolled</Badge>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {!batch.students || batch.students.length === 0 ? (
                <div className="p-6 text-center text-slate-400 text-xs italic">
                  No students currently enrolled in this batch.
                </div>
              ) : (
                batch.students.map((stu) => (
                  <div
                    key={stu._id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 font-bold flex items-center justify-center">
                        {stu.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white text-sm">{stu.name}</div>
                        <div className="text-slate-500 font-mono text-[11px]">{stu.email}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300">
                      <div>
                        <span className="text-slate-400 block text-[10px]">Roll Number</span>
                        <span className="font-mono font-bold">{stu.rollNumber || 'STU-NEW'}</span>
                      </div>
                      {stu.phone && (
                        <div>
                          <span className="text-slate-400 block text-[10px]">Phone</span>
                          <span>{stu.phone}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

