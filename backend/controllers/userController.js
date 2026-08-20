import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import validator from "validator";
import { isMongoDBConnected, inMemoryDB } from "../config/db.js";

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "food_delivery_jwt_secret_key");
};

// LOGIN USER
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!isMongoDBConnected) {
      const user = inMemoryDB.users.find(u => u.email === email);
      if (!user) {
        return res.json({ success: false, message: "User doesn't exist" });
      }
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.json({ success: false, message: "Invalid credentials" });
      }
      const token = createToken(user._id);
      return res.json({ success: true, token });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User doesn't exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const token = createToken(user._id);
    res.json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// REGISTER USER
const registerUser = async (req, res) => {
  const { name, password, email } = req.body;
  try {
    // validating email format & strong password
    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Please enter a valid email"
      });
    }

    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Please enter a strong password"
      });
    }

    // hashing user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    if (!isMongoDBConnected) {
      const exists = inMemoryDB.users.find(u => u.email === email);
      if (exists) {
        return res.json({ success: false, message: "User already exists" });
      }
      const newUser = {
        _id: String(Date.now()),
        name,
        email,
        password: hashedPassword,
        cartData: {}
      };
      inMemoryDB.users.push(newUser);
      const token = createToken(newUser._id);
      return res.send({ success: true, token });
    }

    // checking if user already exists
    const exists = await userModel.findOne({ email });
    if (exists) {
      return res.json({
        success: false,
        message: "User already exists"
      });
    }

    const newUser = new userModel({
      name: name,
      email: email,
      password: hashedPassword
    });

    const user = await newUser.save();
    const token = createToken(user._id);
    res.send({ success: true, token });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

export { loginUser, registerUser };
