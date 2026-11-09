import Announcement from '../models/Announcement.js';

export const getAnnouncements = async (req, res, next) => {
  try {
    const role = req.user ? req.user.role : 'all';
    const filter = { isActive: true };

    if (role === 'teacher') {
      filter.targetRole = { $in: ['all', 'teacher'] };
    } else if (role === 'student') {
      filter.targetRole = { $in: ['all', 'student'] };
    } // admin sees all

    const announcements = await Announcement.find(filter)
      .populate('author', 'name email role')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: announcements.length,
      announcements,
    });
  } catch (err) {
    next(err);
  }
};

export const createAnnouncement = async (req, res, next) => {
  try {
    const { title, content, targetRole, priority, category } = req.body;

    const announcement = await Announcement.create({
      title,
      content,
      targetRole: targetRole || 'all',
      priority: priority || 'normal',
      category: category || 'General',
      author: req.user._id,
    });

    const populated = await Announcement.findById(announcement._id).populate('author', 'name role');

    res.status(201).json({
      success: true,
      message: 'Announcement posted successfully.',
      announcement: populated,
    });
  } catch (err) {
    next(err);
  }
};

export const updateAnnouncement = async (req, res, next) => {
  try {
    const { title, content, targetRole, priority, category, isActive } = req.body;

    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ success: false, message: 'Announcement not found' });
    }

    if (title) announcement.title = title;
    if (content) announcement.content = content;
    if (targetRole) announcement.targetRole = targetRole;
    if (priority) announcement.priority = priority;
    if (category) announcement.category = category;
    if (isActive !== undefined) announcement.isActive = isActive;

    await announcement.save();

    res.json({
      success: true,
      message: 'Announcement updated successfully.',
      announcement,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteAnnouncement = async (req, res, next) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ success: false, message: 'Announcement not found' });
    }

    await Announcement.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Announcement deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
};

