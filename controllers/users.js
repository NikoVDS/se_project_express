const {
  notFound,
  internalServerError,
  invalidData,
} = require("../utils/errors");
const User = require("../models/user");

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
  const { name, avatar } = req.body;
  User.create({ name, avatar })
    .then((user) => {
      res.status(201).send(user);
    })
    .catch((err) => {
      console.error(err);
      if (
        err.name === "ValidationError" // not to be confused with ValidatorError
      ) {
        return res.status(invalidData).send({ message: err.message });
      }
      return res
        .status(internalServerError)
        .send({ message: "An error has occurred on the server" });
    });
};

const getUser = (req, res) => {
  const { userId } = req.params;
  User.findById(userId)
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

module.exports = { getUsers, createUser, getUser };
