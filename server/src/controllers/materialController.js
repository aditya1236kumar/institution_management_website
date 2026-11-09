import Material from '../models/Material.js';
import User from '../models/User.js';

export const getMaterials = async (req, res, next) => {
  try {
    const filter = {};

    if (req.user.role === 'student') {
      const user = await User.findById(req.user._id);
      filter.course = { $in: user.assignedCourses || [] };
    } else if (req.user.role === 'teacher') {
      // Teacher can see all materials in their assigned courses or created by them
      const user = await User.findById(req.user._id);
      filter.$or = [
        { author: req.user._id },
        { course: { $in: user.assignedCourses || [] } },
      ];
    }

    if (req.query.course) filter.course = req.query.course;
    if (req.query.batch) filter.batch = req.query.batch;
    if (req.query.type) filter.type = req.query.type;

    const materials = await Material.find(filter)
      .populate('course', 'name code color')
      .populate('batch', 'name code')
      .populate('author', 'name email avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: materials.length,
      materials,
    });
  } catch (err) {
    next(err);
  }
};

export const createMaterial = async (req, res, next) => {
  try {
    const { title, description, type, course, batch, resourceLink, fileData, dueDate } = req.body;

    const material = await Material.create({
      title,
      description: description || '',
      type: type || 'note',
      course,
      batch: batch || null,
      author: req.user._id,
      resourceLink: resourceLink || '',
      fileData: fileData || '',
      dueDate: dueDate || null,
    });

    const populated = await Material.findById(material._id)
      .populate('course', 'name code color')
      .populate('batch', 'name code')
      .populate('author', 'name email');

    res.status(201).json({
      success: true,
      message: `${type === 'assignment' ? 'Assignment' : 'Material'} uploaded successfully.`,
      material: populated,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteMaterial = async (req, res, next) => {
  try {
    const material = await Material.findById(req.params.id);
    if (!material) {
      return res.status(404).json({ success: false, message: 'Material not found' });
    }

    // Only author or admin can delete
    if (req.user.role !== 'admin' && material.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this resource.',
      });
    }

    await Material.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Resource deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
};

