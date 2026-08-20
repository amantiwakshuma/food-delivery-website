import React, { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import { Route, Routes, useLocation, Navigate } from "react-router-dom";
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import Footer from "./components/Footer/Footer";
import LoginPopup from "./components/LoginPopup/LoginPopup";
import Verify from "./pages/Verify/Verify";
import MyOrders from "./pages/MyOrders/MyOrders";

// Admin components
import AdminNavbar from "./admin/components/Navbar/Navbar";
import AdminSidebar from "./admin/components/Sidebar/Sidebar";
import Add from "./admin/pages/Add/Add";
import List from "./admin/pages/List/List";
import Orders from "./admin/pages/Orders/Orders";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin") || 
                       location.pathname === "/add" || 
                       location.pathname === "/list" || 
                       location.pathname === "/orders";
  const url = "";

  if (isAdminRoute) {
    return (
      <div className="admin-app-root">
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />
        <AdminNavbar />
        <div className="app-content" style={{ display: 'flex', minHeight: 'calc(100vh - 70px)', background: 'var(--bg-primary)' }}>
          <AdminSidebar />
          <main style={{ flex: 1, padding: '32px 4%', overflowX: 'auto' }}>
            <Routes>
              <Route path="/admin" element={<Navigate to="/admin/add" replace />} />
              <Route path="/admin/add" element={<Add url={url} />} />
              <Route path="/admin/list" element={<List url={url} />} />
              <Route path="/admin/orders" element={<Orders url={url} />} />
              <Route path="/add" element={<Add url={url} />} />
              <Route path="/list" element={<List url={url} />} />
              <Route path="/orders" element={<Orders url={url} />} />
            </Routes>
          </main>
        </div>
      </div>
    );
  }

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></>}
      <div className="app">
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/myorders" element={<MyOrders />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
};

export default App;
