const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed, role });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role||"user",
      token: generateToken(user._id, user.role),
    });
  } catch (err) {
    console.error(err);
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role),
    });
  } catch (err) {
    console.error(err);
    next(err);
  }
};

exports.getMe = async (req, res) => {
  res.json(req.user);
};

exports.updateMe =async (req, res) => {
    if (req.user.isBanned) {
    return res.status(403).json({ message: "Banned users cannot update profile" });
  }
  const { name, address, contact } = req.body;
  const updated = await User.findByIdAndUpdate(
    req.user._id,
    { name, address, contact },
    { new: true }
  );
  res.json(updated);
};

exports.getAllUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

exports.toggleBan = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new Error("User not found");
  if (user._id.toString() === req.user._id.toString()) {
    return res.status(400).json({ message: "You cannot ban yourself" });
  }
  user.isBanned = !user.isBanned;
  await user.save();
  res.json({ message: `User ${user.isBanned ? "banned" : "unbanned"}` });
};

exports.deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  if (user._id.toString() === req.user._id.toString()) {
    return res.status(400).json({ message: "You cannot delete yourself" });
  }

  await user.deleteOne();
  res.json({ message: "User deleted successfully" });
};
