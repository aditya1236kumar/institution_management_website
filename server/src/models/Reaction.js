import mongoose from 'mongoose';

const reactionSchema = new mongoose.Schema(
  {
    slot: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TimetableSlot',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['acknowledge', 'like', 'doubt', 'comment'],
      required: true,
    },
    comment: {
      type: String,
      default: '',
    },
    isResolved: {
      type: Boolean,
      default: false,
    },
    reply: {
      text: { type: String, default: '' },
      repliedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      repliedAt: { type: Date },
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Reaction', reactionSchema);

