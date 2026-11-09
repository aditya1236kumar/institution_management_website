import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { errorHandler } from './middleware/errorHandler.js';
import { seedData } from './seed/seed.js';
import Course from './models/Course.js';

// Route imports
import authRoutes from './routes/authRoutes.js';
import courseRoutes from './routes/courseRoutes.js';
import userRoutes from './routes/userRoutes.js';
import batchRoutes from './routes/batchRoutes.js';
import timetableRoutes from './routes/timetableRoutes.js';
import reactionRoutes from './routes/reactionRoutes.js';
import attendanceRoutes from './routes/attendanceRoutes.js';
import announcementRoutes from './routes/announcementRoutes.js';
import materialRoutes from './routes/materialRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';
import statsRoutes from './routes/statsRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/users', userRoutes);
app.use('/api/batches', batchRoutes);
app.use('/api/timetable', timetableRoutes);
app.use('/api/reactions', reactionRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/materials', materialRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/stats', statsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    service: 'Kumar Coaching Classes API',
  });
});

// 404 handler for API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({ success: false, message: `API route ${req.originalUrl} not found.` });
});

// Central error handler
app.use(errorHandler);

// Start Server & Auto-seed if database is fresh
const startServer = async () => {
  try {
    await connectDB();

    // Check if courses exist; if not, auto-seed
    const courseCount = await Course.countDocuments();
    if (courseCount === 0) {
      console.log('[Server] Database is empty. Auto-seeding initial data...');
      await seedData();
      console.log('[Server] Auto-seed complete!');
    }

    app.listen(PORT, () => {
      console.log(`====================================================`);
      console.log(`🚀 Kumar Coaching Classes API Server running on port ${PORT}`);
      console.log(`   Health check: http://localhost:${PORT}/api/health`);
      console.log(`====================================================`);
    });
  } catch (err) {
    console.error('[Server Start Error]', err);
    process.exit(1);
  }
};

startServer();

