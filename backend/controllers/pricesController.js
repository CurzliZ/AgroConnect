const Price = require('../models/Price');

// Sample market data
const pricesDatabase = [
  { cropName: 'Wheat', mandi: 'Delhi Mandi', state: 'Delhi', price: 2200, unit: '₹/quintal', trend: 'Up' },
  { cropName: 'Wheat', mandi: 'Madhya Pradesh Mandi', state: 'MP', price: 2100, unit: '₹/quintal', trend: 'Down' },
  { cropName: 'Rice', mandi: 'Delhi Mandi', state: 'Delhi', price: 3500, unit: '₹/quintal', trend: 'Stable' },
  { cropName: 'Rice', mandi: 'Punjab Mandi', state: 'Punjab', price: 3400, unit: '₹/quintal', trend: 'Down' },
  { cropName: 'Cotton', mandi: 'Gujarat Mandi', state: 'Gujarat', price: 5800, unit: '₹/quintal', trend: 'Up' },
  { cropName: 'Sugarcane', mandi: 'Uttar Pradesh', state: 'UP', price: 290, unit: '₹/kg', trend: 'Stable' },
  { cropName: 'Maize', mandi: 'Haryana Mandi', state: 'Haryana', price: 1800, unit: '₹/quintal', trend: 'Up' }
];

// Get prices for a crop
exports.getCropPrices = async (req, res) => {
  try {
    const { cropName, state } = req.query;
    
    let prices = pricesDatabase;
    
    if (cropName) {
      prices = prices.filter(p => p.cropName.toLowerCase() === cropName.toLowerCase());
    }
    
    if (state) {
      prices = prices.filter(p => p.state === state);
    }
    
    res.json({
      crop: cropName,
      prices,
      bestPrice: prices.length > 0 ? Math.max(...prices.map(p => p.price)) : 0,
      averagePrice: prices.length > 0 ? (prices.reduce((a, p) => a + p.price, 0) / prices.length).toFixed(2) : 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all mandis prices
exports.getAllPrices = async (req, res) => {
  try {
    res.json({ prices: pricesDatabase });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get price trends
exports.getPriceTrends = async (req, res) => {
  try {
    const { cropName } = req.query;
    
    const trends = pricesDatabase.filter(p => 
      p.cropName.toLowerCase() === (cropName || '').toLowerCase()
    );
    
    res.json({
      crop: cropName,
      trends,
      historicalData: [
        { date: '2024-01-10', price: 2000 },
        { date: '2024-01-15', price: 2100 },
        { date: '2024-01-20', price: 2200 }
      ]
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
