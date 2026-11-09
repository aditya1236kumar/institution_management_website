import express from 'express';
import { getSettings, updateSettings } from '../controllers/settingsController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getSettings); // Public so frontend loads branding/theme immediately
router.put('/', protect, authorize('admin'), updateSettings);

export default router;

