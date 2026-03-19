const router = require("express").Router();

const {
  createItem,
  getItems,
  // updateItem,
  deleteItem,
  getItem,
  likeItem,
  dislikeItem,
} = require("../controllers/clothingItems");

router.post("/", createItem);
router.get("/", getItems);
// router.put("/:itemId", updateItem);
router.delete("/:itemId", deleteItem);
router.get("/:itemId", getItem);
router.put("/:itemId/likes", likeItem);
router.delete("/:itemId/likes", dislikeItem);
module.exports = router;
