const router = require("express").Router();
const {
  getUsers,
  createUser,
  loginUser,
  getCurrentUser,
  createUserWithHashedPassword,
  updateUser,
} = require("../controllers/users");

// router.get("/", getUsers);
router.get("/me", getCurrentUser);
// router.post("/", createUser);
router.post("/signin", loginUser);
router.post("/signup", createUserWithHashedPassword);
router.patch("/me", updateUser);

module.exports = router;
