const express = require("express");
const router = express.Router();
const { getItems, getItem, createItem, updateItem, deleteItem } = require("../controllers/itemController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.route("/")
  .get(protect, getItems)
  .post(protect, upload.single("image"), createItem);

router.route("/:id")
  .get(protect, getItem)
  .put(protect, upload.single("image"), updateItem)
  .delete(protect, deleteItem);

module.exports = router;