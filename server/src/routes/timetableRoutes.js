import express from 'express';
import {
  getSlots,
  createSlot,
  updateSlot,
  deleteSlot,
  reactToSlot,
  resolveTeacherReaction,
  checkSlotConflict,
} from '../controllers/timetableController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getSlots);
router.post('/', protect, authorize('admin'), createSlot);
router.post('/check-conflict', protect, authorize('admin'), checkSlotConflict);
router.put('/:id', protect, authorize('admin'), updateSlot);
router.delete('/:id', protect, authorize('admin'), deleteSlot);

// Teacher reactions
router.post('/:id/react', protect, authorize('teacher', 'admin'), reactToSlot);
router.post('/:id/resolve-reaction', protect, authorize('admin'), resolveTeacherReaction);

export default router;

