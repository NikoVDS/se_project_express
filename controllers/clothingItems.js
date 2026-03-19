const {
  invalidData,
  notFound,
  internalServerError,
} = require("../utils/errors");
const ClothingItem = require("../models/clothingItem");

const createItem = (req, res) => {
  console.log(req.user._id);
  const { name, weather, imageUrl } = req.body;
  ClothingItem.create({ name, weather, imageUrl })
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
      return res.status(internalServerError).send({ message: err.message });
    });
};

const getItems = (req, res) => {
  ClothingItem.find({})
    .orFail() // .orFail() is mostly used with .find or .findById methods to throw an error if no documents are found.
    // You can also pass a custom function to .orFail() like so:
    /* .orFail(() => {
  const error = new Error("Item ID not found");
  error.statusCode = 404;
  throw error; // Remember to throw an error so .catch handles it instead of .then
}) */
    .then((items) => res.status(200).send(items))
    .catch((err) =>
      res.status(internalServerError).send({ message: err.message })
    );
};

const getItem = (req, res) => {
  const { itemId } = req.params;
  ClothingItem.findById(itemId)
    .orFail()
    .then((item) => res.status(200).send(item))
    .catch((err) =>
      res.status(internalServerError).send({ message: err.message })
    );
};

// const updateItem = (req, res) => {
//   const { itemId } = req.params;
//   const { imageUrl } = req.body;
//   ClothingItem.findByIdAndUpdate(itemId, { $set: { imageUrl } })
//     .orFail()
//     .then((item) => {
//       res.status(200).send({ data: item });
//     })
//     .catch((err) =>
//       res.status(internalServerError).send({ message: err.message })
//     );
// }; // THIS WHOLE SECTION MIGHT BE DELETED BECAUSE I DON'T SEE A POSTMAN FILE FOR DEBUGGING IT, I WILL CHECK THE BOOTCAMP MATERIALS.

const likeItem = (req, res) =>
  ClothingItem.findByIdAndUpdate(
    req.params.itemId,
    { $addToSet: { likes: req.user._id } }, // add _id to the array if it's not there yet
    { new: true }
  );

const dislikeItem = (req, res) =>
  ClothingItem.findByIdAndUpdate(
    req.params.itemId,
    { $pull: { likes: req.user._id } }, // remove _id from the array
    { new: true }
  );

const deleteItem = (req, res) => {
  const { itemId } = req.params;
  ClothingItem.findByIdAndDelete(itemId)
    .orFail()
    .then((item) => {
      res.status(204).send({ message: "Item deleted successfully" });
    })
    .catch((err) =>
      res.status(internalServerError).send({ message: err.message })
    );
};

module.exports = {
  createItem,
  getItems,
  likeItem,
  dislikeItem,
  deleteItem,
  getItem,
};
