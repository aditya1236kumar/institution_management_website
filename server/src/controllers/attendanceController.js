import Attendance from '../models/Attendance.js';
import Batch from '../models/Batch.js';
import User from '../models/User.js';

// Teacher / Admin: Mark attendance for a batch on a date
export const markAttendance = async (req, res, next) => {
  try {
    const { batchId, date, records, topicCovered, slotId } = req.body;

    const batch = await Batch.findById(batchId).populate('course');
    if (!batch) {
      return res.status(404).json({ success: false, message: 'Batch not found' });
    }

    const attendanceDate = new Date(date);
    attendanceDate.setHours(0, 0, 0, 0);

    // Upsert attendance document for batch + date
    let attendance = await Attendance.findOne({
      batch: batchId,
      date: attendanceDate,
    });

    if (attendance) {
      attendance.records = records;
      attendance.topicCovered = topicCovered || attendance.topicCovered;
      if (slotId) attendance.slot = slotId;
      attendance.teacher = req.user._id;
      await attendance.save();
    } else {
      attendance = await Attendance.create({
        date: attendanceDate,
        course: batch.course._id,
        batch: batchId,
        slot: slotId || null,
        teacher: req.user._id,
        records,
        topicCovered: topicCovered || '',
      });
    }

    const populated = await Attendance.findById(attendance._id)
      .populate('course', 'name code')
      .populate('batch', 'name code')
      .populate('records.student', 'name email rollNumber');

    res.json({
      success: true,
      message: 'Attendance saved successfully.',
      attendance: populated,
    });
  } catch (err) {
    next(err);
  }
};

// Teacher / Admin: Get attendance by batch and date
export const getBatchAttendance = async (req, res, next) => {
  try {
    const { batchId } = req.params;
    const filter = { batch: batchId };

    if (req.query.date) {
      const d = new Date(req.query.date);
      d.setHours(0, 0, 0, 0);
      filter.date = d;
    }

    const records = await Attendance.find(filter)
      .populate('course', 'name code color')
      .populate('batch', 'name code')
      .populate('teacher', 'name email')
      .populate('records.student', 'name email rollNumber')
      .sort({ date: -1 });

    res.json({
      success: true,
      count: records.length,
      records,
    });
  } catch (err) {
    next(err);
  }
};

// Student: Get their personal attendance summary across all their enrolled courses & batches
export const getStudentAttendance = async (req, res, next) => {
  try {
    const studentId = req.user._id;

    const attendances = await Attendance.find({
      'records.student': studentId,
    })
      .populate('course', 'name code color')
      .populate('batch', 'name code')
      .populate('teacher', 'name')
      .sort({ date: -1 });

    let totalClasses = attendances.length;
    let presentCount = 0;
    let lateCount = 0;
    let absentCount = 0;

    const history = attendances.map((att) => {
      const myRecord = att.records.find((r) => r.student.toString() === studentId.toString());
      const status = myRecord ? myRecord.status : 'absent';

      if (status === 'present') presentCount++;
      else if (status === 'late') lateCount++;
      else absentCount++;

      return {
        _id: att._id,
        date: att.date,
        course: att.course,
        batch: att.batch,
        teacher: att.teacher,
        topicCovered: att.topicCovered,
        status,
        remark: myRecord?.remark || '',
      };
    });

    const percentage = totalClasses > 0 ? Math.round(((presentCount + lateCount * 0.5) / totalClasses) * 100) : 100;

    res.json({
      success: true,
      stats: {
        totalClasses,
        presentCount,
        lateCount,
        absentCount,
        percentage,
      },
      history,
    });
  } catch (err) {
    next(err);
  }
};

