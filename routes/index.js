const router = require("express").Router();

const userRouter = require("./users");
const clothingItem = require("./clothingItems");
const auth = require("../middlewares/auth");
const { loginUser, createUser } = require("../controllers/users");

router.use("/users", userRouter);
router.use("/items", clothingItem);
router.post("/signin", auth, loginUser);
router.post("/signup", auth, createUser);
router.use("*", (req, res) => {
  res.status(404).send({ message: "Requested resource not found" });
});

module.exports = router;
