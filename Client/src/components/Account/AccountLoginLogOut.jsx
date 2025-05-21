import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../Feactures/userSlice'; // Import the logout action
import './AccountLoginLogOut.css'; // Import the CSS file for styling

const AccountLoginLogOut = ({ onClose }) => {
  const [showConfirmation, setShowConfirmation] = useState(false); // State for logout confirmation
  const user = useSelector((state) => state.user.user); // Get user from Redux store
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLoginLogout = () => {
    if (user) {
      // Confirm logout
      setShowConfirmation(true); // Show the logout confirmation
    } else {
      // Login action: navigate to the login page
      onClose(); // Close the modal
      navigate('/login'); // Navigate to the login page
    }
  };

  const confirmLogout = () => {
    // Logout action
    dispatch(logout()); // Dispatch logout action to clear user data from Redux store
    localStorage.removeItem('user'); // Remove user from localStorage on logout
    onClose(); // Close the modal
    navigate('/login'); // Navigate to home page after logout
  };

  return (
    <div className="account-login-logout">
      {showConfirmation ? (
        <div className="logout-confirmation">
          <p>Are you sure you want to log out?</p>
          <button onClick={confirmLogout}>Yes, Logout</button>
          <button onClick={() => setShowConfirmation(false)}>Cancel</button>
        </div>
      ) : (
        <button className="login-logout-button" onClick={handleLoginLogout}>
          {user ? 'Logout' : 'Login'}
        </button>
      )}
    </div>
  );
};

export default AccountLoginLogOut;
