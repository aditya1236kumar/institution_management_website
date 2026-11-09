import TimetableSlot from '../models/TimetableSlot.js';
import Batch from '../models/Batch.js';
import Course from '../models/Course.js';
import User from '../models/User.js';

// Helper: check time overlap in HH:MM format
const timesOverlap = (startA, endA, startB, endB) => {
  return startA < endB && endA > startB;
};

// Helper: check if two slot days collide
const daysCollide = (slotA, slotB) => {
  const getDayName = (date) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[new Date(date).getDay()];
  };

  if (slotA.slotType === 'recurring' && slotB.slotType === 'recurring') {
    return slotA.dayOfWeek === slotB.dayOfWeek;
  }

  if (slotA.slotType === 'one-time' && slotB.slotType === 'one-time') {
    const dateA = new Date(slotA.specificDate).toISOString().slice(0, 10);
    const dateB = new Date(slotB.specificDate).toISOString().slice(0, 10);
    return dateA === dateB;
  }

  // One recurring, one one-time
  const recurring = slotA.slotType === 'recurring' ? slotA : slotB;
  const oneTime = slotA.slotType === 'one-time' ? slotA : slotB;
  const oneTimeDay = getDayName(oneTime.specificDate);

  return recurring.dayOfWeek === oneTimeDay;
};

// Check for conflicts
export const checkConflict = async (candidate, excludeId = null) => {
  const query = { status: { $ne: 'cancelled' } };
  if (excludeId) {
    query._id = { $ne: excludeId };
  }

  const existingSlots = await TimetableSlot.find(query)
    .populate('teacher', 'name')
    .populate('course', 'name code')
    .populate('batch', 'name');

  for (const existing of existingSlots) {
    if (daysCollide(candidate, existing)) {
      if (timesOverlap(candidate.startTime, candidate.endTime, existing.startTime, existing.endTime)) {
        // Check teacher clash
        if (existing.teacher && candidate.teacher && existing.teacher._id.toString() === candidate.teacher.toString()) {
          return {
            hasConflict: true,
            type: 'teacher',
            message: `Teacher ${existing.teacher.name} is already booked for ${existing.course?.name || 'Class'} (${existing.batch?.name || ''}) from ${existing.startTime} to ${existing.endTime}.`,
            conflictingSlot: existing,
          };
        }

        // Check room clash (only if both are in-person room bookings)
        if (
          candidate.locationType === 'room' &&
          existing.locationType === 'room' &&
          candidate.room &&
          existing.room &&
          candidate.room.trim().toLowerCase() === existing.room.trim().toLowerCase()
        ) {
          return {
            hasConflict: true,
            type: 'room',
            message: `Room "${candidate.room}" is already booked for ${existing.course?.name || 'Class'} (${existing.batch?.name || ''}) from ${existing.startTime} to ${existing.endTime}.`,
            conflictingSlot: existing,
          };
        }
      }
    }
  }

  return { hasConflict: false };
};

