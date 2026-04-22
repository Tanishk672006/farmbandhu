const User = require('../models/User');
const Order = require('../models/Order');

exports.updateProfile = async (req, res) => {
  try {
    const { name, location, phone, crops, paymentDetails } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, location, phone, crops, paymentDetails },
      { new: true, select: '-password' }
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllFarmers = async (req, res) => {
  try {
    const farmers = await User.find({ role: 'farmer' }).select('-password');
    res.json(farmers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getFarmerEarnings = async (req, res) => {
  try {
    const orders = await Order.find({ farmerId: req.user._id, status: { $in: ['accepted', 'delivered'] } });
    const total = orders.reduce((sum, o) => sum + o.totalPrice, 0);

    // Monthly breakdown
    const monthly = {};
    orders.forEach(o => {
      const key = new Date(o.createdAt).toLocaleString('default', { month: 'short', year: 'numeric' });
      monthly[key] = (monthly[key] || 0) + o.totalPrice;
    });

    res.json({ total, monthly, orderCount: orders.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
