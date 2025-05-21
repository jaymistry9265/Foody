// src/components/OpenModel/FloatingCart.js
import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import "./FloatingCart.css";

const FloatingCart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const navigate = useNavigate();

  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartItems.reduce((acc, item) => acc + item.quantity * item.price, 0);

  if (cartItems.length === 0) return null;

  return (
    <div className="floating-cart" onClick={() => navigate("/cart")}>
      <FaShoppingCart className="cart-icon" />
      <div className="cart-details">
        <p><strong>Items:</strong> {totalQuantity}</p>
        <p><strong>Total:</strong> ₹{totalPrice.toFixed(2)}</p>
        <p className="view-cart-text">View Cart →</p>
      </div>
    </div>
  );
};

export default FloatingCart;
