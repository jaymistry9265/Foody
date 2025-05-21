import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import {
  fetchMenuItems,
  fetchCategories,
  setSelectedItem,
  clearSelectedItem,
  openCategoryModal,
  closeCategoryModal,
  changeQuantity,
} from "../../Feactures/menuslicer";

import MenuCard from "../OpenModel/MenuCard";
import MenuModal from "../OpenModel/MenuModal";
import CategoryModal from "../OpenModel/CategoryModel";
import "./Menu.css";
import FloatingCart from "../FloatingCart/FloatingCart";
import { FiArrowUp } from "react-icons/fi";

const Menu = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const itemRefs = useRef({});

  const [loading, setLoading] = useState(true); // Loading state
  const [showScrollTop, setShowScrollTop] = useState(false);
  const menuItemsRef = useRef(null); // Ref for scrolling

  const categoryFilter = location.state?.category || null;

  const {
    items,
    categories,
    selectedItem,
    quantities,
    isCategoryModalOpen,
    status,
    categoriesStatus,
  } = useSelector((state) => state.menu);

  useEffect(() => {
    if (location.state?.itemName) {
      const el = itemRefs.current[location.state.itemName];
      if (el) {
        const elementRect = el.getBoundingClientRect();
        const absoluteElementTop = elementRect.top + window.pageYOffset;
        const middleOfScreen = window.innerHeight / 2;
        const scrollTo =
          absoluteElementTop - middleOfScreen + elementRect.height / 2;

        window.scrollTo({ top: scrollTo, behavior: "smooth" });
      }
    }
  }, [location.state?.itemName]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300 && !showScrollTop) {
        setShowScrollTop(true);
      } else if (window.scrollY <= 300 && showScrollTop) {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showScrollTop]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const cachedItems = localStorage.getItem("menuItems");
    const cachedCategories = localStorage.getItem("menuCategories");

    if (cachedItems && cachedCategories) {
      // Parse and dispatch directly to Redux store
      dispatch({
        type: "menu/fetchMenuItems/fulfilled",
        payload: JSON.parse(cachedItems),
      });
      dispatch({
        type: "menu/fetchCategories/fulfilled",
        payload: JSON.parse(cachedCategories),
      });
      setLoading(false);
    } else {
      // Fetch from backend and store in localStorage
      setLoading(true);
      dispatch(fetchMenuItems()).then((res) => {
        localStorage.setItem("menuItems", JSON.stringify(res.payload));
      });
      dispatch(fetchCategories()).then((res) => {
        localStorage.setItem("menuCategories", JSON.stringify(res.payload));
      });

      const timer = setTimeout(() => setLoading(false), 700);
      return () => clearTimeout(timer);
    }
  }, [dispatch]);
  const getImageUrl = (path) => `http://localhost:5000/${path}`;

  const visibleCategories = categories.slice(0, 8);

  const filteredItems = categoryFilter
    ? items.filter(
        (item) =>
          item.category?.toLowerCase().trim() ===
          categoryFilter.toLowerCase().trim()
      )
    : items;

  const handleQuantityChange = (item, delta) => {
    dispatch(changeQuantity({ itemId: item._id, delta }));
  };

  const getItemQuantity = (itemId) => quantities[itemId] || 0;

  const handleCategoryClick = (catName) => {
    navigate("/menu", {
      state: {
        category: catName,
        scrollToItems: true,
      },
    });

    setTimeout(() => {
      const offset = 100;
      const element = menuItemsRef.current;
      if (element) {
        const top =
          element.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }, 100);
  };

  if (loading) {
    return <div className="loading-spinner">Loading...</div>;
  }

  return (
    <>
      <div className="menu-container fade-in">
        <h1 className="menu-title">Explore Our Menu</h1>

        <section className="category-preview">
          <h2 className="category-title-main">Cuisines & Dishes</h2>
          <div className="category-images-main">
            {visibleCategories.map((cat, index) => (
              <img
                key={index}
                src={getImageUrl(cat.image)}
                alt={cat.name}
                className="category-img-main"
                onClick={() => handleCategoryClick(cat.name)}
              />
            ))}
            {categories.length > 1 && (
              <button
                className="view-more-category-btn"
                onClick={() => dispatch(openCategoryModal())}
              >
                View More
              </button>
            )}
          </div>
        </section>

        {categoryFilter && (
          <div className="filter-bar">
            <h2 className="menu-subtitle">
              Showing : <span className="highlight">{categoryFilter}</span>
            </h2>
            <button
              className="clear-btn"
              onClick={() => navigate("/menu", { state: null })}
            >
              Show All Dishes
            </button>
          </div>
        )}

        {/* Menu Items Grid */}
        <div ref={menuItemsRef} className="menu-grid">
          {filteredItems.map((item) => (
            <div
              key={item._id}
              ref={(el) => (itemRefs.current[item.name] = el)}
              className="menu-item-wrapper"
            >
              <MenuCard
                item={item}
                quantity={getItemQuantity(item._id)}
                getImageUrl={getImageUrl}
                onQuantityChange={handleQuantityChange}
                onViewMore={() => dispatch(setSelectedItem(item))}
              />
            </div>
          ))}
        </div>
      </div>

      {showScrollTop && (
        <button className="scroll-top-btn" onClick={scrollToTop}>
          <FiArrowUp className="scroll-top-icon" />
          <span className="scroll-top-text">Top</span>
        </button>
      )}

      {/* Menu Modal */}
      {selectedItem && (
        <MenuModal
          item={selectedItem}
          quantity={getItemQuantity(selectedItem._id)}
          onClose={() => dispatch(clearSelectedItem())}
          onAdd={handleQuantityChange}
          onQuantityChange={handleQuantityChange}
          getImageUrl={getImageUrl}
        />
      )}

      {/* Category Modal */}
      {isCategoryModalOpen && (
        <CategoryModal
          categories={categories}
          onClose={() => dispatch(closeCategoryModal())}
          onSelectCategory={handleCategoryClick}
        />
      )}

      <FloatingCart />
    </>
  );
};

export default Menu;
