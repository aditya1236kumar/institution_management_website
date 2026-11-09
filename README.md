# Kumar Coaching Classes — Full-Stack Web Application

A full-stack tuition institute portal for **Kumar Coaching Classes**, featuring interactive multi-view timetables (Weekly, Monthly, Yearly), conflict detection, real-time theme customization, role-based dashboards (Admin, Teacher, Student), slot reactions & doubts, attendance tracking, and study materials management.

---

## 🛠️ Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Lucide Icons, React Router v6, Axios
- **Backend:** Node.js, Express.js REST API
- **Database:** MongoDB with Mongoose (with embedded zero-config Mongo fallback)
- **Authentication:** JSON Web Tokens (JWT) & bcrypt.js password hashing with role-based access control (`admin`, `teacher`, `student`)

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18+) & npm

### 1. Install Dependencies
Run the command below from the project root:
```bash
npm run install-all
```
*(Or install separately inside `/server` and `/client`: `cd server && npm install && cd ../client && npm install`)*

### 2. Configure Environment Variables
Inside `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/kumar_coaching
JWT_SECRET=kumar_coaching_secret_jwt_key_2025_prod_secure
NODE_ENV=development
```
> **Note on MongoDB:** The backend automatically connects to your local or Atlas MongoDB URI. If external MongoDB is not running, it automatically boots an embedded in-memory MongoDB engine, so the application runs with zero manual database setup!

### 3. Seed Initial Database
Seed default courses (C++, Java, Python, MySQL), 1 admin, 2 teachers, 5 students, batches, timetable slots, attendance, and announcements:
```bash
npm run seed
```

### 4. Run the Full Application
Start both the Express backend API (Port 5000) and the React Vite frontend (Port 3000) concurrently:
```bash
npm run dev
```

Visit the website at: **`http://localhost:3000`**  
Backend API Health: **`http://localhost:5000/api/health`**

---

## 🔑 Default Seeded Accounts & Credentials

The login page at `/login` includes **1-Click Instant Demo Login buttons** for each role:

| Role | Name | Email | Password | Assigned Track |
|---|---|---|---|---|
| **Admin** | Prof. Kumar | `admin@kumarclasses.com` | `admin123` | Institute Administration |
| **Teacher** | Rajesh Sharma | `teacher.sharma@kumarclasses.com` | `teacher123` | C++, Java |
| **Teacher** | Priya Verma | `teacher.verma@kumarclasses.com` | `teacher123` | Python, MySQL |
| **Student** | Aarav Patel | `aarav@example.com` | `student123` | C++, Java |
| **Student** | Diya Sharma | `diya@example.com` | `student123` | Python, MySQL |
| **Student** | Rohan Gupta | `rohan@example.com` | `student123` | Java, Python |
| **Student** | Ananya Iyer | `ananya@example.com` | `student123` | C++, MySQL |
| **Student** | Kabir Singh | `kabir@example.com` | `student123` | C++, Java, Python |

---

## 📚 Seeded Courses (Default 4 Tracks)

1. **C++ (CPP-101):** 3 Months (48 Hours), ₹8,000 — Modern C++17/20, OOPs, Memory, Pointers, and STL Containers.
2. **Java (JAVA-201):** 4 Months (64 Hours), ₹10,000 — JVM internals, OOPs, Collections framework, Multithreading, JDBC.
3. **Python (PY-301):** 3.5 Months (56 Hours), ₹9,500 — Scripts, OOPs, File I/O, Automation, Web Scraping, NumPy/Pandas.
4. **MySQL (SQL-401):** 2 Months (32 Hours), ₹6,000 — RDBMS, Complex JOINs, Subqueries, Normalization, Indexing, ACID Transactions.

---

## 🎨 Theme & Dynamic Branding System

