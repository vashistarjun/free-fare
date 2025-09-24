const express = require("express");
const { register, login, getMe,updateMe,getAllUsers,toggleBan,deleteUser } = require("../controllers/authController");const { protect, adminOnly } = require("../middlewares/authMiddleware");
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);
router.put("/me", protect, updateMe);
router.get("/all", protect, adminOnly, getAllUsers);
router.put("/:id/ban", protect, adminOnly, toggleBan);
router.delete("/:id", protect, adminOnly, deleteUser);

module.exports = router;
