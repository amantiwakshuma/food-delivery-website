import React, { useState } from 'react';
import './Add.css';
import { assets } from '../../assets/assets';
import axios from 'axios';
import { toast } from 'react-toastify';
import { UploadCloud, PlusCircle, DollarSign, Utensils, Tag, FileText, Check } from 'lucide-react';

const Add = ({ url }) => {
  const [image, setImage] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Salad',
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    if (!image) {
      toast.error('Please upload an item image');
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('description', data.description);
      formData.append('price', Number(data.price));
      formData.append('category', data.category);
      formData.append('image', image);

      const response = await axios.post(`${url}/api/food/add`, formData);

      if (response.data && response.data.success) {
        setData({
          name: '',
          description: '',
          price: '',
          category: 'Salad',
        });
        setImage(false);
        toast.success(response.data.message || 'Food item added successfully!');
      } else {
        toast.error(response.data?.message || 'Failed to add food item');
      }
    } catch (error) {
      console.error('Error adding food:', error);
      toast.error('Server error while adding food item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-add-page animate-fade-in">
      <div className="admin-page-header">
        <h2>Add New Dish</h2>
        <p>Create a new menu item with pricing, category, and delicious imagery.</p>
      </div>

      <div className="add-form-card">
        <form onSubmit={onSubmitHandler} className="add-dish-form">
          {/* Image Upload Area */}
          <div className="form-group">
            <label className="form-label">
              <UploadCloud size={16} /> Dish Image
            </label>
            <label htmlFor="image-upload" className={`image-dropzone ${image ? 'has-preview' : ''}`}>
              {image ? (
                <div className="preview-wrap">
                  <img src={URL.createObjectURL(image)} alt="Preview" className="image-preview" />
                  <div className="change-overlay">
                    <span>Click to change image</span>
                  </div>
                </div>
              ) : (
                <div className="dropzone-placeholder">
                  <div className="upload-icon-circle">
                    <UploadCloud size={32} />
                  </div>
                  <span className="dropzone-text">Click or drag image to upload</span>
                  <span className="dropzone-sub">PNG, JPG, WEBP up to 5MB</span>
                </div>
              )}
              <input
                onChange={(e) => setImage(e.target.files[0])}
                type="file"
                id="image-upload"
                accept="image/*"
                hidden
                required
              />
            </label>
          </div>

          {/* Dish Name */}
          <div className="form-group">
            <label className="form-label">
              <Utensils size={16} /> Dish Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Greek Salad with Feta"
              value={data.name}
              onChange={onChangeHandler}
              required
              className="admin-input"
            />
          </div>

          {/* Dish Description */}
          <div className="form-group">
            <label className="form-label">
              <FileText size={16} /> Description & Ingredients
            </label>
            <textarea
              name="description"
              placeholder="Describe the flavors, fresh ingredients, and dietary details..."
              value={data.description}
              onChange={onChangeHandler}
              rows="4"
              required
              className="admin-textarea"
            />
          </div>

          {/* Category & Price Row */}
          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label">
                <Tag size={16} /> Category
              </label>
              <select
                name="category"
                value={data.category}
                onChange={onChangeHandler}
                className="admin-select"
              >
                <option value="Salad">Salad</option>
                <option value="Rolls">Rolls</option>
                <option value="Deserts">Deserts</option>
                <option value="Sandwich">Sandwich</option>
                <option value="Cake">Cake</option>
                <option value="Pure Veg">Pure Veg</option>
                <option value="Pasta">Pasta</option>
                <option value="Noodles">Noodles</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                <DollarSign size={16} /> Price ($ USD)
              </label>
              <input
                type="number"
                step="0.01"
                min="0.5"
                name="price"
                placeholder="14.99"
                value={data.price}
                onChange={onChangeHandler}
                required
                className="admin-input"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button type="submit" disabled={loading} className="admin-submit-btn">
            <PlusCircle size={18} />
            <span>{loading ? 'Adding Dish...' : 'Publish Dish to Menu'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Add;
