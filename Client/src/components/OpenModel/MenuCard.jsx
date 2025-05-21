import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
addToCartBackend,
 increaseQuantity, decreaseQuantity, removeFromCart,
} from "../../Feactures/cartSlice";
import veg from "../../assets/veg.jpg";
import Nonveg from "../../assets/Nonveg.jpg";
import "./MenuCard.css";

const MenuCard = ({ item, getImageUrl, onViewMore }) => {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.cartItems);
  const cartItem = cartItems.find((i) => i._id === item._id);
  const quantity = cartItem ? cartItem.quantity : 0;


const handleAddClick = () => {
  dispatch(addToCartBackend(item));
};

 const handleQuantityChange = (change) => {
  const newQuantity = quantity + change;

  if (newQuantity <= 0) {
    dispatch(removeFromCart(item._id));
  } else {
    if (change > 0) {
      dispatch(increaseQuantity(item._id));
    } else {
      dispatch(decreaseQuantity(item._id));
    }
  }
};



  return (
    <div className={`menu-card ${quantity > 0 ? "selected" : ""}`}>
      <img
        className="menu-image"
        src={getImageUrl(item.image)}
        alt={item.name}
      />

      <div className="menu-details">
        <h3>{item.name}</h3>
        <p className="description">{item.description}</p>

        <div className="rating">
          <p>₹ {item.price}</p>
          <p>Ratings ⭐{item.rating}</p>
        </div>

        <p className={`tag ${item.isVeg ? "veg" : "non-veg"}`}>
          <img
            src={item.isVeg ? veg : Nonveg}
            alt={item.isVeg ? "Veg" : "Non-Veg"}
            className="food-type-icon"
          />
        </p>
      </div>

      <div className="menu-footer">
        <button className="view-more-btn" onClick={onViewMore}>
          View More
        </button>

        {quantity === 0 ? (
          <button className="add-btn" onClick={handleAddClick}>
            Add
          </button>
        ) : (
          <div className="quantity-box">
            <button className="quantity-box button" onClick={() => handleQuantityChange(-1)}>-</button>
            <span>{quantity}</span>
            <button className="quantity-box button" onClick={() => handleQuantityChange(1)}>+</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuCard;
