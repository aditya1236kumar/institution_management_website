import Course from '../models/Course.js';
import Batch from '../models/Batch.js';
import User from '../models/User.js';

export const getCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({ isActive: true }).sort({ createdAt: 1 });
    
    // Enrich with batch counts and student counts
    const enriched = await Promise.all(
      courses.map(async (course) => {
        const batches = await Batch.find({ course: course._id, status: 'active' });
        const studentCount = await User.countDocuments({
          role: 'student',
          assignedCourses: course._id,
        });
        const teachers = await User.find({
          role: 'teacher',
          assignedCourses: course._id,
        }).select('name email avatar qualification');

        return {
          ...course.toObject(),
          batchCount: batches.length,
          studentCount,
          teachers,
        };
      })
    );

    res.json({
      success: true,
      count: enriched.length,
      courses: enriched,
    });
  } catch (err) {
    next(err);
  }
};

export const getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    const batches = await Batch.find({ course: course._id })
      .populate('teacher', 'name email avatar')
      .populate('students', 'name email rollNumber');

    const teachers = await User.find({
      role: 'teacher',
      assignedCourses: course._id,
    }).select('name email avatar qualification experience');

    res.json({
      success: true,
      course,
      batches,
      teachers,
    });
  } catch (err) {
    next(err);
  }
};

export const createCourse = async (req, res, next) => {
  try {
    const { name, code, description, duration, fee, color, badge, level, syllabus, prerequisites } = req.body;

    const existing = await Course.findOne({ code: code.toUpperCase().trim() });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: `Course with code ${code.toUpperCase()} already exists.`,
      });
    }

    const course = await Course.create({
      name,
      code: code.toUpperCase().trim(),
      description,
      duration,
      fee: Number(fee),
      color: color || '#2563EB',
      badge: badge || 'New',
      level: level || 'Beginner to Advanced',
      syllabus: syllabus || [],
      prerequisites: prerequisites || 'Basic computer knowledge',
    });

    res.status(201).json({
      success: true,
      message: 'Course created successfully.',
      course,
    });
  } catch (err) {
    next(err);
  }
};

export const updateCourse = async (req, res, next) => {
  try {
    const { name, code, description, duration, fee, color, badge, level, syllabus, prerequisites } = req.body;

    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    if (code && code.toUpperCase().trim() !== course.code) {
      const duplicate = await Course.findOne({
        code: code.toUpperCase().trim(),
        _id: { $ne: course._id },
      });
      if (duplicate) {
        return res.status(400).json({
          success: false,
          message: `Another course already uses code ${code.toUpperCase()}`,
        });
      }
      course.code = code.toUpperCase().trim();
    }

    if (name) course.name = name;
    if (description) course.description = description;
    if (duration) course.duration = duration;
    if (fee !== undefined) course.fee = Number(fee);
    if (color) course.color = color;
    if (badge) course.badge = badge;
    if (level) course.level = level;
    if (syllabus) course.syllabus = syllabus;
    if (prerequisites) course.prerequisites = prerequisites;

    await course.save();

    res.json({
      success: true,
      message: 'Course updated successfully.',
      course,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    // Check if batches are associated
    const activeBatches = await Batch.countDocuments({ course: course._id, status: 'active' });
    if (activeBatches > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete course with ${activeBatches} active batch(es). Please archive or remove batches first.`,
      });
    }

    await Course.findByIdAndDelete(req.params.id);

    // Remove from assignedCourses for teachers & students
    await User.updateMany(
      { assignedCourses: req.params.id },
      { $pull: { assignedCourses: req.params.id } }
    );

    res.json({
      success: true,
      message: 'Course deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
};

