import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';

// Public Pages
import { Home } from './pages/Public/Home';
import { Courses } from './pages/Public/Courses';
import { Login } from './pages/Public/Login';

// Admin Pages
import { AdminLayout } from './pages/Admin/AdminLayout';
import { AdminOverview } from './pages/Admin/AdminOverview';
import { AdminCourses } from './pages/Admin/AdminCourses';
import { AdminStudents } from './pages/Admin/AdminStudents';
import { AdminTeachers } from './pages/Admin/AdminTeachers';
import { AdminTimetable } from './pages/Admin/AdminTimetable';
import { AdminAnnouncements } from './pages/Admin/AdminAnnouncements';
import { AdminThemeSettings } from './pages/Admin/AdminThemeSettings';

// Teacher Pages
import { TeacherLayout } from './pages/Teacher/TeacherLayout';
import { TeacherTimetable } from './pages/Teacher/TeacherTimetable';
import { TeacherStudents } from './pages/Teacher/TeacherStudents';
import { TeacherAttendance } from './pages/Teacher/TeacherAttendance';
import { TeacherMaterials } from './pages/Teacher/TeacherMaterials';
import { TeacherAnnouncements } from './pages/Teacher/TeacherAnnouncements';

// Student Pages
import { StudentLayout } from './pages/Student/StudentLayout';
import { StudentCourses } from './pages/Student/StudentCourses';
import { StudentTimetable } from './pages/Student/StudentTimetable';
import { StudentAttendance } from './pages/Student/StudentAttendance';
import { StudentMaterials } from './pages/Student/StudentMaterials';
import { StudentAnnouncements } from './pages/Student/StudentAnnouncements';

export const App = () => {
  return (
    <Routes>
      {/* Public Pages with Shared Navbar & Footer */}
      <Route
        path="/"
        element={
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              <Home />
            </main>
            <Footer />
          </div>
        }
      />
      <Route
        path="/courses"
        element={
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              <Courses />
            </main>
            <Footer />
          </div>
        }
      />
      <Route
        path="/login"
        element={
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              <Login />
            </main>
            <Footer />
          </div>
        }
      />

      {/* Admin Dashboard Protected Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminOverview />} />
        <Route path="courses" element={<AdminCourses />} />
        <Route path="students" element={<AdminStudents />} />
        <Route path="teachers" element={<AdminTeachers />} />
        <Route path="timetable" element={<AdminTimetable />} />
        <Route path="announcements" element={<AdminAnnouncements />} />
        <Route path="settings" element={<AdminThemeSettings />} />
      </Route>

      {/* Teacher Dashboard Protected Routes */}
      <Route
        path="/teacher"
        element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <TeacherLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<TeacherTimetable />} />
        <Route path="students" element={<TeacherStudents />} />
        <Route path="attendance" element={<TeacherAttendance />} />
        <Route path="materials" element={<TeacherMaterials />} />
        <Route path="announcements" element={<TeacherAnnouncements />} />
      </Route>

      {/* Student Dashboard Protected Routes */}
      <Route
        path="/student"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <StudentLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<StudentCourses />} />
        <Route path="timetable" element={<StudentTimetable />} />
        <Route path="attendance" element={<StudentAttendance />} />
        <Route path="materials" element={<StudentMaterials />} />
        <Route path="announcements" element={<StudentAnnouncements />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

