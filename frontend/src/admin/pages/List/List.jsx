import React, { useEffect, useState } from 'react';
import './List.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Trash2, Utensils, Search, Tag, DollarSign, Package } from 'lucide-react';

const List = ({ url }) => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const fetchList = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${url}/api/food/list`);
      if (response.data && response.data.success) {
        setList(response.data.data);
      } else {
        toast.error('Failed to load menu list');
      }
    } catch (err) {
      console.error('Error fetching list:', err);
      toast.error('Error connecting to server');
    } finally {
      setLoading(false);
    }
  };

  const removeFood = async (foodId, foodName) => {
    if (!window.confirm(`Are you sure you want to remove "${foodName || 'this item'}" from the menu?`)) {
      return;
    }
    try {
      const response = await axios.post(`${url}/api/food/remove`, { id: foodId });
      if (response.data && response.data.success) {
        toast.success(response.data.message || 'Item removed successfully');
        await fetchList();
      } else {
        toast.error(response.data?.message || 'Failed to remove item');
      }
    } catch (err) {
      console.error('Error removing food:', err);
      toast.error('Error deleting item');
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const filteredList = list.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (item.category && item.category.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const categories = ['All', ...new Set(list.map((item) => item.category).filter(Boolean))];

  return (
    <div className="admin-list-page animate-fade-in">
      <div className="admin-page-header">
        <div>
          <h2>All Menu Items ({list.length})</h2>
          <p>Manage, search, and delete live menu dishes.</p>
        </div>
      </div>

      {/* Control Bar: Search & Category Filter */}
      <div className="list-controls-bar">
        <div className="search-input-wrap">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search dish by name or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="category-select-wrap">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Items Table Container */}
      <div className="list-table-container">
        <div className="list-table-header">
          <span>Dish</span>
          <span>Category</span>
          <span>Price</span>
          <span>Action</span>
        </div>

        {loading ? (
          <div className="list-loading-state">
            <div className="orders-spinner"></div>
            <p>Loading menu items...</p>
          </div>
        ) : filteredList.length === 0 ? (
          <div className="list-empty-state">
            <Package size={42} />
            <p>No dishes found matching your query.</p>
          </div>
        ) : (
          <div className="list-table-body">
            {filteredList.map((item) => (
              <div key={item._id} className="list-row-item">
                <div className="dish-info-col">
                  <img
                    src={`${url}/images/` + item.image}
                    alt={item.name}
                    className="dish-thumb-img"
                    onError={(e) => { e.target.src = '/food_1.png'; }}
                  />
                  <div>
                    <h4 className="dish-title">{item.name}</h4>
                    <p className="dish-desc-short">{item.description}</p>
                  </div>
                </div>

                <div className="dish-category-col">
                  <span className="cat-chip">{item.category}</span>
                </div>

                <div className="dish-price-col">
                  <strong>${Number(item.price).toFixed(2)}</strong>
                </div>

                <div className="dish-action-col">
                  <button
                    onClick={() => removeFood(item._id, item.name)}
                    className="delete-item-btn"
                    title="Delete item from menu"
                    aria-label="Delete item"
                  >
                    <Trash2 size={16} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default List;
