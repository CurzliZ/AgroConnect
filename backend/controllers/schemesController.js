const Scheme = require('../models/Scheme');

// Sample schemes data
const schemesDatabase = [
  {
    schemeId: 'PM-KISAN',
    name: 'Pradhan Mantri Kisan Samman Nidhi',
    ministry: 'Ministry of Agriculture',
    description: 'Direct income support to all landholding farmer families',
    eligibility: ['Landholding farmers', 'Indian citizens'],
    benefits: ['₹6000 per year in 3 installments'],
    subsidy: '₹6000/year',
    documents: ['Aadhar Card', 'Land ownership proof', 'Bank details'],
    applicationLink: 'https://pmkisan.gov.in',
    state: ['All States']
  },
  {
    schemeId: 'FASAL-BIMA',
    name: 'Pradhan Mantri Fasal Bima Yojana',
    ministry: 'Ministry of Agriculture',
    description: 'Crop insurance scheme for farmers',
    eligibility: ['All farmers', 'Tenant farmers'],
    benefits: ['Crop loss insurance coverage'],
    subsidy: 'Subsidized premiums (50-75%)',
    documents: ['Land records', 'Crop registration', 'Aadhar'],
    applicationLink: 'https://pmfby.gov.in',
    state: ['All States']
  },
  {
    schemeId: 'SOIL-HEALTH',
    name: 'Soil Health Card Scheme',
    ministry: 'Ministry of Agriculture',
    description: 'Distribute soil health cards to farmers',
    eligibility: ['All farmers'],
    benefits: ['Free soil testing', 'Nutrient recommendations'],
    subsidy: 'Free service',
    documents: ['Land details', 'Soil samples'],
    applicationLink: 'https://soilhealth.dac.gov.in',
    state: ['All States']
  },
  {
    schemeId: 'DRIP-IRRIGATION',
    name: 'Pradhan Mantri Krishi Sinchayee Yojana',
    ministry: 'Ministry of Agriculture',
    description: 'Subsidy for drip and sprinkler irrigation',
    eligibility: ['Farmers with irrigation-capable land'],
    benefits: ['50-80% subsidy on equipment'],
    subsidy: 'Up to 80% subsidy',
    documents: ['Land records', 'Income certificate', 'Aadhar'],
    applicationLink: 'https://pmksy.gov.in',
    state: ['All States']
  }
];

// Get all schemes
exports.getAllSchemes = async (req, res) => {
  try {
    res.json({
      schemes: schemesDatabase,
      total: schemesDatabase.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search schemes
exports.searchSchemes = async (req, res) => {
  try {
    const { keyword, state } = req.query;
    
    let results = schemesDatabase;
    
    if (keyword) {
      results = results.filter(scheme =>
        scheme.name.toLowerCase().includes(keyword.toLowerCase()) ||
        scheme.description.toLowerCase().includes(keyword.toLowerCase())
      );
    }
    
    if (state) {
      results = results.filter(scheme => scheme.state.includes(state));
    }
    
    res.json({ schemes: results, count: results.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get scheme details
exports.getSchemeDetails = async (req, res) => {
  try {
    const { schemeId } = req.params;
    const scheme = schemesDatabase.find(s => s.schemeId === schemeId);
    
    if (!scheme) {
      return res.status(404).json({ message: 'Scheme not found' });
    }
    
    res.json(scheme);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
