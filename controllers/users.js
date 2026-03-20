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
        .send({ message: "Internal server error" }); // In this line, rather than sending the error message, we send a generic message to avoid exposing sensitive information about the server's internals.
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
        .send({ message: "Internal server error" });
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
      console.error(err);
      if (err.name === "DocumentNotFoundError" || err.name === "CastError") {
        return res.status(notFound).send({ message: err.message });
      }
      return res.status(internalServerError).send({ message: err.message });
    });
};

module.exports = { getUsers, createUser, getUser };
