import React from "react";
import "./AccountOrder.css";

const AccountOrder = () => {
  return (
    <div className="account-order-section">
      <h2>My Orders</h2>

      <div className="order-section">
        <h3>Current Orders</h3>
        <div className="order-card">
          <div>
            <p><strong>Order ID:</strong> #12345</p>
            <p><strong>Items:</strong> Masala Dosa, Chai</p>
            <p><strong>Total:</strong> ₹240</p>
            <p><strong>Status:</strong> Preparing</p>
          </div>
          <button className="track-btn">Track Order</button>
        </div>
      </div>

      <div className="order-section">
        <h3>Previous Orders</h3>
        <div className="order-card">
          <div>
            <p><strong>Order ID:</strong> #12233</p>
            <p><strong>Items:</strong> Butter Paneer, Naan</p>
            <p><strong>Total:</strong> ₹410</p>
            <p><strong>Status:</strong> Delivered</p>
          </div>
          <button className="reorder-btn">Reorder</button>
        </div>
      </div>

      <div className="order-section">
        <h3>Order History</h3>
        <ul className="order-history-list">
          <li>#12122 - Delivered - ₹320</li>
          <li>#12001 - Cancelled - ₹150</li>
          <li>#11988 - Delivered - ₹500</li>
        </ul>
      </div>
    </div>
  );
};

export default AccountOrder;
