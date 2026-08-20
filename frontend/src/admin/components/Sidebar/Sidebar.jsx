import React from 'react';
import './Sidebar.css';
import { NavLink } from 'react-router-dom';
import { PlusCircle, ListOrdered, ShoppingBag } from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-options">
        <NavLink to="/admin/add" className="admin-sidebar-option">
          <PlusCircle size={20} />
          <span className="sidebar-label">Add New Item</span>
        </NavLink>
        <NavLink to="/admin/list" className="admin-sidebar-option">
          <ListOrdered size={20} />
          <span className="sidebar-label">All Menu Items</span>
        </NavLink>
        <NavLink to="/admin/orders" className="admin-sidebar-option">
          <ShoppingBag size={20} />
          <span className="sidebar-label">Customer Orders</span>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
