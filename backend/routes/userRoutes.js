const express = require("express");
const router = express.Router();
const { getProfile, updateProfile, changePassword, saveLocation } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.get("/profile", protect, getProfile);
router.put("/profile", protect, upload.single("avatar"), updateProfile);
router.put("/change-password", protect, changePassword);
router.put("/location", protect, saveLocation);

module.exports = router;