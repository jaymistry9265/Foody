const express = require("express");
const router = express.Router();
const {
  getCart,
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} = require("../controllers/cart");
const  authenticateUser  = require("../middleware/authenticateUser");

router.get("/", authenticateUser, getCart);
router.post("/add", authenticateUser, addToCart);
router.delete("/remove/:itemId", authenticateUser, removeFromCart);
router.put("/increase/:itemId", authenticateUser, increaseQuantity);
router.put("/decrease/:itemId", authenticateUser, decreaseQuantity);
router.delete("/clear", authenticateUser, clearCart);

module.exports = router;