Administrators can customize the institute's branding in real-time under **Admin Dashboard → Theme & Branding**:
- **Institute Name & Tagline:** Updates top header, page titles, and footers site-wide instantly.
- **Color Palette (Primary, Secondary, Accent):** Configured via dynamic CSS variables (`--brand-primary`, `--brand-secondary`, `--brand-accent`). Color changes reflect everywhere without requiring page rebuilds.
- **Top Announcement Banner:** Toggle banner text on/off with custom highlight notices.
- **Light / Dark Mode:** Global toggle stored in database and localStorage.
- **Persisted in MongoDB:** Stored in the `Settings` collection and fetched on initial app mount.

---

## 🗓️ Timetable Engine Features

- **3 Dynamic Views with Toggle:**
  1. **Weekly View:** 7-column day grid (Mon–Sun) organized by time slots with room badges, online Google Meet links, teacher acceptance status, and student doubt counts.
  2. **Monthly View:** Full interactive calendar month with previous/next month navigation, current-day highlighting, and course event chips.
  3. **Yearly View:** 12-month academic overview highlighting exam assessment weeks, coding marathons, project presentations, and public holidays.
- **Color-Coded by Course:** C++ (Blue), Java (Orange), Python (Emerald), MySQL (Purple).
- **Recurring vs. One-Time:** Supports weekly repeating schedules and special one-time weekend/revision classes.
- **Automated Conflict Detection:**
  - Prevents assigning the same teacher to overlapping classes on the same day/time.
  - Prevents booking the same physical classroom/lab for overlapping batches.
  - Emits clear conflict notifications with override protection.
- **Two-Way Reaction System:**
  - **Teachers:** Accept slot, Mark Unavailable, or Request Rescheduling (with reason & preferred day/time). Admins are notified on their overview dashboard to approve or reject.
  - **Students:** Acknowledge attendance, Like session, or Post Doubts/Questions directly on the lecture slot. Teachers can reply directly within the slot modal.

---

## 🗄️ Database Schemas (Mongoose)

1. **`User`** (`models/User.js`):
   - `name`, `email` (unique), `password` (hashed with bcrypt), `role` (`'admin' | 'teacher' | 'student'`), `phone`, `rollNumber`, `qualification`, `experience`, `assignedCourses` (refs `Course`), `assignedBatches` (refs `Batch`), `isActive`.
2. **`Course`** (`models/Course.js`):
   - `name`, `code` (unique uppercase), `description`, `duration`, `fee`, `color`, `badge`, `level`, `syllabus` (`[{ title, topics, durationHours }]`), `prerequisites`, `isActive`.
3. **`Batch`** (`models/Batch.js`):
   - `name`, `code` (unique), `course` (ref `Course`), `teacher` (ref `User`), `students` (refs `User`), `room`, `maxCapacity`, `startDate`, `endDate`, `status` (`'active' | 'upcoming' | 'completed'`).
4. **`TimetableSlot`** (`models/TimetableSlot.js`):
   - `course` (ref `Course`), `batch` (ref `Batch`), `teacher` (ref `User`), `slotType` (`'recurring' | 'one-time'`), `dayOfWeek`, `specificDate`, `startTime`, `endTime`, `locationType` (`'room' | 'online'`), `room`, `onlineLink`, `status`, `teacherReaction` (`{ status, comment, requestedChange, adminResponse, adminComment }`), `notes`.
5. **`Reaction`** (`models/Reaction.js`):
   - `slot` (ref `TimetableSlot`), `user` (ref `User`), `type` (`'acknowledge' | 'like' | 'doubt' | 'comment'`), `comment`, `isResolved`, `reply` (`{ text, repliedBy, repliedAt }`).
6. **`Attendance`** (`models/Attendance.js`):
   - `date`, `course` (ref `Course`), `batch` (ref `Batch`), `slot` (ref `TimetableSlot`), `teacher` (ref `User`), `records` (`[{ student, status: 'present'|'absent'|'late'|'excused', remark }]`), `topicCovered`.
7. **`Announcement`** (`models/Announcement.js`):
   - `title`, `content`, `targetRole` (`'all' | 'teacher' | 'student'`), `priority` (`'normal' | 'important' | 'urgent'`), `category` (`'General' | 'Exam' | 'Holiday' | 'Timetable' | 'Course'`), `author` (ref `User`), `isActive`.