// GET /api/timetable
export const getSlots = async (req, res, next) => {
  try {
    const filter = { status: { $ne: 'cancelled' } };

    // Role-based filtering
    if (req.user.role === 'teacher') {
      filter.teacher = req.user._id;
    } else if (req.user.role === 'student') {
      // Find batches student is enrolled in
      const user = await User.findById(req.user._id);
      const studentBatchIds = user.assignedBatches || [];
      filter.batch = { $in: studentBatchIds };
    }

    // Optional query overrides
    if (req.query.course) filter.course = req.query.course;
    if (req.query.batch) filter.batch = req.query.batch;
    if (req.query.teacher && req.user.role === 'admin') filter.teacher = req.query.teacher;
    if (req.query.dayOfWeek) filter.dayOfWeek = req.query.dayOfWeek;
    if (req.query.slotType) filter.slotType = req.query.slotType;

    const slots = await TimetableSlot.find(filter)
      .populate('course', 'name code color fee duration')
      .populate('batch', 'name code room students')
      .populate('teacher', 'name email avatar phone')
      .sort({ startTime: 1 });

    res.json({
      success: true,
      count: slots.length,
      slots,
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/timetable (Admin creates slot with conflict detection)
export const createSlot = async (req, res, next) => {
  try {
    const {
      course,
      batch,
      teacher,
      slotType,
      dayOfWeek,
      specificDate,
      startTime,
      endTime,
      locationType,
      room,
      onlineLink,
      notes,
      ignoreConflict,
    } = req.body;

    const candidate = {
      course,
      batch,
      teacher,
      slotType: slotType || 'recurring',
      dayOfWeek,
      specificDate,
      startTime,
      endTime,
      locationType: locationType || 'room',
      room: room || 'Lab 1',
    };

    if (!ignoreConflict) {
      const conflict = await checkConflict(candidate);
      if (conflict.hasConflict) {
        return res.status(409).json({
          success: false,
          conflict: true,
          conflictType: conflict.type,
          message: conflict.message,
          conflictingSlot: conflict.conflictingSlot,
        });
      }
    }

    const slot = await TimetableSlot.create({
      course,
      batch,
      teacher,
      slotType: slotType || 'recurring',
      dayOfWeek,
      specificDate: specificDate || null,
      startTime,
      endTime,
      locationType: locationType || 'room',
      room: room || 'Lab 1',
      onlineLink: onlineLink || '',
      notes: notes || '',
    });

    const populated = await TimetableSlot.findById(slot._id)
      .populate('course', 'name code color')
      .populate('batch', 'name code room')
      .populate('teacher', 'name email avatar');

    res.status(201).json({
      success: true,
      message: 'Timetable slot created successfully.',
      slot: populated,
    });
  } catch (err) {
    next(err);
  }
};

// PUT /api/timetable/:id (Admin updates slot)
export const updateSlot = async (req, res, next) => {
  try {
    const slot = await TimetableSlot.findById(req.params.id);
    if (!slot) {
      return res.status(404).json({ success: false, message: 'Slot not found' });
    }

    const {
      course,
      batch,
      teacher,
      slotType,
      dayOfWeek,
      specificDate,
      startTime,
      endTime,
      locationType,
      room,
      onlineLink,
      notes,
      status,
      ignoreConflict,
    } = req.body;

    const candidate = {
      course: course || slot.course,
      batch: batch || slot.batch,
      teacher: teacher || slot.teacher,
      slotType: slotType || slot.slotType,
      dayOfWeek: dayOfWeek || slot.dayOfWeek,
      specificDate: specificDate || slot.specificDate,
      startTime: startTime || slot.startTime,
      endTime: endTime || slot.endTime,
      locationType: locationType || slot.locationType,
      room: room || slot.room,
    };

    if (!ignoreConflict && status !== 'cancelled') {
      const conflict = await checkConflict(candidate, slot._id);
      if (conflict.hasConflict) {
        return res.status(409).json({
          success: false,
          conflict: true,
          conflictType: conflict.type,
          message: conflict.message,
          conflictingSlot: conflict.conflictingSlot,
        });
      }
    }

    if (course) slot.course = course;
    if (batch) slot.batch = batch;
    if (teacher) slot.teacher = teacher;
    if (slotType) slot.slotType = slotType;
    if (dayOfWeek) slot.dayOfWeek = dayOfWeek;
    if (specificDate !== undefined) slot.specificDate = specificDate;
    if (startTime) slot.startTime = startTime;
    if (endTime) slot.endTime = endTime;
    if (locationType) slot.locationType = locationType;
    if (room !== undefined) slot.room = room;
    if (onlineLink !== undefined) slot.onlineLink = onlineLink;
    if (notes !== undefined) slot.notes = notes;
    if (status) slot.status = status;

    await slot.save();

    const populated = await TimetableSlot.findById(slot._id)
      .populate('course', 'name code color')
      .populate('batch', 'name code room')
      .populate('teacher', 'name email avatar');

    res.json({
      success: true,
      message: 'Timetable slot updated successfully.',
      slot: populated,
    });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/timetable/:id (Admin deletes slot)
export const deleteSlot = async (req, res, next) => {
  try {
    const slot = await TimetableSlot.findById(req.params.id);
    if (!slot) {
      return res.status(404).json({ success: false, message: 'Slot not found' });
    }

    await TimetableSlot.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Timetable slot deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/timetable/:id/react (Teacher reaction: Accept, Request change, Unavailable)
export const reactToSlot = async (req, res, next) => {
  try {
    const { status, comment, requestedChange } = req.body;
    const slot = await TimetableSlot.findById(req.params.id);

    if (!slot) {
      return res.status(404).json({ success: false, message: 'Slot not found' });
    }

    // Ensure only the assigned teacher (or admin) can submit teacher reaction
    if (req.user.role === 'teacher' && slot.teacher.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You can only react to slots assigned to you.',
      });
    }

    slot.teacherReaction = {
      status, // 'accepted' | 'change_requested' | 'unavailable'
      comment: comment || '',
      requestedChange: requestedChange || { preferredTime: '', preferredDay: '', reason: '' },
      adminResponse: status === 'change_requested' ? 'pending' : (status === 'accepted' ? 'approved' : 'pending'),
      adminComment: '',
      updatedAt: new Date(),
    };

    await slot.save();

    const populated = await TimetableSlot.findById(slot._id)
      .populate('course', 'name code color')
      .populate('batch', 'name code room')
      .populate('teacher', 'name email avatar');

    res.json({
      success: true,
      message: `Reaction recorded as "${status}". Admin will be notified.`,
      slot: populated,
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/timetable/:id/resolve-reaction (Admin approves or rejects change request)
export const resolveTeacherReaction = async (req, res, next) => {
  try {
    const { adminResponse, adminComment, newTime, newDay } = req.body;
    const slot = await TimetableSlot.findById(req.params.id);

    if (!slot) {
      return res.status(404).json({ success: false, message: 'Slot not found' });
    }

    slot.teacherReaction.adminResponse = adminResponse; // 'approved' | 'rejected'
    slot.teacherReaction.adminComment = adminComment || '';

    // If approved and new time/day provided, apply changes directly
    if (adminResponse === 'approved') {
      if (newTime) {
        const [start, end] = newTime.split('-');
        if (start && end) {
          slot.startTime = start.trim();
          slot.endTime = end.trim();
        }
      }
      if (newDay && slot.slotType === 'recurring') {
        slot.dayOfWeek = newDay;
      }
      slot.teacherReaction.status = 'accepted';
    }

    await slot.save();

    const populated = await TimetableSlot.findById(slot._id)
      .populate('course', 'name code color')
      .populate('batch', 'name code room')
      .populate('teacher', 'name email avatar');

    res.json({
      success: true,
      message: `Change request has been ${adminResponse}.`,
      slot: populated,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/timetable/conflicts/check (Check conflict without creating)
export const checkSlotConflict = async (req, res, next) => {
  try {
    const candidate = req.body;
    const conflict = await checkConflict(candidate, req.query.excludeId);
    res.json({ success: true, ...conflict });
  } catch (err) {
    next(err);
  }
};

