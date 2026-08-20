import React, { useContext } from 'react';
import './FoodItem.css';
import { StoreContext } from '../../context/StoreContext';
import { Plus, Minus, Heart, Star } from 'lucide-react';

const FoodItem = ({ id, name, description, price, image, category }) => {
  const { cartItems, addToCart, removeFromCart, url, favorites, toggleFavorite } = useContext(StoreContext);

  const isFavorite = favorites ? favorites.includes(id) : false;
  const itemCount = cartItems[id] || 0;

  return (
    <div className="food-item-card animate-fade-in">
      <div className="food-item-img-container">
        <img
          src={url ? `${url}/images/${image}` : `/images/${image}`}
          alt={name}
          className="food-item-image"
          onError={(e) => {
            e.target.src = '/food_1.png';
          }}
        />

        {/* Category Badge */}
        {category && (
          <span className="food-category-badge">{category}</span>
        )}

        {/* Favorite Heart Button */}
        <button
          className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            if (toggleFavorite) toggleFavorite(id);
          }}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          aria-label="Toggle favorite"
        >
          <Heart size={16} fill={isFavorite ? '#ef4444' : 'none'} color={isFavorite ? '#ef4444' : '#ffffff'} />
        </button>

        {/* Add to Cart Stepper */}
        <div className="food-item-action-overlay">
          {itemCount === 0 ? (
            <button
              className="quick-add-btn"
              onClick={() => addToCart(id)}
              aria-label={`Add ${name} to cart`}
            >
              <Plus size={16} strokeWidth={2.5} />
              <span>Add</span>
            </button>
          ) : (
            <div className="food-item-counter animate-fade-in">
              <button
                className="counter-btn minus-btn"
                onClick={() => removeFromCart(id)}
                aria-label="Decrease quantity"
              >
                <Minus size={14} strokeWidth={3} />
              </button>
              <span className="counter-value">{itemCount}</span>
              <button
                className="counter-btn plus-btn"
                onClick={() => addToCart(id)}
                aria-label="Increase quantity"
              >
                <Plus size={14} strokeWidth={3} />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="food-item-info">
        <div className="food-item-title-row">
          <h3 className="food-item-name">{name}</h3>
          <div className="food-rating-pill">
            <Star size={13} fill="#f59e0b" color="#f59e0b" />
            <span>4.8</span>
          </div>
        </div>

        <p className="food-item-desc">{description}</p>

        <div className="food-item-bottom">
          <div className="price-tag-wrap">
            <span className="currency-symbol">$</span>
            <span className="food-item-price">{Number(price).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodItem;