8. **`Material`** (`models/Material.js`):
   - `title`, `description`, `type` (`'note' | 'assignment' | 'code' | 'syllabus'`), `course` (ref `Course`), `batch` (ref `Batch`), `author` (ref `User`), `resourceLink`, `dueDate`.
9. **`Settings`** (`models/Settings.js`):
   - `instituteName`, `tagline`, `logoUrl`, `primaryColor`, `secondaryColor`, `accentColor`, `bannerText`, `bannerActive`, `themeMode`, `contactPhone`, `contactEmail`, `address`, `workingHours`.

---

## 🌐 API Route Catalog

### Authentication (`/api/auth`)
- `POST /api/auth/login` — Public. Authenticate and receive JWT + user profile.
- `GET /api/auth/me` — Protected. Get current authenticated user profile.
- `PUT /api/auth/profile` — Protected. Update user profile information.

### Courses (`/api/courses`)
- `GET /api/courses` — Public. Retrieve all active courses with syllabus and metrics.
- `GET /api/courses/:id` — Public. Retrieve single course with batch information.
- `POST /api/courses` — Admin only. Create a new course.
- `PUT /api/courses/:id` — Admin only. Edit course details, fee, or syllabus.
- `DELETE /api/courses/:id` — Admin only. Delete course (safely checked against active batches).

### Users & Enrollments (`/api/users`)
- `GET /api/users/students` — Admin only. Retrieve all students with course & batch data.
- `POST /api/users/students` — Admin only. Register student & assign to courses/batches.
- `PUT /api/users/students/:id` — Admin only. Update student information and cohort assignments.
- `DELETE /api/users/students/:id` — Admin only. Remove student.
- `GET /api/users/teachers` — Public / Protected. List faculty instructors.
- `POST /api/users/teachers` — Admin only. Add instructor and assign teaching tracks.
- `PUT /api/users/teachers/:id` — Admin only. Update instructor details.
- `DELETE /api/users/teachers/:id` — Admin only. Remove teacher.
- `GET /api/users/teacher/my-students` — Teacher only. Get cohorts and enrolled students taught by current teacher.

### Batches (`/api/batches`)
- `GET /api/batches` — Protected. List batches with filters.
- `POST /api/batches` — Admin only. Create cohort batch.
- `PUT /api/batches/:id` — Admin only. Update batch.
- `DELETE /api/batches/:id` — Admin only. Delete batch.

### Timetable (`/api/timetable`)
- `GET /api/timetable` — Protected. Retrieve schedule slots filtered by user role (Admin: all, Teacher: own slots, Student: enrolled batches).
- `POST /api/timetable` — Admin only. Create class slot with automated conflict detection.
- `POST /api/timetable/check-conflict` — Admin only. Pre-check conflict without saving.
- `PUT /api/timetable/:id` — Admin only. Update timetable slot.
- `DELETE /api/timetable/:id` — Admin only. Delete timetable slot.
- `POST /api/timetable/:id/react` — Teacher/Admin. Teacher submits Accept, Unavailable, or Change Request.
- `POST /api/timetable/:id/resolve-reaction` — Admin only. Approve or Reject teacher change request.

### Slot Reactions & Doubts (`/api/reactions`)
- `GET /api/reactions/slot/:slotId` — Protected. Get likes, acknowledgements, and doubts on a slot.
- `POST /api/reactions/slot/:slotId` — Protected. Submit reaction (acknowledge, like, or doubt question).
- `POST /api/reactions/:reactionId/reply` — Teacher/Admin. Post answer to student doubt.

### Attendance (`/api/attendance`)
- `POST /api/attendance` — Teacher/Admin. Mark batch attendance on a specific date.
- `GET /api/attendance/batch/:batchId` — Teacher/Admin. View attendance history for a batch.
- `GET /api/attendance/student/my-attendance` — Student only. View personal attendance statistics and log.

### Study Materials (`/api/materials`)
- `GET /api/materials` — Protected. View notes and assignments for user's assigned courses.
- `POST /api/materials` — Teacher/Admin. Upload note/assignment with due date and link.
- `DELETE /api/materials/:id` — Teacher/Admin. Delete resource.

