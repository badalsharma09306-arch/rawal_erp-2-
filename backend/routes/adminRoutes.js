const express = require('express');
const router = express.Router();
const { createUser, getUsers, deleteUser } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/user', protect, admin, createUser);
router.get('/users', protect, admin, getUsers);
router.delete('/user/:id', protect, admin, deleteUser);

module.exports = router;
