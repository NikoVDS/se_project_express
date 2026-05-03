const router = require("express").Router();

const userRouter = require("./users");
const clothingItem = require("./clothingItems");
const auth = require("../middlewares/auth");
const { loginUser, createUser } = require("../controllers/users");

router.use("/users", auth, userRouter);
router.use("/items", auth, clothingItem);
router.post("/signin", loginUser);
router.post("/signup", createUser);
router.use("*", (req, res) => {
  res.status(404).send({ message: "Requested resource not found" });
});

module.exports = router;
