import express from 'express';
import {
  markAttendance,
  getBatchAttendance,
  getStudentAttendance,
} from '../controllers/attendanceController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, authorize('teacher', 'admin'), markAttendance);
router.get('/batch/:batchId', protect, authorize('teacher', 'admin'), getBatchAttendance);
router.get('/student/my-attendance', protect, authorize('student'), getStudentAttendance);

export default router;

