const {
  invalidData,
  internalServerError,
  notFound,
  forbiddenError,
} = require("../utils/errors");
const ClothingItem = require("../models/clothingItem");

const createItem = (req, res) => {
  console.log(req.user._id);
  const { name, weather, imageUrl } = req.body;
  ClothingItem.create({ name, weather, imageUrl, owner: req.user._id })
    .then((item) => {
      res.status(201).send(item);
    })
    .catch((err) => {
      console.error(err);
      if (
        err.name ===
        "ValidationError" /* not to be confused with ValidatorError */
      ) {
        return res.status(invalidData).send({ message: err.message });
      }
      return res
        .status(internalServerError)
        .send({ message: "An error has occurred on the server" });
    });
};

const getItems = (req, res) => {
  ClothingItem.find({})
    .then((items) => res.status(200).send(items))
    .catch((err) => {
      console.error(err);
      res
        .status(internalServerError)
        .send({ message: "An error has occurred on the server" });
    });
};

const getItem = (req, res) => {
  const { itemId } = req.params;
  ClothingItem.findById(itemId) // .orFail() is mostly used with .findById methods to throw an error if no matching documents are found.
    // You can also pass a custom function to .orFail() like so:
    /* .orFail(() => {
  const error = new Error("Item ID not found");
  error.statusCode = 404;
  throw error; // Remember to throw an error so .catch handles it instead of .then
}) */
    .orFail()
    .then((item) => res.status(200).send(item))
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

const likeItem = (req, res) =>
  ClothingItem.findByIdAndUpdate(
    req.params.itemId,
    { $addToSet: { likes: req.user._id } }, // add _id to the array if it's not there yet
    { new: true }
  )
    .orFail()
    .then((item) => res.status(200).send(item))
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

const dislikeItem = (req, res) =>
  ClothingItem.findByIdAndUpdate(
    req.params.itemId,
    { $pull: { likes: req.user._id } }, // remove _id from the array
    { new: true }
  )
    .orFail()
    .then((item) => res.status(200).send(item))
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

const deleteItem = (req, res) => {
  const { itemId } = req.params;
  ClothingItem.findById(itemId)
    .orFail()
    .then((item) => {
      if (!item.owner.equals(req.user._id)) {
        return res
          .status(forbiddenError)
          .send({ message: "You can only delete your own items" });
      }
      return ClothingItem.deleteOne({ _id: itemId }).then(() =>
        res.status(200).send(item)
      );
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

module.exports = {
  createItem,
  getItems,
  likeItem,
  dislikeItem,
  deleteItem,
  getItem,
};
