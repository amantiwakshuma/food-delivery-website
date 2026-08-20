import orderModel from '../models/orderModel.js';
import userModel from '../models/userModel.js';
import Stripe from 'stripe';
import { isMongoDBConnected, inMemoryDB } from "../config/db.js";

let stripeClient = null;
const getStripe = () => {
  const stripeKey = (process.env.STRIPE_SECRET_KEY || process.env.STRIPE_KEY || "").trim();
  if (stripeKey) {
    if (!stripeClient || stripeClient._key !== stripeKey) {
      stripeClient = new Stripe(stripeKey);
      stripeClient._key = stripeKey;
    }
    return stripeClient;
  }
  return null;
};

// placing user order for frontend
const placeOrder = async (req, res) => {
  const host = req.get('host') || 'localhost:3000';
  const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'http';
  const frontend_url = req.headers.origin || `${protocol}://${host}`;

  try {
    const orderId = String(Date.now());
    const newOrderData = {
      _id: orderId,
      userId: req.userId,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address,
      status: "Food Processing",
      date: new Date(),
      payment: false
    };

   const stripe = getStripe();

console.log("========== STRIPE DEBUG ==========");
console.log("Stripe exists:", !!stripe);
console.log("STRIPE_SECRET_KEY exists:", !!process.env.STRIPE_SECRET_KEY);
console.log("STRIPE_KEY exists:", !!process.env.STRIPE_KEY);
console.log("==================================");

    if (!isMongoDBConnected) {
      inMemoryDB.orders.push(newOrderData);
      const user = inMemoryDB.users.find(u => u._id === req.userId);
      if (user) user.cartData = {};

      if (stripe) {
        try {
          const lineItems = req.body.items.map((item) => {
            const productData = { name: item.name };
            if (item.description) productData.description = item.description.slice(0, 200);
            return {
              price_data: {
                currency: 'usd',
                product_data: productData,
                unit_amount: Math.round(Number(item.price) * 100),
              },
              quantity: Number(item.quantity) || 1,
            };
          });

          // Add delivery fee if applicable
          const subtotal = req.body.items.reduce((acc, it) => acc + (Number(it.price) * (Number(it.quantity) || 1)), 0);
          const deliveryFee = subtotal >= 30 ? 0 : 2;
          if (deliveryFee > 0) {
            lineItems.push({
              price_data: {
                currency: 'usd',
                product_data: { name: 'Express Delivery Fee' },
                unit_amount: deliveryFee * 100,
              },
              quantity: 1,
            });
          }

          const session = await stripe.checkout.sessions.create({
            line_items: lineItems,
            mode: 'payment',
            success_url: `${frontend_url}/verify?success=true&orderId=${orderId}`,
            cancel_url: `${frontend_url}/verify?success=false&orderId=${orderId}`,
          });

          return res.json({ success: true, session_url: session.url });
        } catch (stripeErr) {
          console.error("Stripe Checkout Error:", stripeErr);
          return res.status(400).json({ 
            success: false, 
            message: `Stripe Payment Error: ${stripeErr.message || 'Invalid Stripe configuration or API key'}` 
          });
        }
      }

      // If no Stripe Secret Key provided in environment, inform or provide verify url
      return res.json({
        success: true,
        session_url: `${frontend_url}/verify?success=true&orderId=${orderId}`,
        message: "Order placed in simulation mode (set STRIPE_SECRET_KEY in .env for live Stripe checkout)"
      });
    }

    const newOrder = new orderModel({
      userId: req.userId,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address,
    });
    await newOrder.save();
    await userModel.findByIdAndUpdate(req.userId, { cartData: {} });

    if (stripe) {
      try {
        const lineItems = req.body.items.map((item) => {
          const productData = { name: item.name };
          if (item.description) productData.description = item.description.slice(0, 200);
          return {
            price_data: {
              currency: 'usd',
              product_data: productData,
              unit_amount: Math.round(Number(item.price) * 100),
            },
            quantity: Number(item.quantity) || 1,
          };
        });

        const subtotal = req.body.items.reduce((acc, it) => acc + (Number(it.price) * (Number(it.quantity) || 1)), 0);
        const deliveryFee = subtotal >= 30 ? 0 : 2;
        if (deliveryFee > 0) {
          lineItems.push({
            price_data: {
              currency: 'usd',
              product_data: { name: 'Express Delivery Fee' },
              unit_amount: deliveryFee * 100,
            },
            quantity: 1,
          });
        }

        const session = await stripe.checkout.sessions.create({
          line_items: lineItems,
          mode: 'payment',
          success_url: `${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
          cancel_url: `${frontend_url}/verify?success=false&orderId=${newOrder._id}`,
        });

        return res.json({ success: true, session_url: session.url });
      } catch (stripeErr) {
        console.error("Stripe Checkout Error:", stripeErr);
        return res.status(400).json({ 
          success: false, 
          message: `Stripe Payment Error: ${stripeErr.message || 'Invalid Stripe configuration or API key'}` 
        });
      }
    }

    // Fallback if Stripe key is not configured: simulate checkout direct to verify
    return res.json({
      success: true,
      session_url: `${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
      message: "Order placed in simulation mode (set STRIPE_SECRET_KEY in .env for live Stripe checkout)"
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message || "Error processing order" });
  }
};

const verifyOrder = async (req, res) => {
  const { orderId, success } = req.body;
  try {
    if (!isMongoDBConnected) {
      const order = inMemoryDB.orders.find(o => o._id === orderId);
      if (success === "true" || success === true) {
        if (order) order.payment = true;
        return res.json({ success: true, message: "Payment Successful" });
      } else {
        const idx = inMemoryDB.orders.findIndex(o => o._id === orderId);
        if (idx !== -1) inMemoryDB.orders.splice(idx, 1);
        return res.json({ success: false, message: "Payment Failed" });
      }
    }

    if (success === "true" || success === true) {
      await orderModel.findByIdAndUpdate(orderId, { payment: true });
      res.json({ success: true, message: "Payment Successful" });
    } else {
      await orderModel.findByIdAndDelete(orderId);
      res.json({ success: false, message: "Payment Failed" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// user orders for frontend
const userOrders = async (req, res) => {
  try {
    if (!isMongoDBConnected) {
      const orders = inMemoryDB.orders.filter(o => o.userId === req.userId);
      return res.json({ success: true, data: orders });
    }

    const orders = await orderModel.find({ userId: req.userId });
    res.json({ success: true, data: orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// Listing orders for admin panel
const listOrders = async (req, res) => {
  try {
    if (!isMongoDBConnected) {
      return res.json({ success: true, data: inMemoryDB.orders });
    }

    const orders = await orderModel.find({});
    res.json({ success: true, data: orders });
  } catch (error) {
    console.log(error);
    res.json({ success: true, data: inMemoryDB.orders });
  }
};

// api for updating order status
const updateStatus = async (req, res) => {
  try {
    if (!isMongoDBConnected) {
      const order = inMemoryDB.orders.find(o => o._id === req.body.orderId);
      if (order) order.status = req.body.status;
      return res.json({ success: true, message: "status updated" });
    }

    await orderModel.findByIdAndUpdate(req.body.orderId, { status: req.body.status });
    res.json({ success: true, message: "status updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

export { placeOrder, verifyOrder, userOrders, listOrders, updateStatus };
