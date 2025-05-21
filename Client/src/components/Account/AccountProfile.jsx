import React from "react";
import "./AccountProfile.css";
import { FiEdit2 } from "react-icons/fi";

const AccountProfile = () => {
  return (
    <div className="profile-section">
      <div className="profile-header">
        <img src="https://via.placeholder.com/120" alt="Avatar" className="avatar" />
        <div className="user-info">
          <h3>John Doe</h3>
          <p className="profile-role">Premium Member</p>
        </div>
        <button className="edit-avatar-btn">
          <FiEdit2 size={16} /> Change Photo
        </button>
      </div>

      <div className="profile-grid">
        <div className="profile-item">
          <div className="item-info">
            <label>Email</label>
            <p>john@example.com</p>
          </div>
          <button className="edit-btn"><FiEdit2 size={14} /> Edit</button>
        </div>
        <div className="profile-item">
          <div className="item-info">
            <label>Phone</label>
            <p>+1234567890</p>
          </div>
          <button className="edit-btn"><FiEdit2 size={14} /> Edit</button>
        </div>
        <div className="profile-item">
          <div className="item-info">
            <label>Date of Birth</label>
            <p>January 5, 1990</p>
          </div>
          <button className="edit-btn"><FiEdit2 size={14} /> Edit</button>
        </div>
        <div className="profile-item">
          <div className="item-info">
            <label>Gender</label>
            <p>Male</p>
          </div>
          <button className="edit-btn"><FiEdit2 size={14} /> Edit</button>
        </div>
        <div className="profile-item">
          <div className="item-info">
            <label>Address</label>
            <p>123 Main Street, New York, NY, 10001</p>
          </div>
          <button className="edit-btn"><FiEdit2 size={14} /> Edit</button>
        </div>
        <div className="profile-item">
          <div className="item-info">
            <label>Member Since</label>
            <p>March 2022</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountProfile;
