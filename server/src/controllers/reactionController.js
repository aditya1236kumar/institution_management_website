import Reaction from '../models/Reaction.js';
import TimetableSlot from '../models/TimetableSlot.js';

export const getSlotReactions = async (req, res, next) => {
  try {
    const { slotId } = req.params;

    const reactions = await Reaction.find({ slot: slotId })
      .populate('user', 'name email role avatar rollNumber')
      .populate('reply.repliedBy', 'name role')
      .sort({ createdAt: -1 });

    const summary = {
      acknowledgements: reactions.filter((r) => r.type === 'acknowledge').length,
      likes: reactions.filter((r) => r.type === 'like').length,
      doubts: reactions.filter((r) => r.type === 'doubt' || r.type === 'comment'),
    };

    res.json({
      success: true,
      summary,
      reactions,
    });
  } catch (err) {
    next(err);
  }
};

export const createReaction = async (req, res, next) => {
  try {
    const { slotId } = req.params;
    const { type, comment } = req.body;

    const slot = await TimetableSlot.findById(slotId);
    if (!slot) {
      return res.status(404).json({ success: false, message: 'Slot not found' });
    }

    // For like or acknowledge, toggle or update if user already reacted
    let reaction;
    if (type === 'acknowledge' || type === 'like') {
      const existing = await Reaction.findOne({
        slot: slotId,
        user: req.user._id,
        type,
      });

      if (existing) {
        await Reaction.findByIdAndDelete(existing._id);
        return res.json({
          success: true,
          message: `Removed ${type} reaction.`,
          removed: true,
        });
      }
    }

    reaction = await Reaction.create({
      slot: slotId,
      user: req.user._id,
      type,
      comment: comment || '',
    });

    const populated = await Reaction.findById(reaction._id).populate('user', 'name email role avatar');

    res.status(201).json({
      success: true,
      message: 'Reaction recorded successfully.',
      reaction: populated,
    });
  } catch (err) {
    next(err);
  }
};

export const replyToReaction = async (req, res, next) => {
  try {
    const { reactionId } = req.params;
    const { replyText, resolve } = req.body;

    const reaction = await Reaction.findById(reactionId);
    if (!reaction) {
      return res.status(404).json({ success: false, message: 'Reaction not found' });
    }

    reaction.reply = {
      text: replyText,
      repliedBy: req.user._id,
      repliedAt: new Date(),
    };

    if (resolve !== undefined) {
      reaction.isResolved = resolve;
    }

    await reaction.save();

    const populated = await Reaction.findById(reaction._id)
      .populate('user', 'name email role avatar')
      .populate('reply.repliedBy', 'name role');

    res.json({
      success: true,
      message: 'Reply saved.',
      reaction: populated,
    });
  } catch (err) {
    next(err);
  }
};

