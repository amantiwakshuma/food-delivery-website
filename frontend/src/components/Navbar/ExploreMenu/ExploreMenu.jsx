import React from 'react';
import './ExploreMenu.css';
import { menu_list } from '../../../assets/assets';
import { Utensils, Check } from 'lucide-react';

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <section className="explore-menu-section" id="explore-menu">
      <div className="explore-menu-header">
        <div className="section-title-wrap">
          <div className="section-badge">
            <Utensils size={14} />
            <span>Curated Selection</span>
          </div>
          <h2 className="section-title">Explore Our Menu</h2>
        </div>
        <p className="explore-menu-subtitle">
          Explore an appetizing assortment of world-class dishes crafted by master chefs. Filter by your preferred cuisine below.
        </p>
      </div>

      {/* Category Pills & Items */}
      <div className="explore-menu-list-container">
        {/* "All" Category Pill */}
        <div
          onClick={() => setCategory("All")}
          className={`explore-menu-item all-category-item ${category === "All" ? "active" : ""}`}
        >
          <div className="category-all-avatar">
            <Utensils size={28} />
          </div>
          <span className="category-name">All Items</span>
          {category === "All" && <span className="active-dot"></span>}
        </div>

        {menu_list.map((item, index) => {
          const isSelected = category === item.menu_name;
          return (
            <div
              onClick={() => setCategory(prev => (prev === item.menu_name ? "All" : item.menu_name))}
              key={index}
              className={`explore-menu-item ${isSelected ? "active" : ""}`}
            >
              <div className="category-img-wrapper">
                <img
                  className="category-img"
                  src={item.menu_image}
                  alt={item.menu_name}
                />
                {isSelected && (
                  <div className="selected-check-badge">
                    <Check size={12} strokeWidth={3} />
                  </div>
                )}
              </div>
              <span className="category-name">{item.menu_name}</span>
              {isSelected && <span className="active-dot"></span>}
            </div>
          );
        })}
      </div>

      <div className="menu-divider"></div>
    </section>
  );
};

export default ExploreMenu;
