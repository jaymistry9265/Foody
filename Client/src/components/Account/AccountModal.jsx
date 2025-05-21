import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate for navigation
import { useSelector } from "react-redux"; // Import useSelector to get user from Redux store
import "./AccountModal.css";

import AccountProfile from './AccountProfile';
import AccountOrder from './AccountOrder';  // Import AccountOrder
import AccountLoginLogOut from './AccountLoginLogOut'; // Import the Login/Logout Component

const AccountModal = ({ activeSection, onClose }) => {
  const [currentSection, setCurrentSection] = useState(activeSection);
  const user = useSelector((state) => state.user.user); // Get user from Redux store
  const navigate = useNavigate(); // For navigating to the login page

  useEffect(() => {
    setCurrentSection(activeSection);
  }, [activeSection]);

  const renderSection = () => {
    switch (currentSection) {
      case "Profile": return <AccountProfile />;
      case "Orders": return <AccountOrder />;  // Render AccountOrder when the section is "Orders"
      case "Login":
      case "Logout": return <AccountLoginLogOut onClose={onClose} />; // Pass onClose to AccountLoginLogOut
      default: return <div>Select a section</div>;
    }
  };

  const sections = [
    "Profile", "Orders", "Payments", "Addresses", "Privacy", "Settings", "Help", user ? "Logout" : "Login"
  ];

  return (
    <div className="account-modal-backdrop">
      <div className="account-modal-container">
        <div className="account-modal-sidebar">
          <ul>
            {sections.map(section => (
              <li
                key={section}
                className={currentSection === section ? "active" : ""}
                onClick={() => {
                  if (section === "Login" || section === "Logout") {
                    setCurrentSection(section); // Show the Login/Logout section
                  } else {
                    setCurrentSection(section);
                  }
                }}
              >
                {section}
              </li>
            ))}
          </ul>
        </div>
        <div className="account-modal-content">
          <div className="modal-close" onClick={onClose}>&times;</div>
          {renderSection()}
        </div>
      </div>
    </div>
  );
};

export default AccountModal;
