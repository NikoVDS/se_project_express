const router = require("express").Router();
const { getCurrentUser, updateUser } = require("../controllers/users");
const auth = require("../middlewares/auth");

// router.get("/", getUsers);
router.get("/me", auth, getCurrentUser);
// router.post("/", createUser);
router.patch("/me", auth, updateUser); // For understanding purposes, here, both "/me" routes require authentication to perform these operations
// update and get user because only signed up users can update their profile and get their profile information.

module.exports = router;
