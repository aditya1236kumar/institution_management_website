import express from 'express';
import {
  getAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from '../controllers/announcementController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Allow public/auth read so notices can be shown on home page or dashboard
router.get('/', (req, res, next) => {
  // Try protect optionally, otherwise treat as public role 'all'
  if (req.headers.authorization) {
    return protect(req, res, next);
  }
  next();
}, getAnnouncements);

router.post('/', protect, authorize('admin'), createAnnouncement);
router.put('/:id', protect, authorize('admin'), updateAnnouncement);
router.delete('/:id', protect, authorize('admin'), deleteAnnouncement);

export default router;

