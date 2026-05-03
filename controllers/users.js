const {
  notFound,
  internalServerError,
  invalidData,
  unauthorizedError,
  conflictError,
} = require("../utils/errors");
const bcrypt = require("bcryptjs");
const User = require("../models/user");
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../utils/config");

const loginUser = (req, res) => {
  const { email, password } = req.body;
  return User.findUserByCredentials(email, password)
    .then((user) => {
      const token = jwt.sign({ _id: user._id }, JWT_SECRET, {
        // In a production environment, you should use a strong secret key and store it securely, such as in environment variables or a secrets manager. The token is set to expire in 7 days, which is a common practice for balancing security and user convenience.
        expiresIn: "7d",
      });
      res.status(200).send({ message: "Login successful", token });
    })
    .catch((err) => {
      console.error(err);
      res
        .status(unauthorizedError)
        .send({ message: "Invalid email or password" });
    });
};

const getUsers = (req, res) => {
  User.find({})
    .then((users) => {
      res.status(200).send(users);
    })
    .catch((err) => {
      console.error(err);
      return res
        .status(internalServerError)
        .send({ message: "An error has occurred on the server" }); // In this line, rather than sending the error message, we send a generic message to avoid exposing sensitive information about the server's internals.
    });
};

const createUser = (req, res) => {
  const { name, avatar, email, password } = req.body;
  if (!req.body.password || !req.body.email) {
    return res.status(invalidData).send({ message: "Missing required fields" });
  }
  User.create({ name, avatar, email, password })
    .then(
      bcrypt.hash(req.body.password, 10).then((hash) => {
        req.body.password = hash;
        createUser(req, res);
      })
    )
    .then((user) => {
      const userObj = user.toObject();
      delete userObj.password; // This line removes the password field from the user object before sending it in the response, ensuring that the hashed password is not exposed to the client.
      res.status(201).send(userObj);
    })
    .catch((err) => {
      console.error(err);
      if (
        err.name === "ValidationError" // not to be confused with ValidatorError
      ) {
        return res.status(invalidData).send({ message: err.message });
      } else if (email && err.code === 11000) {
        return res
          .status(conflictError)
          .send({ message: "Email already exists" });
      }
      return res
        .status(internalServerError)
        .send({ message: "An error has occurred on the server" });
    });
};

const getCurrentUser = (req, res) => {
  User.findById(req.user._id)
    .orFail()
    .then((user) => {
      res.status(200).send(user);
    })
    .catch((err) => {
      if (err.name === "DocumentNotFoundError") {
        res.status(notFound).send({ message: err.message });
      } else if (err.name === "CastError") {
        res.status(invalidData).send({ message: err.message });
      } else {
        res
          .status(internalServerError)
          .send({ message: "An error has occurred on the server" });
      }
    });
};

const updateUser = (req, res) => {
  const { name, avatar } = req.body;
  User.findByIdAndUpdate(
    req.user._id,
    { name, avatar },
    { new: true, runValidators: true }
  )
    .orFail()
    .then((user) => {
      res.status(200).send(user);
    })
    .catch((err) => {
      if (err.name === "DocumentNotFoundError") {
        res.status(notFound).send({ message: err.message });
      } else if (err.name === "ValidationError") {
        res.status(invalidData).send({ message: err.message });
      } else {
        res
          .status(internalServerError)
          .send({ message: "An error has occurred on the server" });
      }
    });
};

module.exports = {
  getUsers,
  createUser,
  loginUser,
  getCurrentUser,
  updateUser,
};