### Announcements (`/api/announcements`)
- `GET /api/announcements` — Public / Protected. List announcements targeted by user role.
- `POST /api/announcements` — Admin only. Publish notice with priority and category.
- `PUT /api/announcements/:id` — Admin only. Update notice.
- `DELETE /api/announcements/:id` — Admin only. Remove notice.

### Settings & Branding (`/api/settings`)
- `GET /api/settings` — Public. Retrieve current institute branding, colors, and banner.
- `PUT /api/settings` — Admin only. Update colors, logo text, name, banner, and theme mode.

### Stats Overview (`/api/stats`)
- `GET /api/stats/admin-overview` — Admin only. Total counts, today's schedule, pending teacher change requests.

---

## 📁 Directory Structure

```
coaching website/
├── client/
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── Timetable/
│   │   │   │   ├── TimetableWeekly.jsx
│   │   │   │   ├── TimetableMonthly.jsx
│   │   │   │   ├── TimetableYearly.jsx
│   │   │   │   └── SlotModal.jsx
│   │   │   └── Common/
│   │   │       ├── Badge.jsx
│   │   │       └── Modal.jsx
│   │   └── pages/
│   │       ├── Public/
│   │       │   ├── Home.jsx
│   │       │   ├── Courses.jsx
│   │       │   └── Login.jsx
│   │       ├── Admin/
│   │       │   ├── AdminLayout.jsx
│   │       │   ├── AdminOverview.jsx
│   │       │   ├── AdminCourses.jsx
│   │       │   ├── AdminStudents.jsx
│   │       │   ├── AdminTeachers.jsx
│   │       │   ├── AdminTimetable.jsx
│   │       │   ├── AdminAnnouncements.jsx
│   │       │   └── AdminThemeSettings.jsx
│   │       ├── Teacher/
│   │       │   ├── TeacherLayout.jsx
│   │       │   ├── TeacherTimetable.jsx
│   │       │   ├── TeacherStudents.jsx
│   │       │   ├── TeacherAttendance.jsx
│   │       │   ├── TeacherMaterials.jsx
│   │       │   └── TeacherAnnouncements.jsx
│   │       └── Student/
│   │           ├── StudentLayout.jsx
│   │           ├── StudentCourses.jsx
│   │           ├── StudentTimetable.jsx
│   │           ├── StudentAttendance.jsx
│   │           ├── StudentMaterials.jsx
│   │           └── StudentAnnouncements.jsx
├── server/
│   ├── package.json
│   ├── .env
│   ├── .env.example
│   └── src/
│       ├── server.js
│       ├── config/
│       │   └── db.js
│       ├── models/
│       │   ├── User.js
│       │   ├── Course.js
│       │   ├── Batch.js
│       │   ├── TimetableSlot.js
│       │   ├── Reaction.js
│       │   ├── Attendance.js
│       │   ├── Announcement.js
│       │   ├── Material.js
│       │   └── Settings.js
│       ├── middleware/
│       │   ├── auth.js
│       │   └── errorHandler.js
│       ├── controllers/
│       │   ├── authController.js
│       │   ├── courseController.js
│       │   ├── userController.js
│       │   ├── batchController.js
│       │   ├── timetableController.js
│       │   ├── reactionController.js
│       │   ├── attendanceController.js
│       │   ├── announcementController.js
│       │   ├── materialController.js
│       │   ├── settingsController.js
│       │   └── statsController.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   ├── courseRoutes.js
│       │   ├── userRoutes.js
│       │   ├── batchRoutes.js
│       │   ├── timetableRoutes.js
│       │   ├── reactionRoutes.js
│       │   ├── attendanceRoutes.js
│       │   ├── announcementRoutes.js
│       │   ├── materialRoutes.js
│       │   ├── settingsRoutes.js
│       │   └── statsRoutes.js
│       └── seed/
│           └── seed.js
├── run-dev.js
├── package.json
└── README.md
```

