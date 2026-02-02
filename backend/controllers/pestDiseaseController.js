// Advanced Feature File - Pest & Disease Module
// This can be implemented as Phase 2 feature

const pestDiseaseData = [
  {
    cropName: 'Wheat',
    pest: 'Armyworm',
    symptoms: 'Leaves have irregular holes, dark specks on leaves',
    prevention: 'Use neem spray, maintain field hygiene',
    treatment: 'Apply recommended insecticide',
    severity: 'High'
  },
  {
    cropName: 'Rice',
    pest: 'Brown Plant Hopper',
    symptoms: 'Yellowing of leaves, hopperburn',
    prevention: 'Balanced fertilizer use',
    treatment: 'Spray carbofuran or quinalphos',
    severity: 'High'
  },
  {
    cropName: 'Cotton',
    disease: 'Leaf Curl Virus',
    symptoms: 'Leaves curl, become brittle',
    prevention: 'Use resistant varieties',
    treatment: 'Remove affected plants',
    severity: 'High'
  }
];

const getPestDisease = async (req, res) => {
  try {
    const { cropName } = req.query;
    const issues = pestDiseaseData.filter(p => p.cropName === cropName);
    
    res.json({
      crop: cropName,
      issues: issues,
      generalPrevention: [
        'Regular field inspection',
        'Crop rotation',
        'Remove infected plants',
        'Use resistant varieties',
        'Maintain proper spacing'
      ]
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getPestDisease };
