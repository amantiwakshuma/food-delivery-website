import foodModel from "../models/foodModel.js";
import fs from 'fs';
import { isMongoDBConnected, inMemoryDB } from "../config/db.js";

// add food item
const addFood = async (req, res) => {
  let image_filename = req.file ? `${req.file.filename}` : "food_1.png";

  if (!isMongoDBConnected) {
    const newFood = {
      _id: String(Date.now()),
      name: req.body.name,
      description: req.body.description,
      price: Number(req.body.price),
      category: req.body.category,
      image: image_filename
    };
    inMemoryDB.foods.push(newFood);
    return res.json({ success: true, message: "Food Added" });
  }

  const food = new foodModel({
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    category: req.body.category,
    image: image_filename
  });

  try {
    await food.save();
    res.json({ success: true, message: "Food Added" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// all food list
const listFood = async (req, res) => {
  if (!isMongoDBConnected) {
    return res.json({ success: true, data: inMemoryDB.foods });
  }

  try {
    const foods = await foodModel.find({});
    if (!foods || foods.length === 0) {
      return res.json({ success: true, data: inMemoryDB.foods });
    }
    res.json({ success: true, data: foods });
  } catch (error) {
    console.log(error);
    res.json({ success: true, data: inMemoryDB.foods });
  }
};

// remove food item
const removeFood = async (req, res) => {
  if (!isMongoDBConnected) {
    const id = req.body.id;
    const foodIndex = inMemoryDB.foods.findIndex(f => f._id === id);
    if (foodIndex !== -1) {
      const removed = inMemoryDB.foods.splice(foodIndex, 1)[0];
      try { fs.unlink(`uploads/${removed.image}`, () => {}); } catch {}
    }
    return res.json({ success: true, message: "Food removed" });
  }

  try {
    const food = await foodModel.findById(req.body.id);
    if (food && food.image) {
      fs.unlink(`uploads/${food.image}`, () => {});
    }
    await foodModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "Food removed" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

export { addFood, listFood, removeFood };
