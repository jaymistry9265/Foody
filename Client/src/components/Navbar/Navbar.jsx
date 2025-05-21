import React, { useState, useEffect, useRef } from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiShoppingCart,
  FiUser,
  FiSettings,
  FiLogOut,
  FiShoppingBag,
  FiHelpCircle,
  FiMapPin,
  FiCreditCard,
  FiShield,
  FiX,
  FiMenu,
} from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import { fetchMenuItems } from "../../Feactures/menuslicer";
import AccountModal from "../Account/AccountModal";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((state) => state.menu.items);

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [searchActive, setSearchActive] = useState(false);
  

  const searchRef = useRef(null);

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchMenuItems());
    }
  }, [dispatch, items.length]);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSuggestions([]);
    } else {
      const filtered = items
        .filter((item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 3);
      setSuggestions(filtered);
    }
  }, [searchQuery, items]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSuggestions([]);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSuggestionClick = (itemName) => {
    navigate("/menu", { state: { itemName } });
    setSearchQuery("");
    setSuggestions([]);
    setMobileNavOpen(false);
  };

  const handleModalOpen = (modalType) => {
    setActiveModal(modalType);
    setIsPanelOpen(false);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  const toggleSearch = () => {
    setSearchActive(!searchActive);
  };

  return (
    <nav className="navbar">
      <div className="navbar-wrapper">
        <div
          className="hamburger"
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
        >
          {mobileNavOpen ? <FiX className="cross" /> : <FiMenu />}
        </div>

        <h1 className="logo">Foody</h1>

        <ul className={`nav-links ${mobileNavOpen ? "mobile-open" : ""}`}>
          <li onClick={() => setMobileNavOpen(false)}>
            <Link to="/">Home</Link>
          </li>
          <li onClick={() => setMobileNavOpen(false)}>
            <Link to="/menu">Menu</Link>
          </li>
          <li onClick={() => setMobileNavOpen(false)}>
            <Link to="/about">About us</Link>
          </li>
          <li onClick={() => setMobileNavOpen(false)}>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        <div className="nav-right">
          <div
            ref={searchRef}
            className={`search-container ${searchActive ? "active" : ""}`}
          >
            <div className="search-input-wrapper">
              <input
                type="text"
                placeholder="Search..."
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="search-icon-wrapper" onClick={toggleSearch}>
                <FiSearch className="search-icon" />
              </div>
            </div>

            {searchQuery.trim() !== "" && (
              <div className="suggestion-wrapper">
                <ul className="suggestion-dropdown">
                  {suggestions.length > 0 ? (
                    suggestions.map((item) => (
                      <li
                        key={item._id}
                        className="suggestion-item"
                        onClick={() => handleSuggestionClick(item.name)}
                      >
                        <img
                          src={`http://192.168.1.20:5000/${item.image}`}
                          alt={item.name}
                          className="suggestion-img"
                        />
                        <div className="suggestion-details">
                          <span className="suggestion-name">{item.name}</span>
                          <span className="suggestion-category">
                            {item.category}
                          </span>
                        </div>
                      </li>
                    ))
                  ) : (
                    <li className="no-results">No products found</li>
                  )}
                </ul>
              </div>
            )}
          </div>

          <Link to="/cart">
            <FiShoppingCart className="icon cart-icon" />
          </Link>
          <FiUser
            className="icon account-icon"
            onClick={() => setIsPanelOpen(!isPanelOpen)}
          />
        </div>

        <div className={`account-panel ${isPanelOpen ? "open" : ""}`}>
          <div className="account-header">
            <h2>My Account</h2>
            <span className="close-btn" onClick={() => setIsPanelOpen(false)}>
              &times;
            </span>
          </div>
          <ul className="account-options">
            <li onClick={() => handleModalOpen("Profile")}>
              <FiUser /> Profile
            </li>
            <li onClick={() => handleModalOpen("Orders")}>
              <FiShoppingBag /> Orders
            </li>
            <li onClick={() => handleModalOpen("Payments")}>
              <FiCreditCard /> Payments
            </li>
            <li onClick={() => handleModalOpen("Addresses")}>
              <FiMapPin /> Addresses
            </li>
            <li onClick={() => handleModalOpen("Privacy")}>
              <FiShield /> Privacy
            </li>
            <li onClick={() => handleModalOpen("Settings")}>
              <FiSettings /> Settings
            </li>
            <li onClick={() => handleModalOpen("Help")}>
              <FiHelpCircle /> Help
            </li>
            <li onClick={() => handleModalOpen("Login")}>
              <FiLogOut /> Login / Logout
            </li>
          </ul>
        </div>

        {activeModal && (
          <AccountModal
            activeSection={activeModal}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </nav>
  );
};

export default Navbar;
