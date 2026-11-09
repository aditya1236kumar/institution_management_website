import express from 'express';
import {
  getSlotReactions,
  createReaction,
  replyToReaction,
} from '../controllers/reactionController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/slot/:slotId', protect, getSlotReactions);
router.post('/slot/:slotId', protect, createReaction);
router.post('/:reactionId/reply', protect, authorize('teacher', 'admin'), replyToReaction);

export default router;

