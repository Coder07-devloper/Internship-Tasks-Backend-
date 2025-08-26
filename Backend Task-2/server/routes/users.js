const express = require('express');
const User = require('../models/User');
const Event = require('../models/Event');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/users
// @desc    Get all users (admin only)
// @access  Private (admin)
router.get('/', adminAuth, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/my-events
// @desc    Get current user's events (organized and registered)
// @access  Private
router.get('/my-events', auth, async (req, res) => {
  try {
    const organizedEvents = await Event.find({ organizer: req.user._id })
      .populate('organizer', 'name email')
      .sort({ date: 1 });

    const registeredEvents = await Event.find({
      registeredUsers: req.user._id,
      organizer: { $ne: req.user._id }
    })
      .populate('organizer', 'name email')
      .sort({ date: 1 });

    res.json({
      organized: organizedEvents,
      registered: registeredEvents
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/users/:id/role
// @desc    Update user role (admin only)
// @access  Private (admin)
router.put('/:id/role', [
  adminAuth,
  async (req, res) => {
    try {
      const { role } = req.body;

      if (!['user', 'admin'].includes(role)) {
        return res.status(400).json({ message: 'Invalid role' });
      }

      const user = await User.findByIdAndUpdate(
        req.params.id,
        { role },
        { new: true }
      ).select('-password');

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json(user);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server error' });
    }
  }
]);

// @route   DELETE /api/users/:id
// @desc    Delete user (admin only)
// @access  Private (admin)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete user's events
    await Event.deleteMany({ organizer: user._id });

    // Remove user from all event registrations
    await Event.updateMany(
      { registeredUsers: user._id },
      { $pull: { registeredUsers: user._id } }
    );

    await user.remove();
    res.json({ message: 'User removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
