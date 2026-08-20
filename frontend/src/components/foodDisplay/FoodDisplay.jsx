import React, { useContext, useState } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";
import {  SlidersHorizontal, SearchX, X } from "lucide-react";

const FoodDisplay = ({ category }) => {
  const { food_list, searchQuery, setSearchQuery, favorites } = useContext(StoreContext);
  const [sortBy, setSortBy] = useState("featured");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Filter food items based on category, search query, and favorites
  const filteredFoods = food_list.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const matchesSearch = !searchQuery || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.category && item.category.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFavorite = !showFavoritesOnly || favorites.includes(item._id);

    return matchesCategory && matchesSearch && matchesFavorite;
  });

  // Sort foods
  const sortedFoods = [...filteredFoods].sort((a, b) => {
    if (sortBy === "price-low") return Number(a.price) - Number(b.price);
    if (sortBy === "price-high") return Number(b.price) - Number(a.price);
    if (sortBy === "name-az") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <section className="food-display-section" id="food-display">
      <div className="food-display-header">
        <div className="title-and-badge">
          <div className="section-badge">
            <span>Top Picks</span>
          </div>
          <h2 className="display-heading">
            {category === "All" ? "Top Dishes Near You" : `Delicious ${category}`}
          </h2>
          <span className="results-count-badge">
            {sortedFoods.length} {sortedFoods.length === 1 ? "dish" : "dishes"} available
          </span>
        </div>

        {/* Filter / Sort Bar */}
        <div className="display-controls-bar">
          {searchQuery && (
            <div className="active-search-chip">
              <span>Searching: "{searchQuery}"</span>
              <button onClick={() => setSearchQuery("")}>
                <X size={13} />
              </button>
            </div>
          )}

          <div className="sort-dropdown-wrap">
            <SlidersHorizontal size={15} className="sort-icon" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="featured">Sort by: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name-az">Name: A to Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Dishes */}
      {sortedFoods.length > 0 ? (
        <div className="food-display-grid">
          {sortedFoods.map((item) => (
            <FoodItem
              key={item._id}
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
              category={item.category}
            />
          ))}
        </div>
      ) : (
        <div className="no-foods-card animate-fade-in">
          <div className="no-foods-icon-wrap">
            <SearchX size={44} />
          </div>
          <h3>No matching dishes found</h3>
          <p>
            We couldn't find any dishes matching "{searchQuery || category}". Try adjusting your filters or search terms.
          </p>
          <button
            className="reset-filters-btn"
            onClick={() => {
              if (setSearchQuery) setSearchQuery("");
            }}
          >
            Clear Search Filter
          </button>
        </div>
      )}
    </section>
  );
};

export default FoodDisplay;
