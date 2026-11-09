import User from '../models/User.js';
import Batch from '../models/Batch.js';
import Course from '../models/Course.js';

// =================== STUDENTS =================== //

export const getStudents = async (req, res, next) => {
  try {
    const students = await User.find({ role: 'student' })
      .select('-password')
      .populate('assignedCourses', 'name code color fee')
      .populate('assignedBatches', 'name code room status')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: students.length,
      students,
    });
  } catch (err) {
    next(err);
  }
};

export const createStudent = async (req, res, next) => {
  try {
    const { name, email, password, phone, rollNumber, assignedCourses, assignedBatches } = req.body;

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'A user with this email address already exists.',
      });
    }

    const student = await User.create({
      name,
      email: email.toLowerCase().trim(),
      password: password || 'student123',
      role: 'student',
      phone: phone || '',
      rollNumber: rollNumber || `STU-${Date.now().toString().slice(-4)}`,
      assignedCourses: assignedCourses || [],
      assignedBatches: assignedBatches || [],
    });

    // Update batch student list if assignedBatches provided
    if (assignedBatches && assignedBatches.length > 0) {
      await Batch.updateMany(
        { _id: { $in: assignedBatches } },
        { $addToSet: { students: student._id } }
      );
    }

    const populated = await User.findById(student._id)
      .select('-password')
      .populate('assignedCourses', 'name code color')
      .populate('assignedBatches', 'name code room');

    res.status(201).json({
      success: true,
      message: 'Student created successfully.',
      student: populated,
    });
  } catch (err) {
    next(err);
  }
};

export const updateStudent = async (req, res, next) => {
  try {
    const { name, email, phone, rollNumber, assignedCourses, assignedBatches, password, isActive } = req.body;

    const student = await User.findOne({ _id: req.params.id, role: 'student' });
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    if (email && email.toLowerCase().trim() !== student.email) {
      const duplicate = await User.findOne({
        email: email.toLowerCase().trim(),
        _id: { $ne: student._id },
      });
      if (duplicate) {
        return res.status(400).json({ success: false, message: 'Email is already in use.' });
      }
      student.email = email.toLowerCase().trim();
    }

    if (name) student.name = name;
    if (phone !== undefined) student.phone = phone;
    if (rollNumber) student.rollNumber = rollNumber;
    if (isActive !== undefined) student.isActive = isActive;
    if (password) student.password = password; // pre-save will hash

    // Handle batch assignment changes
    if (assignedBatches !== undefined) {
      const oldBatches = student.assignedBatches.map((b) => b.toString());
      const newBatches = assignedBatches.map((b) => b.toString());

      const removedBatches = oldBatches.filter((b) => !newBatches.includes(b));
      const addedBatches = newBatches.filter((b) => !oldBatches.includes(b));

      if (removedBatches.length > 0) {
        await Batch.updateMany(
          { _id: { $in: removedBatches } },
          { $pull: { students: student._id } }
        );
      }
      if (addedBatches.length > 0) {
        await Batch.updateMany(
          { _id: { $in: addedBatches } },
          { $addToSet: { students: student._id } }
        );
      }

      student.assignedBatches = assignedBatches;
    }

    if (assignedCourses !== undefined) {
      student.assignedCourses = assignedCourses;
    }

    await student.save();

    const populated = await User.findById(student._id)
      .select('-password')
      .populate('assignedCourses', 'name code color')
      .populate('assignedBatches', 'name code room');

    res.json({
      success: true,
      message: 'Student updated successfully.',
      student: populated,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteStudent = async (req, res, next) => {
  try {
    const student = await User.findOne({ _id: req.params.id, role: 'student' });
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    // Remove from batches
    await Batch.updateMany(
      { students: student._id },
      { $pull: { students: student._id } }
    );

    await User.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Student removed successfully.',
    });
  } catch (err) {
    next(err);
  }
};

// =================== TEACHERS =================== //

export const getTeachers = async (req, res, next) => {
  try {
    const teachers = await User.find({ role: 'teacher' })
      .select('-password')
      .populate('assignedCourses', 'name code color')
      .sort({ createdAt: -1 });

    // Include active batches per teacher
    const enriched = await Promise.all(
      teachers.map(async (t) => {
        const batches = await Batch.find({ teacher: t._id, status: 'active' })
          .populate('course', 'name code color');
        return {
          ...t.toObject(),
          batches,
        };
      })
    );

    res.json({
      success: true,
      count: enriched.length,
      teachers: enriched,
    });
  } catch (err) {
    next(err);
  }
};

export const createTeacher = async (req, res, next) => {
  try {
    const { name, email, password, phone, qualification, experience, assignedCourses } = req.body;

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'A user with this email address already exists.',
      });
    }

    const teacher = await User.create({
      name,
      email: email.toLowerCase().trim(),
      password: password || 'teacher123',
      role: 'teacher',
      phone: phone || '',
      qualification: qualification || 'M.Tech / B.Tech Computer Science',
      experience: experience || '5+ Years Teaching Experience',
      assignedCourses: assignedCourses || [],
    });

    const populated = await User.findById(teacher._id)
      .select('-password')
      .populate('assignedCourses', 'name code color');

    res.status(201).json({
      success: true,
      message: 'Teacher created successfully.',
      teacher: populated,
    });
  } catch (err) {
    next(err);
  }
};

export const updateTeacher = async (req, res, next) => {
  try {
    const { name, email, phone, qualification, experience, assignedCourses, password, isActive } = req.body;

    const teacher = await User.findOne({ _id: req.params.id, role: 'teacher' });
    if (!teacher) {
      return res.status(404).json({ success: false, message: 'Teacher not found' });
    }

    if (email && email.toLowerCase().trim() !== teacher.email) {
      const duplicate = await User.findOne({
        email: email.toLowerCase().trim(),
        _id: { $ne: teacher._id },
      });
      if (duplicate) {
        return res.status(400).json({ success: false, message: 'Email is already in use.' });
      }
      teacher.email = email.toLowerCase().trim();
    }

    if (name) teacher.name = name;
    if (phone !== undefined) teacher.phone = phone;
    if (qualification) teacher.qualification = qualification;
    if (experience) teacher.experience = experience;
    if (assignedCourses !== undefined) teacher.assignedCourses = assignedCourses;
    if (isActive !== undefined) teacher.isActive = isActive;
    if (password) teacher.password = password;

    await teacher.save();

    const populated = await User.findById(teacher._id)
      .select('-password')
      .populate('assignedCourses', 'name code color');

    res.json({
      success: true,
      message: 'Teacher updated successfully.',
      teacher: populated,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteTeacher = async (req, res, next) => {
  try {
    const teacher = await User.findOne({ _id: req.params.id, role: 'teacher' });
    if (!teacher) {
      return res.status(404).json({ success: false, message: 'Teacher not found' });
    }

    // Check if teacher has active batches
    const activeBatches = await Batch.countDocuments({ teacher: teacher._id, status: 'active' });
    if (activeBatches > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete teacher assigned to ${activeBatches} active batch(es). Reassign batches first.`,
      });
    }

    await User.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Teacher removed successfully.',
    });
  } catch (err) {
    next(err);
  }
};

// =================== TEACHER SPECIFIC =================== //

export const getTeacherStudents = async (req, res, next) => {
  try {
    const teacherId = req.user._id;

    // Get batches taught by this teacher
    const batches = await Batch.find({ teacher: teacherId })
      .populate('course', 'name code color')
      .populate('students', 'name email phone rollNumber assignedCourses');

    res.json({
      success: true,
      batches,
    });
  } catch (err) {
    next(err);
  }
};

