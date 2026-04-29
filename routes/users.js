const router = require("express").Router();
const {
  getUsers,
  createUser,
  getUser,
  loginUser,
  getCurrentUser,

  createUserWithHashedPassword,
} = require("../controllers/users");

router.get("/", getUsers);
router.get("/users/me", getCurrentUser);
router.post("/", createUser);
router.post("/signin", loginUser);
router.post("/signup", createUserWithHashedPassword);

module.exports = router;
