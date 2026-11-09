import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'kumar_coaching_secret_key_2025', {
    expiresIn: '7d',
  });
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password.',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() })
      .populate('assignedCourses', 'name code color')
      .populate('assignedBatches', 'name code room');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'This account has been deactivated. Please contact the administrator.',
      });
    }

    const token = generateToken(user._id);

    const userData = {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      avatar: user.avatar,
      qualification: user.qualification,
      experience: user.experience,
      rollNumber: user.rollNumber,
      assignedCourses: user.assignedCourses,
      assignedBatches: user.assignedBatches,
    };

    res.json({
      success: true,
      message: `Welcome back, ${user.name}!`,
      token,
      user: userData,
    });
  } catch (err) {
    next(err);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
      .populate('assignedCourses', 'name code color duration fee')
      .populate('assignedBatches', 'name code room startDate endDate');

    res.json({
      success: true,
      user,
    });
  } catch (err) {
    next(err);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const { phone, avatar, qualification, experience } = req.body;
    const user = await User.findById(req.user._id);

    if (phone !== undefined) user.phone = phone;
    if (avatar !== undefined) user.avatar = avatar;
    if (qualification !== undefined && user.role === 'teacher') user.qualification = qualification;
    if (experience !== undefined && user.role === 'teacher') user.experience = experience;

    await user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully.',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        avatar: user.avatar,
        qualification: user.qualification,
        experience: user.experience,
      },
    });
  } catch (err) {
    next(err);
  }
};

