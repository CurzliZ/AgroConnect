const Weather = require('../models/Weather');

// Mock weather data for multiple locations
const mockWeatherData = {
  'Delhi': {
    temperature: 35,
    humidity: 45,
    rainfall: 0,
    windSpeed: 12,
    condition: 'Sunny',
    forecast: [
      { day: 1, temp: 35, condition: 'Sunny' },
      { day: 2, temp: 34, condition: 'Partly Cloudy' },
      { day: 3, temp: 32, condition: 'Rainy' }
    ]
  },
  'Mumbai': {
    temperature: 32,
    humidity: 70,
    rainfall: 5,
    windSpeed: 15,
    condition: 'Partly Cloudy',
    forecast: [
      { day: 1, temp: 32, condition: 'Rainy' },
      { day: 2, temp: 31, condition: 'Rainy' },
      { day: 3, temp: 30, condition: 'Cloudy' }
    ]
  },
  'Bangalore': {
    temperature: 28,
    humidity: 65,
    rainfall: 2,
    windSpeed: 10,
    condition: 'Cloudy',
    forecast: [
      { day: 1, temp: 28, condition: 'Cloudy' },
      { day: 2, temp: 27, condition: 'Rainy' },
      { day: 3, temp: 26, condition: 'Rainy' }
    ]
  }
};

// Get weather for location
exports.getWeather = async (req, res) => {
  try {
    const { location } = req.query;
    
    if (!location) {
      return res.status(400).json({ message: 'Location required' });
    }
    
    // Return mock data
    const weatherData = mockWeatherData[location] || {
      temperature: 30,
      humidity: 60,
      rainfall: 0,
      windSpeed: 10,
      condition: 'Clear',
      forecast: []
    };
    
    res.json({
      location,
      ...weatherData,
      timestamp: new Date()
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get weather alerts
exports.getAlerts = async (req, res) => {
  try {
    const { location } = req.query;
    
    const alerts = [];
    if (location === 'Delhi') {
      alerts.push('Heat wave alert: Temperature may reach 40°C');
    } else if (location === 'Mumbai') {
      alerts.push('Heavy rainfall expected in next 24 hours');
    }
    
    res.json({ location, alerts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
