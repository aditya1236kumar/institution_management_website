import mongoose from 'mongoose';

const syllabusModuleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  topics: [
    {
      type: String,
      required: true,
    },
  ],
  durationHours: {
    type: Number,
    default: 8,
  },
});

const courseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    duration: {
      type: String,
      required: true,
    },
    fee: {
      type: Number,
      required: true,
      min: 0,
    },
    color: {
      type: String,
      default: '#2563EB',
    },
    badge: {
      type: String,
      default: 'Popular',
    },
    level: {
      type: String,
      default: 'Beginner to Advanced',
    },
    syllabus: [syllabusModuleSchema],
    prerequisites: {
      type: String,
      default: 'None. Basic computer literacy.',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Course', courseSchema);
