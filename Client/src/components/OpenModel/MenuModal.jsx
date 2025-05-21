import React, { useEffect } from "react";
import veg from "../../assets/veg.jpg";
import nonVeg from "../../assets/Nonveg.jpg";
import "./MenuModal.css";

const MenuModal = ({ item, onClose, onAdd, getImageUrl, quantity, onQuantityChange }) => {
  if (!item) return null;

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        <img
          src={getImageUrl(item.image)}
          alt={item.name}
          className="modal-image"
        />

        <div className="modal-details">
          <div className="modal-header">
            <div className="info">
              <span className={`tag ${item.isVeg ? "veg" : "non-veg"}`}>
                <img
                  src={item.isVeg ? veg : nonVeg}
                  alt={item.isVeg ? "Veg" : "Non-Veg"}
                  className="food-type-icon"
                />
                {item.isVeg ? "Veg" : "Non-Veg"}
              </span>
              <h2 className="item-name">{item.name}</h2>
              <p className="modal-price">₹ {item.price}</p>
            </div>

            {quantity > 0 ? (
              <div className="quantity-box">
                <button
                  className="quantity-btn"
                  onClick={() => onQuantityChange(item, -1)}
                >
                  –
                </button>
                <span className="quantity-value">{quantity}</span>
                <button
                  className="quantity-btn"
                  onClick={() => onQuantityChange(item, 1)}
                >
                  +
                </button>
              </div>
            ) : (
              <button
                className="add-btn modal-add"
                onClick={() => {
                  onAdd(item, 1);
                  onClose();
                }}
              >
                Add to Cart
              </button>
            )}
          </div>

          {item.description && (
            <p className="modal-description">{item.description}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuModal;
