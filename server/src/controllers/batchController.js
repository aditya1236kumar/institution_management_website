import Batch from '../models/Batch.js';
import User from '../models/User.js';

export const getBatches = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.course) filter.course = req.query.course;
    if (req.query.teacher) filter.teacher = req.query.teacher;
    if (req.query.status) filter.status = req.query.status;

    const batches = await Batch.find(filter)
      .populate('course', 'name code color fee duration')
      .populate('teacher', 'name email avatar qualification')
      .populate('students', 'name email rollNumber')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: batches.length,
      batches,
    });
  } catch (err) {
    next(err);
  }
};

export const createBatch = async (req, res, next) => {
  try {
    const { name, code, course, teacher, students, room, maxCapacity, startDate, endDate, status } = req.body;

    const existing = await Batch.findOne({ code: code.toUpperCase().trim() });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: `Batch code ${code.toUpperCase()} is already in use.`,
      });
    }

    const batch = await Batch.create({
      name,
      code: code.toUpperCase().trim(),
      course,
      teacher,
      students: students || [],
      room: room || 'Lab 1',
      maxCapacity: maxCapacity || 30,
      startDate: startDate || new Date(),
      endDate,
      status: status || 'active',
    });

    // Add batch to enrolled students' assignedBatches
    if (students && students.length > 0) {
      await User.updateMany(
        { _id: { $in: students } },
        { $addToSet: { assignedBatches: batch._id, assignedCourses: course } }
      );
    }

    const populated = await Batch.findById(batch._id)
      .populate('course', 'name code color')
      .populate('teacher', 'name email avatar')
      .populate('students', 'name email rollNumber');

    res.status(201).json({
      success: true,
      message: 'Batch created successfully.',
      batch: populated,
    });
  } catch (err) {
    next(err);
  }
};

export const updateBatch = async (req, res, next) => {
  try {
    const { name, code, course, teacher, students, room, maxCapacity, startDate, endDate, status } = req.body;

    const batch = await Batch.findById(req.params.id);
    if (!batch) {
      return res.status(404).json({ success: false, message: 'Batch not found' });
    }

    if (code && code.toUpperCase().trim() !== batch.code) {
      const duplicate = await Batch.findOne({
        code: code.toUpperCase().trim(),
        _id: { $ne: batch._id },
      });
      if (duplicate) {
        return res.status(400).json({
          success: false,
          message: `Batch code ${code.toUpperCase()} is already in use.`,
        });
      }
      batch.code = code.toUpperCase().trim();
    }

    if (name) batch.name = name;
    if (course) batch.course = course;
    if (teacher) batch.teacher = teacher;
    if (room) batch.room = room;
    if (maxCapacity) batch.maxCapacity = maxCapacity;
    if (startDate) batch.startDate = startDate;
    if (endDate !== undefined) batch.endDate = endDate;
    if (status) batch.status = status;

    if (students !== undefined) {
      const oldStudents = batch.students.map((s) => s.toString());
      const newStudents = students.map((s) => s.toString());

      const removed = oldStudents.filter((s) => !newStudents.includes(s));
      const added = newStudents.filter((s) => !oldStudents.includes(s));

      if (removed.length > 0) {
        await User.updateMany(
          { _id: { $in: removed } },
          { $pull: { assignedBatches: batch._id } }
        );
      }
      if (added.length > 0) {
        await User.updateMany(
          { _id: { $in: added } },
          { $addToSet: { assignedBatches: batch._id, assignedCourses: batch.course } }
        );
      }
      batch.students = students;
    }

    await batch.save();

    const populated = await Batch.findById(batch._id)
      .populate('course', 'name code color')
      .populate('teacher', 'name email avatar')
      .populate('students', 'name email rollNumber');

    res.json({
      success: true,
      message: 'Batch updated successfully.',
      batch: populated,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteBatch = async (req, res, next) => {
  try {
    const batch = await Batch.findById(req.params.id);
    if (!batch) {
      return res.status(404).json({ success: false, message: 'Batch not found' });
    }

    await User.updateMany(
      { assignedBatches: batch._id },
      { $pull: { assignedBatches: batch._id } }
    );

    await Batch.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Batch deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
};

