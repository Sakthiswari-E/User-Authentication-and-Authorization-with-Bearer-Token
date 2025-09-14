// const express = require('express');
// const router = express.Router();
// const auth = require('../middleware/authMiddleware');
// const userController = require('../controllers/userController');

// /**
//  * @route GET /api/user/me
//  * @desc Get logged-in user's info (protected)
//  * @header Authorization: Bearer <token>
//  */
// router.get('/me', auth, userController.getMe);

// module.exports = router;




const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");
const userController = require("../controllers/userController");

/**
 * @route GET /api/user/me
 * @desc Get logged-in user's info (protected)
 */
router.get("/me", auth, userController.getMe);

/**
 * @route GET /api/user/profile
 * @desc Another protected route for users
 */
router.get("/profile", auth, (req, res) => {
  res.json({ message: `Hello ${req.user.username}, here is your profile.` });
});

/**
 * @route GET /api/user/admin/users
 * @desc Admin-only route
 */
router.get("/admin/users", auth, authorizeRole("admin"), (req, res) => {
  res.json({ message: `Hello Admin ${req.user.username}, here are all users.` });
});

module.exports = router;
