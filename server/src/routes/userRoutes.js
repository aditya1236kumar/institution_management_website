import express from 'express';
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
  getTeachers,
  createTeacher,
  updateTeacher,
  deleteTeacher,
  getTeacherStudents,
} from '../controllers/userController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Student endpoints
router.get('/students', protect, authorize('admin'), getStudents);
router.post('/students', protect, authorize('admin'), createStudent);
router.put('/students/:id', protect, authorize('admin'), updateStudent);
router.delete('/students/:id', protect, authorize('admin'), deleteStudent);

// Teacher endpoints
router.get('/teachers', getTeachers); // public/auth to show faculty on home page
router.post('/teachers', protect, authorize('admin'), createTeacher);
router.put('/teachers/:id', protect, authorize('admin'), updateTeacher);
router.delete('/teachers/:id', protect, authorize('admin'), deleteTeacher);

// Teacher's view of students
router.get('/teacher/my-students', protect, authorize('teacher'), getTeacherStudents);

export default router;

