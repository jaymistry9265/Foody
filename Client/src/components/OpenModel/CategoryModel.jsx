import React, { useEffect } from "react";
import './CategoryModel.css';

const CategoryModal = ({ categories, onClose, onSelectCategory }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    // Clean up on unmount (in case the modal is unmounted directly)
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);
  return (
    <div className="modal-overlay" onClick={onClose}>
              <h2 className="modal-category-title">Cuisines & Dishes</h2>
                 <button className="close-btn-category" onClick={onClose}>
          ×
        </button>

      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
       
      
        <div className="modal-category-grid">
          {categories
            .filter((cat) => cat.image)
            .map((cat, index) => (
              <img
                key={index}
                src={`http://localhost:5000/${cat.image}`}
                alt={cat.name} 
                className="category-img"
                onClick={() => {
                  onSelectCategory(cat.name);
                  onClose();
                }}
              />
            ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryModal;
