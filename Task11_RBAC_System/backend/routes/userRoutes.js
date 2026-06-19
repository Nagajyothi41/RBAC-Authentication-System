const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getProfile,
  getUsers,
  updateUser,
  deleteUser
} = require("../controllers/userController");

// Profile
router.get(
  "/profile",
  authMiddleware,
  getProfile
);

// Admin Only - Get All Users
router.get(
  "/all",
  authMiddleware,
  roleMiddleware(1),
  getUsers
);

// Admin Only - Update User
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(1),
  updateUser
);

// Admin Only - Delete User
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(1),
  deleteUser
);

module.exports = router;