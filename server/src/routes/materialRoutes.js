import express from 'express';
import {
  getMaterials,
  createMaterial,
  deleteMaterial,
} from '../controllers/materialController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getMaterials);
router.post('/', protect, authorize('teacher', 'admin'), createMaterial);
router.delete('/:id', protect, authorize('teacher', 'admin'), deleteMaterial);

export default router;

