const router = require("express").Router();

const { getCurrentUser, updateUser } = require("../controllers/users");

const auth = require("../middlewares/auth");

const { validateUserUpdate } = require("../middlewares/validation");

// Get current user's profile
router.get("/me", auth, getCurrentUser);

// Update current user's profile
router.patch("/me", auth, validateUserUpdate, updateUser);

module.exports = router;
