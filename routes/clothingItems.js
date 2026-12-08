const router = require("express").Router();

const auth = require("../middlewares/auth");

const {
  validateCardBody,
  validateCardId,
} = require("../middlewares/validation");

const {
  createItem,
  getItems,
  deleteItem,
  getItem,
  likeItem,
  dislikeItem,
} = require("../controllers/clothingItems");

router.post("/", auth, validateCardBody, createItem);
router.get("/", getItems);
router.delete("/:itemId", auth, validateCardId, deleteItem);
router.get("/:itemId", validateCardId, getItem);
router.put("/:itemId/likes", auth, validateCardId, likeItem);
router.delete("/:itemId/likes", auth, validateCardId, dislikeItem);

module.exports = router;
