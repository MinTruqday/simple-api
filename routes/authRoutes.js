const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Register Route
router.post('/register', authController.registerUser);

// Login Route
router.post('/login', authController.loginUser);

// Logout Route
router.post('/logout', authController.logoutUser);

// Profile Route (Protected)
router.get('/profile', authController.profile);

module.exports = router;
