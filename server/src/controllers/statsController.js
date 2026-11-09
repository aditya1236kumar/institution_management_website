import User from '../models/User.js';
import Course from '../models/Course.js';
import Batch from '../models/Batch.js';
import TimetableSlot from '../models/TimetableSlot.js';
import Announcement from '../models/Announcement.js';

export const getAdminOverview = async (req, res, next) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student', isActive: true });
    const totalTeachers = await User.countDocuments({ role: 'teacher', isActive: true });
    const totalCourses = await Course.countDocuments({ isActive: true });
    const totalBatches = await Batch.countDocuments({ status: 'active' });

    // Determine day of week for today
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const now = new Date();
    const todayDayName = days[now.getDay()];

    const todayDateStart = new Date(now);
    todayDateStart.setHours(0, 0, 0, 0);
    const todayDateEnd = new Date(now);
    todayDateEnd.setHours(23, 59, 59, 999);

    // Classes scheduled for today: either recurring on today's day of week OR one-time on today's date
    const todayClasses = await TimetableSlot.find({
      status: { $ne: 'cancelled' },
      $or: [
        { slotType: 'recurring', dayOfWeek: todayDayName },
        { slotType: 'one-time', specificDate: { $gte: todayDateStart, $lte: todayDateEnd } },
      ],
    })
      .populate('course', 'name code color')
      .populate('batch', 'name room')
      .populate('teacher', 'name email avatar')
      .sort({ startTime: 1 });

    // Pending teacher change requests
    const pendingChangeRequests = await TimetableSlot.find({
      'teacherReaction.status': 'change_requested',
      'teacherReaction.adminResponse': 'pending',
    })
      .populate('course', 'name code color')
      .populate('batch', 'name')
      .populate('teacher', 'name email');

    // Recent announcements
    const recentAnnouncements = await Announcement.find({ isActive: true })
      .populate('author', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      stats: {
        totalStudents,
        totalTeachers,
        totalCourses,
        totalBatches,
        todayClassesCount: todayClasses.length,
        pendingRequestsCount: pendingChangeRequests.length,
      },
      todayClasses,
      pendingChangeRequests,
      recentAnnouncements,
    });
  } catch (err) {
    next(err);
  }
};

