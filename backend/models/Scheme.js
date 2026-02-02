const mongoose = require('mongoose');

const schemeSchema = new mongoose.Schema({
  schemeId: { type: String, unique: true },
  name: String,
  ministry: String,
  description: String,
  eligibility: [String],
  benefits: [String],
  subsidy: String,
  documents: [String],
  applicationLink: String,
  lastUpdated: Date,
  state: [String]
});

module.exports = mongoose.model('Scheme', schemeSchema);
