const User = require("../models/User");

// @route   GET /api/users/profile
const getProfile = async (req, res) => {
  res.json({ success: true, user: req.user });
};

// @route   PUT /api/users/profile
const updateProfile = async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;
    const avatar = req.file ? `/uploads/${req.file.filename}` : req.user.avatar;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, email, avatar, phone, address },
      { new: true, runValidators: true }
    );

    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @route   PUT /api/users/location
const saveLocation = async (req, res) => {
  try {
    const { lat, lng, address } = req.body;
    if (!lat || !lng) return res.status(400).json({ success: false, message: "lat and lng are required" });

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { location: { lat, lng, address: address || "" } },
      { new: true }
    );

    res.json({ success: true, message: "Location saved", location: user.location });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @route   PUT /api/users/change-password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select("+password");

    if (!(await user.matchPassword(currentPassword))) {
      return res.status(401).json({ success: false, message: "Current password is incorrect" });
    }

    user.password = newPassword;
    await user.save();

    res.json({ success: true, message: "Password updated successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getProfile, updateProfile, changePassword, saveLocation };