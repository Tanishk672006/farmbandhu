const Complaint = require('../models/Complaint');

const classifyComplaint = (message) => {
  const msg = message.toLowerCase();
  if (msg.includes('price') || msg.includes('overcharge') || msg.includes('expensive')) return 'Pricing';
  if (msg.includes('quality') || msg.includes('bad') || msg.includes('rotten') || msg.includes('damaged')) return 'Quality';
  if (msg.includes('delivery') || msg.includes('late') || msg.includes('delay')) return 'Delivery';
  if (msg.includes('fraud') || msg.includes('scam') || msg.includes('fake')) return 'Fraud';
  if (msg.includes('payment') || msg.includes('refund') || msg.includes('money')) return 'Payment';
  return 'General';
};

exports.createComplaint = async (req, res) => {
  try {
    const { message } = req.body;
    const category = classifyComplaint(message);
    const complaint = await Complaint.create({
      userId: req.user._id,
      userName: req.user.name,
      userRole: req.user.role,
      message,
      category
    });
    res.status(201).json(complaint);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.resolveComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status: 'resolved' },
      { new: true }
    );
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
    res.json(complaint);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUserComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
