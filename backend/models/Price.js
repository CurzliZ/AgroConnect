const mongoose = require('mongoose');

const priceSchema = new mongoose.Schema({
  cropName: String,
  mandi: String,
  state: String,
  price: Number,
  unit: String,
  date: { type: Date, default: Date.now },
  trend: String
});

module.exports = mongoose.model('Price', priceSchema);
