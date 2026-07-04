import ordermodel from "../models/ordermodel.js";
import cart from "../models/cart.js";
import productmodel from "../models/productmodel.js";

export const createOrder = async (req, res) => {
  try {
    const { address, phoneno } = req.body;

    const cartdata = await cart.findOne({ user: req.user._id });

    if (!cartdata || cartdata.products.length === 0) {
      return res.status(404).json({ message: "Cart empty" });
    }

    for (const item of cartdata.products) {
      const product = await productmodel.findById(item.product);

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      if (product.Stock < item.quantity) {
        return res.status(400).json({
          message: `${product.Name} has insufficient stock`,
        });
      }

      product.Stock -= item.quantity;
      await product.save();
    }

    const order = await ordermodel.create({
      user: req.user._id,
      products: cartdata.products,
      address,
      phoneno,
      totalprice: cartdata.totalprice,
      paymentStatus: "pending",
    });

    await cart.findOneAndDelete({ user: req.user._id });

    const populatedOrder = await ordermodel
      .findById(order._id)
      .populate("user", "name email")
      .populate("products.product");

    res.status(201).json(populatedOrder);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Order failed" });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const orders = await ordermodel
      .find({ user: req.user._id })
      .populate("user", "name email")
      .populate("products.product");

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await ordermodel
      .find()
      .populate("user", "name email")
      .populate("products.product");

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const order = await ordermodel.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = req.body.status || order.status;
    const updatedOrder = await order.save();

    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// controllers/ordercontroller.js

export const updatePaymentStatus = async (req, res) => {
  try {
    const orderId = req.params.id;

    const order = await ordermodel.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.paymentStatus = "paid";
    await order.save();

    res.json({ message: "Payment successful", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const deleteOrder = async (req, res) => {
  try {
    const order = await ordermodel.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    await order.deleteOne();
    res.json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
