const mongoose = require('mongoose');

const weatherSchema = new mongoose.Schema({
  location: String,
  latitude: Number,
  longitude: Number,
  temperature: Number,
  humidity: Number,
  rainfall: Number,
  windSpeed: Number,
  condition: String,
  forecast: Array,
  alerts: [String],
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Weather', weatherSchema);
