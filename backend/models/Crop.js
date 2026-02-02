const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
  cropName: String,
  season: String,
  region: String,
  soilType: [String],
  waterRequirement: String,
  sowingMonth: [Number],
  harvestingMonth: [Number],
  expectedYield: String,
  fertilizer: Object,
  pestsDiseases: [String],
  marketPriceRange: Object,
  profitability: String
});

module.exports = mongoose.model('Crop', cropSchema);
