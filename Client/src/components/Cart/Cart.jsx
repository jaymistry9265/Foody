// Cart.jsx

import React, { useEffect } from "react";
import Confetti from "react-confetti";
import { FaCheckCircle } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  fetchCart,
  clearCart,
  clearCartBackend,
} from "../../Feactures/cartSlice"; // Fixed path
import { useNavigate } from "react-router-dom";
import "./Cart.css";
import emailjs from "@emailjs/browser"; // Make sure you installed it: npm install @emailjs/browser
import { useState } from "react";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.cartItems) || []; // Ensure it's always an array
  const isLoggedIn = useSelector((state) => state.user.user);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleRemoveFromCart = (_id) => {
    if (window.confirm("Are you sure you want to remove this item?")) {
      dispatch(removeFromCart(_id));
    }
  };

  const handleDecreaseQuantity = (_id, quantity) => {
    if (quantity > 1) {
      dispatch(decreaseQuantity(_id));
    } else {
      handleRemoveFromCart(_id);
    }
  };

  const handleIncreaseQuantity = (_id) => {
    dispatch(increaseQuantity(_id));
  };

  const handleCheckout = async () => {
    if (!isLoggedIn) {
      navigate("/login");
      return; // stop further execution
    }
  setIsProcessing(true); // start loading

    try {
      const subtotal =
        Array.isArray(cartItems) && cartItems.length > 0
          ? cartItems.reduce(
              (acc, item) => acc + item.product.price * item.quantity,
              0
            )
          : 0;

      const gst = (subtotal * 0.18).toFixed(2);
      const deliveryCharge = subtotal > 0 ? 40 : 0;
      const totalAmount = (subtotal + parseFloat(gst) + deliveryCharge).toFixed(
        2
      );

      const orderDetails = cartItems
        .map(
          (item) =>
            `• ${item.product.name} x ${item.quantity} = ₹${(
              item.product.price * item.quantity
            ).toLocaleString()}`
        )
        .join("\n");

      const templateParams = {
        user_name: isLoggedIn.name || "Customer",
        user_email: isLoggedIn.email,
        order_details: orderDetails,
        subtotal: subtotal.toFixed(2),
        gst,
        delivery_charge: deliveryCharge.toFixed(2),
        total_amount: totalAmount,
      };

      await emailjs.send(
        "service_mbh3t3u",
        "template_uruhjr4",
        templateParams,
        "uBrxGcDnsRJ17Fsym"
      );

         setShowSuccessModal(true);


      // Clear cart after successful order
     await dispatch(clearCartBackend()).unwrap();
    } catch (error) {
      console.error("Checkout error:", error);
      alert("An error occurred during checkout. Please try again.");
    }
       finally {
    setIsProcessing(false);
  }
  };

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal =
    Array.isArray(cartItems) && cartItems.length > 0
      ? cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)
      : 0;
  const deliveryCharge = subtotal > 0 ? 40 : 0;
  const totalPrice = subtotal + deliveryCharge;

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  return (
    <div className="cart-container">
      <h2 className="cart-title">🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty. Start adding items!</p>
      ) : (
        <div className="cart-main">
          {/* Left side - Cart items */}
          <div className="cart-items-container">
            {cartItems.map((item) => (
              <div key={item._id} className="cart-item">
                <div className="cart-item-img-wrapper">
                  <img
                    src={`http://localhost:5000/${item.product.image}`}
                    alt={item.product.name}
                    className="cart-item-image"
                  />

                  <span className="cart-item-quantity-badge">
                    {item.quantity}
                  </span>
                </div>

                <div className="cart-item-details">
                  <h3>{item.product.name}</h3>
                  <p className="cart-item-description">
                    {item.product.description}
                  </p>
                  <div className="price-and-quantity">
                    <span>
                      ₹ {(item.product.price * item.quantity).toLocaleString()}
                    </span>
                    <div className="quantity-controls">
                      <button
                        className="quantity-btn"
                        onClick={() =>
                          handleDecreaseQuantity(item._id, item.quantity)
                        }
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        className="quantity-btn"
                        onClick={() => handleIncreaseQuantity(item._id)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => handleRemoveFromCart(item._id)}
                  >
                    ❌ Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="cart-actions">
              <button
                className="continue-shopping-btn"
                onClick={() => navigate("/menu")}
              >
                + Add More Items
              </button>
            </div>
          </div>

          {/* Right side - Summary */}
          <div className="cart-summary-container">
            <h3>Order Summary</h3>
            <p>
              Total Items: <strong>{totalItems}</strong>
            </p>
            <p>
              Subtotal: <strong>₹ {subtotal.toLocaleString()}</strong>
            </p>
            <p>
              Delivery Charges: <strong>₹ {deliveryCharge}</strong>
            </p>
            <hr />
            <p>
              Total: <strong>₹ {totalPrice.toLocaleString()}</strong>
            </p>

            <button
              className="checkout-btn"
              onClick={handleCheckout}
              disabled={cartItems.length === 0 || isProcessing}
            >
              {isProcessing ? (
                <span className="loader"></span>
              ) : (
                "✅ Proceed to Checkout"
              )}
            </button>
          </div>
        </div>
      )}
      {showSuccessModal && (
        <div className="modal-overlay">
          <Confetti />
          <div className="success-modal">
            <FaCheckCircle className="success-icon" />
            <h2>Order Placed Successfully!</h2>
            <p>Your order has been sent to your email.</p>
            <button
              className="success-button"
              onClick={() => setShowSuccessModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
