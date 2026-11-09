import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { connectDB, disconnectDB } from '../config/db.js';
import User from '../models/User.js';
import Course from '../models/Course.js';
import Batch from '../models/Batch.js';
import TimetableSlot from '../models/TimetableSlot.js';
import Reaction from '../models/Reaction.js';
import Attendance from '../models/Attendance.js';
import Announcement from '../models/Announcement.js';
import Material from '../models/Material.js';
import Settings from '../models/Settings.js';

dotenv.config();

export const seedData = async () => {
  console.log('[Seed] Starting database seeding...');

  // Clear existing collections
  await Promise.all([
    User.deleteMany({}),
    Course.deleteMany({}),
    Batch.deleteMany({}),
    TimetableSlot.deleteMany({}),
    Reaction.deleteMany({}),
    Attendance.deleteMany({}),
    Announcement.deleteMany({}),
    Material.deleteMany({}),
    Settings.deleteMany({}),
  ]);

  console.log('[Seed] Cleared existing data.');

  // 1. Create Default Theme Settings
  const settings = await Settings.create({
    instituteName: 'Kumar Coaching Classes',
    tagline: 'Empowering Minds, Engineering Careers & Excellence in Tech',
    primaryColor: '#1E40AF', // Deep Blue
    secondaryColor: '#0D9488', // Teal
    accentColor: '#F59E0B', // Amber
    bannerText: '🎓 Admissions Open for 2025 Programming & Database Batches! Register today for a Free Demo Class.',
    bannerActive: true,
    themeMode: 'light',
    contactPhone: '+91 98765 43210',
    contactEmail: 'contact@kumarclasses.com',
    address: 'A-42, Tech Horizon Complex, Sector 62, Noida, NCR, India',
    workingHours: 'Monday – Saturday: 8:00 AM – 8:00 PM | Sunday: 9:00 AM – 2:00 PM',
  });

  // 2. Create Courses
  const coursesData = [
    {
      name: 'C++',
      code: 'CPP-101',
      description: 'Master modern C++ (C++17/20), Object-Oriented Programming, Memory Management, Pointers, and Data Structures & Algorithms.',
      duration: '3 Months (48 Hours)',
      fee: 8000,
      color: '#2563EB', // Blue
      badge: 'Core Programming',
      level: 'Beginner to Advanced',
      syllabus: [
        {
          title: 'Module 1: Fundamentals of C++',
          topics: ['C++ Syntax & Compilers', 'Data Types, Operators & Expressions', 'Control Flow (if, loops, switch)', 'Functions and Recursion'],
          durationHours: 12,
        },
        {
          title: 'Module 2: Object-Oriented Programming (OOP)',
          topics: ['Classes & Objects', 'Encapsulation & Abstraction', 'Inheritance & Polymorphism', 'Operator Overloading & Virtual Functions'],
          durationHours: 16,
        },
        {
          title: 'Module 3: Memory & Standard Template Library (STL)',
          topics: ['Pointers & Dynamic Memory Allocation', 'Vectors, Lists, Deques, Sets, Maps', 'Iterators & Algorithms', 'Smart Pointers in C++11/17'],
          durationHours: 12,
        },
        {
          title: 'Module 4: DSA & Real-World Project',
          topics: ['Linked Lists, Stacks, Queues', 'Sorting & Binary Search', 'Capstone Console Project (Banking / Inventory)'],
          durationHours: 8,
        },
      ],
      prerequisites: 'Basic knowledge of high school mathematics and logic.',
    },
    {
      name: 'Java',
      code: 'JAVA-201',
      description: 'Comprehensive Core & Advanced Java training covering JVM architecture, OOPs, Collections framework, Multithreading, and JDBC.',
      duration: '4 Months (64 Hours)',
      fee: 10000,
      color: '#EA580C', // Amber / Orange
      badge: 'Industry Essential',
      level: 'Beginner to Advanced',
      syllabus: [
        {
          title: 'Module 1: Core Java & JVM Architecture',
          topics: ['JDK, JRE, JVM internals & Bytecode', 'Java Types & Control Structures', 'Methods, Arrays, Strings in Java'],
          durationHours: 14,
        },
        {
          title: 'Module 2: Object-Oriented Java',
          topics: ['Classes, Objects, Packages', 'Interfaces & Abstract Classes', 'Exception Handling & Custom Exceptions'],
          durationHours: 18,
        },
        {
          title: 'Module 3: Java Collections & Generics',
          topics: ['ArrayList, LinkedList, HashMap, HashSet', 'Comparable & Comparator', 'Streams API & Lambda Expressions'],
          durationHours: 16,
        },
        {
          title: 'Module 4: Multithreading & Database Connectivity',
          topics: ['Thread Lifecycle & Synchronization', 'Executors & Concurrency', 'JDBC Driver, CRUD Operations with MySQL', 'Course Capstone Project'],
          durationHours: 16,
        },
      ],
      prerequisites: 'No prior coding experience required.',
    },
    {
      name: 'Python',
      code: 'PY-301',
      description: 'Zero to hero Python programming covering scripts, OOP, file handling, automation, NumPy/Pandas essentials, and web development basics.',
      duration: '3.5 Months (56 Hours)',
      fee: 9500,
      color: '#059669', // Emerald
      badge: 'Most Popular',
      level: 'All Levels',
      syllabus: [
        {
          title: 'Module 1: Python Basics & Data Structures',
          topics: ['Python Syntax, Variables, Types', 'Lists, Tuples, Dictionaries, Sets', 'List Comprehensions & Slicing', 'Functions, *args, **kwargs'],
          durationHours: 14,
        },
        {
          title: 'Module 2: Object-Oriented & Modular Python',
          topics: ['Classes, Methods, Dunder Methods', 'Inheritance & Composition', 'Modules, Packages, and Virtual Environments', 'File I/O and JSON Handling'],
          durationHours: 14,
        },
        {
          title: 'Module 3: Practical Python & Automation',
          topics: ['Error Handling & Debugging', 'Regex & Web Scraping with BeautifulSoup', 'Working with APIs and Requests', 'Automating Tasks with OS and Shutil'],
          durationHours: 14,
        },
        {
          title: 'Module 4: Data & Mini-App Project',
          topics: ['NumPy & Pandas Quickstart', 'Data Visualization basics with Matplotlib', 'Mini Web Service with Flask / FastAPI'],
          durationHours: 14,
        },
      ],
      prerequisites: 'Interest in programming and problem solving.',
    },
    {
      name: 'MySQL',
      code: 'SQL-401',
      description: 'Master Relational Database Management Systems (RDBMS), SQL queries, complex joins, indexing, normalization, transactions, and stored procedures.',
      duration: '2 Months (32 Hours)',
      fee: 6000,
      color: '#7C3AED', // Violet
      badge: 'Database Core',
      level: 'Beginner to Intermediate',
      syllabus: [
        {
          title: 'Module 1: Relational Concepts & SQL Foundations',
          topics: ['RDBMS Fundamentals & ER Diagrams', 'DDL: CREATE, ALTER, DROP tables', 'DML: INSERT, UPDATE, DELETE data', 'Primary & Foreign Key Constraints'],
          durationHours: 8,
        },
        {
          title: 'Module 2: Advanced Querying & Joins',
          topics: ['INNER, LEFT, RIGHT, FULL OUTER JOINs', 'Subqueries & Correlated Queries', 'Aggregate Functions & GROUP BY / HAVING', 'Window Functions (ROW_NUMBER, RANK)'],
          durationHours: 10,
        },
        {
          title: 'Module 3: DB Design, Indexing & Optimization',
          topics: ['Database Normalization (1NF, 2NF, 3NF, BCNF)', 'B-Tree Indexes & Query EXPLAIN Plans', 'Views, Triggers, and Stored Procedures'],
          durationHours: 8,
        },
        {
          title: 'Module 4: Transactions & Real-World Schema',
          topics: ['ACID Properties & Transaction Isolation', 'Locking & Deadlock Management', 'E-commerce Database Schema Design & Queries'],
          durationHours: 6,
        },
      ],
      prerequisites: 'Basic computer understanding.',
    },
  ];

  const courses = await Course.insertMany(coursesData);
  const [cppCourse, javaCourse, pythonCourse, mysqlCourse] = courses;
  console.log(`[Seed] Created ${courses.length} courses: C++, Java, Python, MySQL.`);

  // 3. Create Admin User
  const admin = await User.create({
    name: 'Prof. Kumar (Principal)',
    email: 'admin@kumarclasses.com',
    password: 'admin123',
    role: 'admin',
    phone: '+91 98765 00001',
    qualification: 'Ph.D. in Computer Science',
    experience: '20+ Years in Education & Industry Training',
  });

  // 4. Create 2 Teachers
  const teacher1 = await User.create({
    name: 'Rajesh Sharma',
    email: 'teacher.sharma@kumarclasses.com',
    password: 'teacher123',
    role: 'teacher',
    phone: '+91 98765 00002',
    qualification: 'M.Tech in Computer Science, Ex-Systems Architect',
    experience: '8 Years Teaching C++ and Core Java',
    assignedCourses: [cppCourse._id, javaCourse._id],
  });

  const teacher2 = await User.create({
    name: 'Priya Verma',
    email: 'teacher.verma@kumarclasses.com',
    password: 'teacher123',
    role: 'teacher',
    phone: '+91 98765 00003',
    qualification: 'M.Sc. Information Technology, Oracle Certified DB Professional',
    experience: '6 Years in Python Data Engineering & MySQL Optimization',
    assignedCourses: [pythonCourse._id, mysqlCourse._id],
  });

  console.log('[Seed] Created 1 Admin and 2 Teachers.');

  // 5. Create Batches
  const batchCppA = await Batch.create({
    name: 'C++ Morning Batch Alpha',
    code: 'CPP-A',
    course: cppCourse._id,
    teacher: teacher1._id,
    room: 'Lab 1',
    maxCapacity: 25,
    startDate: new Date('2025-01-10'),
    status: 'active',
  });

  const batchJavaB = await Batch.create({
    name: 'Java Pro Afternoon Batch',
    code: 'JAVA-B',
    course: javaCourse._id,
    teacher: teacher1._id,
    room: 'Lab 2',
    maxCapacity: 25,
    startDate: new Date('2025-01-15'),
    status: 'active',
  });

  const batchPyC = await Batch.create({
    name: 'Python Developers Evening Batch',
    code: 'PY-C',
    course: pythonCourse._id,
    teacher: teacher2._id,
    room: 'Lab 3',
    maxCapacity: 30,
    startDate: new Date('2025-01-20'),
    status: 'active',
  });

  const batchSqlD = await Batch.create({
    name: 'MySQL Database Mastery Weekend',
    code: 'SQL-D',
    course: mysqlCourse._id,
    teacher: teacher2._id,
    room: 'Room 204',
    maxCapacity: 25,
    startDate: new Date('2025-02-01'),
    status: 'active',
  });

  // 6. Create 5 Students
  const studentsData = [
    {
      name: 'Aarav Patel',
      email: 'aarav@example.com',
      password: 'student123',
      role: 'student',
      phone: '+91 98111 00001',
      rollNumber: 'STU-2025-001',
      assignedCourses: [cppCourse._id, javaCourse._id],
      assignedBatches: [batchCppA._id, batchJavaB._id],
    },
    {
      name: 'Diya Sharma',
      email: 'diya@example.com',
      password: 'student123',
      role: 'student',
      phone: '+91 98111 00002',
      rollNumber: 'STU-2025-002',
      assignedCourses: [pythonCourse._id, mysqlCourse._id],
      assignedBatches: [batchPyC._id, batchSqlD._id],
    },
    {
      name: 'Rohan Gupta',
      email: 'rohan@example.com',
      password: 'student123',
      role: 'student',
      phone: '+91 98111 00003',
      rollNumber: 'STU-2025-003',
      assignedCourses: [javaCourse._id, pythonCourse._id],
      assignedBatches: [batchJavaB._id, batchPyC._id],
    },
    {
      name: 'Ananya Iyer',
      email: 'ananya@example.com',
      password: 'student123',
      role: 'student',
      phone: '+91 98111 00004',
      rollNumber: 'STU-2025-004',
      assignedCourses: [cppCourse._id, mysqlCourse._id],
      assignedBatches: [batchCppA._id, batchSqlD._id],
    },
    {
      name: 'Kabir Singh',
      email: 'kabir@example.com',
      password: 'student123',
      role: 'student',
      phone: '+91 98111 00005',
      rollNumber: 'STU-2025-005',
      assignedCourses: [cppCourse._id, javaCourse._id, pythonCourse._id],
      assignedBatches: [batchCppA._id, batchJavaB._id, batchPyC._id],
    },
  ];

  const students = await User.insertMany(studentsData);
  console.log('[Seed] Created 5 Students.');

  // Populate students into Batches
  batchCppA.students = [students[0]._id, students[3]._id, students[4]._id];
  await batchCppA.save();

  batchJavaB.students = [students[0]._id, students[2]._id, students[4]._id];
  await batchJavaB.save();

  batchPyC.students = [students[1]._id, students[2]._id, students[4]._id];
  await batchPyC.save();

  batchSqlD.students = [students[1]._id, students[3]._id];
  await batchSqlD.save();

  // 7. Create Timetable Slots (Weekly Recurring & One-Time)
  const slotsData = [
    // Monday
    {
      course: cppCourse._id,
      batch: batchCppA._id,
      teacher: teacher1._id,
      slotType: 'recurring',
      dayOfWeek: 'Monday',
      startTime: '09:00',
      endTime: '10:30',
      locationType: 'room',
      room: 'Lab 1',
      teacherReaction: { status: 'accepted' },
      notes: 'C++ Pointers and Dynamic Memory Allocation concepts.',
    },
    {
      course: javaCourse._id,
      batch: batchJavaB._id,
      teacher: teacher1._id,
      slotType: 'recurring',
      dayOfWeek: 'Monday',
      startTime: '11:00',
      endTime: '12:30',
      locationType: 'room',
      room: 'Lab 2',
      teacherReaction: { status: 'accepted' },
      notes: 'Java Collections Framework: ArrayList vs LinkedList.',
    },
    {
      course: pythonCourse._id,
      batch: batchPyC._id,
      teacher: teacher2._id,
      slotType: 'recurring',
      dayOfWeek: 'Monday',
      startTime: '15:00',
      endTime: '16:30',
      locationType: 'room',
      room: 'Lab 3',
      teacherReaction: {
        status: 'change_requested',
        requestedChange: {
          preferredTime: '15:30 - 17:00',
          preferredDay: 'Monday',
          reason: 'Traffic delay on Monday afternoons; 30 mins later works much better.',
        },
        adminResponse: 'pending',
      },
      notes: 'Python OOPs - Classes and Dunder methods.',
    },

    // Tuesday
    {
      course: mysqlCourse._id,
      batch: batchSqlD._id,
      teacher: teacher2._id,
      slotType: 'recurring',
      dayOfWeek: 'Tuesday',
      startTime: '10:00',
      endTime: '11:30',
      locationType: 'room',
      room: 'Room 204',
      teacherReaction: { status: 'accepted' },
      notes: 'Multi-table JOINs and Subqueries in MySQL.',
    },
    {
      course: cppCourse._id,
      batch: batchCppA._id,
      teacher: teacher1._id,
      slotType: 'recurring',
      dayOfWeek: 'Tuesday',
      startTime: '14:00',
      endTime: '15:30',
      locationType: 'online',
      onlineLink: 'https://meet.google.com/cpp-batch-alpha',
      teacherReaction: { status: 'accepted' },
      notes: 'Live C++ Code Review and LeetCode Problem Solving.',
    },

    // Wednesday
    {
      course: cppCourse._id,
      batch: batchCppA._id,
      teacher: teacher1._id,
      slotType: 'recurring',
      dayOfWeek: 'Wednesday',
      startTime: '09:00',
      endTime: '10:30',
      locationType: 'room',
      room: 'Lab 1',
      teacherReaction: { status: 'accepted' },
      notes: 'Standard Template Library (STL) Vectors & Iterators.',
    },
    {
      course: javaCourse._id,
      batch: batchJavaB._id,
      teacher: teacher1._id,
      slotType: 'recurring',
      dayOfWeek: 'Wednesday',
      startTime: '11:00',
      endTime: '12:30',
      locationType: 'room',
      room: 'Lab 2',
      teacherReaction: { status: 'accepted' },
      notes: 'Java Exception Handling and Custom Exception classes.',
    },
    {
      course: pythonCourse._id,
      batch: batchPyC._id,
      teacher: teacher2._id,
      slotType: 'recurring',
      dayOfWeek: 'Wednesday',
      startTime: '15:00',
      endTime: '16:30',
      locationType: 'room',
      room: 'Lab 3',
      teacherReaction: { status: 'accepted' },
      notes: 'Python File I/O and JSON Serialization.',
    },

    // Thursday
    {
      course: mysqlCourse._id,
      batch: batchSqlD._id,
      teacher: teacher2._id,
      slotType: 'recurring',
      dayOfWeek: 'Thursday',
      startTime: '10:00',
      endTime: '11:30',
      locationType: 'room',
      room: 'Room 204',
      teacherReaction: { status: 'accepted' },
      notes: 'Database Indexing, B-Trees, and EXPLAIN query plan analysis.',
    },

    // Friday
    {
      course: cppCourse._id,
      batch: batchCppA._id,
      teacher: teacher1._id,
      slotType: 'recurring',
      dayOfWeek: 'Friday',
      startTime: '09:00',
      endTime: '10:30',
      locationType: 'room',
      room: 'Lab 1',
      teacherReaction: { status: 'accepted' },
      notes: 'C++ Capstone Console Project Mentorship.',
    },
    {
      course: javaCourse._id,
      batch: batchJavaB._id,
      teacher: teacher1._id,
      slotType: 'recurring',
      dayOfWeek: 'Friday',
      startTime: '11:00',
      endTime: '12:30',
      locationType: 'room',
      room: 'Lab 2',
      teacherReaction: { status: 'accepted' },
      notes: 'Java Multithreading and Synchronization lab session.',
    },

    // Saturday (Weekend Special / One-Time)
    {
      course: pythonCourse._id,
      batch: batchPyC._id,
      teacher: teacher2._id,
      slotType: 'recurring',
      dayOfWeek: 'Saturday',
      startTime: '11:00',
      endTime: '13:00',
      locationType: 'room',
      room: 'Lab 3',
      teacherReaction: { status: 'accepted' },
      notes: 'Python Web Scraping & Beautiful Soup Workshop.',
    },
    {
      course: mysqlCourse._id,
      batch: batchSqlD._id,
      teacher: teacher2._id,
      slotType: 'recurring',
      dayOfWeek: 'Saturday',
      startTime: '14:00',
      endTime: '16:00',
      locationType: 'room',
      room: 'Room 204',
      teacherReaction: { status: 'accepted' },
      notes: 'Transactions, ACID properties, and Stored Procedures.',
    },
    // One-time special revision class
    {
      course: cppCourse._id,
      batch: batchCppA._id,
      teacher: teacher1._id,
      slotType: 'one-time',
      specificDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // In 2 days
      startTime: '16:30',
      endTime: '18:00',
      locationType: 'online',
      onlineLink: 'https://meet.google.com/cpp-special-doubt',
      teacherReaction: { status: 'accepted' },
      notes: 'Special Doubt Clearing Session before Mid-Term Coding Assessment.',
    },
  ];

  const createdSlots = await TimetableSlot.insertMany(slotsData);
  console.log(`[Seed] Created ${createdSlots.length} timetable slots.`);

  // 8. Create Sample Student Reactions on Slots
  await Reaction.create([
    {
      slot: createdSlots[0]._id,
      user: students[0]._id, // Aarav
      type: 'acknowledge',
    },
    {
      slot: createdSlots[0]._id,
      user: students[4]._id, // Kabir
      type: 'like',
    },
    {
      slot: createdSlots[0]._id,
      user: students[3]._id, // Ananya
      type: 'doubt',
      comment: 'Sir, will we be covering double pointers (**ptr) in depth during this Monday class?',
      reply: {
        text: 'Yes Ananya, we will cover double pointers and practical memory layout on heap.',
        repliedBy: teacher1._id,
        repliedAt: new Date(),
      },
      isResolved: true,
    },
    {
      slot: createdSlots[2]._id,
      user: students[1]._id, // Diya
      type: 'doubt',
      comment: 'Maam, do we need to install Python 3.12 or is 3.10 okay?',
      reply: {
        text: 'Any version from Python 3.10+ is completely fine!',
        repliedBy: teacher2._id,
        repliedAt: new Date(),
      },
      isResolved: true,
    },
  ]);

  // 9. Create Attendance Sample
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  yesterday.setHours(0, 0, 0, 0);

  await Attendance.create({
    date: yesterday,
    course: cppCourse._id,
    batch: batchCppA._id,
    slot: createdSlots[0]._id,
    teacher: teacher1._id,
    topicCovered: 'Pointers arithmetic and referencing / dereferencing',
    records: [
      { student: students[0]._id, status: 'present' },
      { student: students[3]._id, status: 'present' },
      { student: students[4]._id, status: 'late', remark: 'Arrived 15 mins late due to metro delay' },
    ],
  });

  const twoDaysAgo = new Date();
  twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
  twoDaysAgo.setHours(0, 0, 0, 0);

  await Attendance.create({
    date: twoDaysAgo,
    course: javaCourse._id,
    batch: batchJavaB._id,
    slot: createdSlots[1]._id,
    teacher: teacher1._id,
    topicCovered: 'OOPs Inheritance and Method Overriding',
    records: [
      { student: students[0]._id, status: 'present' },
      { student: students[2]._id, status: 'present' },
      { student: students[4]._id, status: 'present' },
    ],
  });

  // 10. Create Announcements
  await Announcement.insertMany([
    {
      title: 'Mid-Term Coding Assessment Schedule Announced',
      content: 'The mid-term assessments for C++ and Java batches are scheduled for the 3rd week of the month. Please review Module 1 and 2 materials.',
      targetRole: 'all',
      priority: 'important',
      category: 'Exam',
      author: admin._id,
    },
    {
      title: 'Classroom Projector Maintenance on Friday',
      content: 'Lab 2 projector and network switches will undergo scheduled maintenance this Friday between 1:00 PM and 2:30 PM.',
      targetRole: 'teacher',
      priority: 'normal',
      category: 'General',
      author: admin._id,
    },
    {
      title: 'Holiday Notice: Mahashivratri',
      content: 'Institute will remain closed on the upcoming public holiday. All classes will be compensated on the following Saturday.',
      targetRole: 'all',
      priority: 'normal',
      category: 'Holiday',
      author: admin._id,
    },
    {
      title: 'Python Assignment #2 Uploaded',
      content: 'Check the Study Material section for Assignment 2 on List Comprehensions and File Operations. Due next Tuesday!',
      targetRole: 'student',
      priority: 'urgent',
      category: 'Course',
      author: teacher2._id,
    },
  ]);

  // 11. Create Study Materials / Assignments
  await Material.insertMany([
    {
      title: 'C++ Complete STL Cheat Sheet & Practice Notes',
      description: 'Comprehensive PDF guide covering Vector, Map, Set, Queue, Priority Queue, and algorithm functions.',
      type: 'note',
      course: cppCourse._id,
      batch: batchCppA._id,
      author: teacher1._id,
      resourceLink: 'https://en.cppreference.com/w/cpp/container',
    },
    {
      title: 'Java Assignment 3: Bank Account Simulation',
      description: 'Implement an abstract Account class with Savings and Current subclasses demonstrating Polymorphism.',
      type: 'assignment',
      course: javaCourse._id,
      batch: batchJavaB._id,
      author: teacher1._id,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      resourceLink: 'https://github.com/kumar-classes/java-assignment-03',
    },
    {
      title: 'Python OOP & Automation Code Snippets',
      description: 'Source code from lecture demonstrating web scraping with BeautifulSoup and CSV report generation.',
      type: 'code',
      course: pythonCourse._id,
      batch: batchPyC._id,
      author: teacher2._id,
      resourceLink: 'https://github.com/kumar-classes/python-lecture-code',
    },
    {
      title: 'MySQL 50 Query Challenge (Joins & Subqueries)',
      description: 'Hands-on practice problem set on classicmodels sample database with solution queries.',
      type: 'assignment',
      course: mysqlCourse._id,
      batch: batchSqlD._id,
      author: teacher2._id,
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      resourceLink: 'https://dev.mysql.com/doc/sakila/en/',
    },
  ]);

  console.log('[Seed] Seeding completed successfully!');
};

// If run directly: node src/seed/seed.js
if (process.argv[1].endsWith('seed.js')) {
  (async () => {
    try {
      await connectDB();
      await seedData();
      console.log('[Seed] Process finished. Disconnecting DB...');
      await disconnectDB();
      process.exit(0);
    } catch (err) {
      console.error('[Seed Error]', err);
      process.exit(1);
    }
  })();
}

