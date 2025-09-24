const express = require("express");
const { createItem, getItems,getNewArrivals, updateItemStatus,filterItems,getItem,getMyItems,updateItemDetails,deleteItem } = require("../controllers/itemController");
const { protect, adminOnly } = require("../middlewares/authMiddleware");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Item = require("../models/Item");
// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"), // create 'uploads' folder in root
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// Accept only images
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
  if (allowedTypes.includes(file.mimetype)) cb(null, true);
  else cb(new Error("Only JPEG, PNG, JPG are allowed"), false);
};

const upload = multer({ storage, fileFilter });

// Updated route
// routes/items.js
router.get("/pending", protect, adminOnly, async (req, res) => {
  try {
    const pendingItems = await Item.find({ status: "pending" }).populate("user", "name email");
    res.json(pendingItems);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/", protect, upload.array("images"), createItem);
router.get("/", getItems);
router.get("/filter", filterItems);
router.get("/new-arrivals", getNewArrivals);
router.get("/my", protect, getMyItems);
router.get("/:id", getItem);
router.put("/:id", protect, updateItemDetails);
router.delete("/:id", protect, deleteItem);
router.put("/:id/status", protect, adminOnly, updateItemStatus);

module.exports = router;
