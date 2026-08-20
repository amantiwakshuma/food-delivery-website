import userModel from "../models/userModel.js";
import { isMongoDBConnected, inMemoryDB } from "../config/db.js";

// add items to user cart
const addToCart = async (req, res) => {
  try {
    if (!isMongoDBConnected) {
      let user = inMemoryDB.users.find(u => u._id === req.userId);
      if (!user) {
        // create temporary user entry if not found
        user = { _id: req.userId, cartData: {} };
        inMemoryDB.users.push(user);
      }
      if (!user.cartData) user.cartData = {};
      if (!user.cartData[req.body.itemId]) {
        user.cartData[req.body.itemId] = 1;
      } else {
        user.cartData[req.body.itemId] += 1;
      }
      return res.json({ success: true, message: "Added To Cart" });
    }

    let userData = await userModel.findById(req.userId);
    let cartData = await userData.cartData;

    if (!cartData[req.body.itemId]) {
      cartData[req.body.itemId] = 1;
    } else {
      cartData[req.body.itemId] += 1;
    }
    await userModel.findByIdAndUpdate(req.userId, { cartData });
    res.json({ success: true, message: "Added To Cart" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// remove items from user cart
const removeFromCart = async (req, res) => {
  try {
    if (!isMongoDBConnected) {
      let user = inMemoryDB.users.find(u => u._id === req.userId);
      if (user && user.cartData && user.cartData[req.body.itemId] > 0) {
        user.cartData[req.body.itemId] -= 1;
      }
      return res.json({ success: true, message: "Removed from cart" });
    }

    let userData = await userModel.findById(req.userId);
    let cartData = await userData.cartData;

    if (cartData[req.body.itemId] > 0) {
      cartData[req.body.itemId] -= 1;
    }
    await userModel.findByIdAndUpdate(req.userId, { cartData });
    res.json({ success: true, message: "Removed from cart" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// fetch user cart data
const getCart = async (req, res) => {
  try {
    if (!isMongoDBConnected) {
      let user = inMemoryDB.users.find(u => u._id === req.userId);
      let cartData = (user && user.cartData) ? user.cartData : {};
      return res.json({ success: true, cartData });
    }

    let userData = await userModel.findById(req.userId);
    let cartData = await userData.cartData;
    res.json({ success: true, cartData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

export { addToCart, removeFromCart, getCart };
