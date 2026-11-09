import express from 'express';
import { getAdminOverview } from '../controllers/statsController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/admin-overview', protect, authorize('admin'), getAdminOverview);

export default router;

