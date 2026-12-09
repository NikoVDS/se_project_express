const router = require("express").Router();

const userRouter = require("./users");
const clothingItem = require("./clothingItems");

const { loginUser, createUser } = require("../controllers/users");

const {
  validateLogin,
  validateUserBody,
} = require("../middlewares/validation");

const { NotFoundError } = require("../utils/NotFoundError");

router.use("/users", userRouter);
router.use("/items", clothingItem);

router.post("/signin", validateLogin, loginUser);
router.post("/signup", validateUserBody, createUser);

router.use("*", (req, res, next) => {
  next(new NotFoundError("Requested resource not found"));
});

module.exports = router;
