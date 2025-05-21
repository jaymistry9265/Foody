import React, { useEffect, useState } from "react";
import "./Home.css";
import image from "../../assets/—Pngtree—food platter vector_12147267.png";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion"; // ✅ Import Framer Motion

const Home = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/category")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);

  const handleCategoryClick = (categoryName) => {
    navigate("/menu", {
      state: {
        category: categoryName,
        scrollToItems: true,
      },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="home-container">
        <div className="text-section">
          <h1>
            Discover Delicious <br />
            <span className="highlight">Food Collections</span>
          </h1>
          <p>
            Satisfy your cravings with a variety of mouth-watering dishes,
            freshly prepared with love and passion.
          </p>
          <p>
            Order now and indulge in a delightful culinary experience at the
            comfort of your home.
          </p>
          <div className="buttons">
            <Link to="/about">
              <button className="order-btn">About us</button>
            </Link>
            <Link to="/menu">
              <button className="explore-btn">Explore Menu</button>
            </Link>
          </div>
        </div>
        <img className="image" src={image} alt="Food Platter" />
      </div>

      <div>
        <h1 className="popular-title">Cuisines and Dishes</h1>
        <div className="populer-container">
          {categories
            .filter((cat) => cat.image)
            .map((cat, index) => (
              <div key={index}>
                <img
                  className="populer-image"
                  src={`http://localhost:5000/${cat.image}`}
                  alt={cat.name}
                  onClick={() => handleCategoryClick(cat.name)}
                  style={{ cursor: "pointer" }}
                />
              </div>
            ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Home;
