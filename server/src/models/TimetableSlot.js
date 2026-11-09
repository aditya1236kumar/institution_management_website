import mongoose from 'mongoose';

const timetableSlotSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    batch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Batch',
      required: true,
    },
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    slotType: {
      type: String,
      enum: ['recurring', 'one-time'],
      default: 'recurring',
    },
    dayOfWeek: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      required: function () {
        return this.slotType === 'recurring';
      },
    },
    specificDate: {
      type: Date,
      required: function () {
        return this.slotType === 'one-time';
      },
    },
    startTime: {
      type: String,
      required: true, // "HH:MM" e.g. "09:00"
    },
    endTime: {
      type: String,
      required: true, // "HH:MM" e.g. "10:30"
    },
    locationType: {
      type: String,
      enum: ['room', 'online'],
      default: 'room',
    },
    room: {
      type: String,
      default: 'Lab 1',
    },
    onlineLink: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['active', 'cancelled', 'rescheduled'],
      default: 'active',
    },
    teacherReaction: {
      status: {
        type: String,
        enum: ['pending', 'accepted', 'change_requested', 'unavailable'],
        default: 'pending',
      },
      comment: {
        type: String,
        default: '',
      },
      requestedChange: {
        preferredTime: { type: String, default: '' },
        preferredDay: { type: String, default: '' },
        reason: { type: String, default: '' },
      },
      adminResponse: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
      },
      adminComment: {
        type: String,
        default: '',
      },
      updatedAt: {
        type: Date,
      },
    },
    notes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('TimetableSlot', timetableSlotSchema);

