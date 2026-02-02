const Crop = require('../models/Crop');

// Crop recommendation logic
const cropDatabase = [
  {
    cropName: 'Wheat',
    season: 'Rabi',
    region: ['North', 'Central'],
    soilType: ['Loamy', 'Clay'],
    waterRequirement: 'Medium',
    sowingMonth: [10, 11],
    harvestingMonth: [3, 4],
    expectedYield: '40-50 quintal/hectare',
    profitability: 'High'
  },
  {
    cropName: 'Rice',
    season: 'Kharif',
    region: ['South', 'East'],
    soilType: ['Clay', 'Loamy'],
    waterRequirement: 'High',
    sowingMonth: [6, 7],
    harvestingMonth: [10, 11],
    expectedYield: '50-60 quintal/hectare',
    profitability: 'High'
  },
  {
    cropName: 'Cotton',
    season: 'Kharif',
    region: ['Central', 'South'],
    soilType: ['Loamy', 'Sandy'],
    waterRequirement: 'Medium',
    sowingMonth: [5, 6],
    harvestingMonth: [11, 12],
    expectedYield: '15-20 quintal/hectare',
    profitability: 'Medium'
  },
  {
    cropName: 'Sugarcane',
    season: 'Kharif',
    region: ['North', 'Central', 'South'],
    soilType: ['Loamy', 'Clay'],
    waterRequirement: 'High',
    sowingMonth: [9, 10],
    harvestingMonth: [11, 12],
    expectedYield: '50-60 tons/hectare',
    profitability: 'High'
  },
  {
    cropName: 'Maize',
    season: 'Kharif',
    region: ['North', 'Central'],
    soilType: ['Loamy', 'Sandy'],
    waterRequirement: 'Medium',
    sowingMonth: [5, 6],
    harvestingMonth: [9, 10],
    expectedYield: '30-40 quintal/hectare',
    profitability: 'Medium'
  }
];

// Get crop recommendations
exports.recommendCrops = async (req, res) => {
  try {
    const { soilType, season, region, waterAvailability } = req.body;
    
    let recommendations = cropDatabase.filter(crop => {
      return crop.soilType.includes(soilType) &&
             crop.season === season &&
             crop.region.includes(region);
    });
    
    res.json({
      recommendations,
      count: recommendations.length,
      message: recommendations.length > 0 ? 'Recommendations found' : 'No matching crops'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get crop details
exports.getCropDetails = async (req, res) => {
  try {
    const { cropName } = req.params;
    const crop = cropDatabase.find(c => c.cropName.toLowerCase() === cropName.toLowerCase());
    
    if (!crop) {
      return res.status(404).json({ message: 'Crop not found' });
    }
    
    res.json(crop);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
