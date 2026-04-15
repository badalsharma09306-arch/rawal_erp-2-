const User = require('../models/User');
const bcrypt = require('bcryptjs');

// Create user (Teacher or Student)
const createUser = async (req, res) => {
  const { name, email, password, role, rollNumber, className } = req.body;
  try {
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const userObj = { name, email, password: hashedPassword, role };
    if (role === 'Student') {
      userObj.rollNumber = rollNumber;
      userObj.className = className;
    }

    const user = await User.create(userObj);
    res.status(201).json({ message: 'User created successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: 'Admin' } }).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createUser, getUsers, deleteUser };
