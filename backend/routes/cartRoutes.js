const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart
} = require("../controllers/cartController");

router.use(protect);
router.get("/", getCart);
router.post("/add", addToCart);
router.put("/:bookId", updateCartItem);
router.delete("/:bookId", removeFromCart);

module.exports = router;
