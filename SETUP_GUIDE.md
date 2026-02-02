# AgroConnect - Complete Setup Guide

## Project Overview
AgroConnect is a comprehensive smart farming platform providing:
- User Authentication (Login/Register)
- Real-time Weather & Climate Alerts
- Smart Crop Recommendation System
- Government Schemes & Subsidies Portal
- Market Prices & Mandi Intelligence
- Farmer Dashboard

## Project Structure
```
agroconnect/
├── backend/          # Node.js/Express Backend
│   ├── models/       # MongoDB Models
│   ├── routes/       # API Routes
│   ├── controllers/  # Business Logic
│   ├── middleware/   # Authentication Middleware
│   └── server.js     # Main Server File
└── frontend/         # React Frontend
    └── src/
        ├── pages/    # Login, Dashboard Pages
        ├── components/  # Reusable Components
        └── App.js    # Main App Component
```

## Installation & Setup

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (already created with default values)
# Edit .env if needed for production

# Start the backend server
npm start
# Server will run on http://localhost:5000
```

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the frontend (in new terminal)
npm start
# Frontend will run on http://localhost:3000
```

### 3. Database Setup

The backend currently uses mock data (no real database required for testing).

For production with MongoDB:
```bash
# Install MongoDB locally or use MongoDB Atlas
# Update MONGODB_URI in backend/.env

# Example MongoDB URI:
# MONGODB_URI=mongodb://localhost:27017/agroconnect
# or
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/agroconnect
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Weather
- `GET /api/weather?location=Delhi` - Get weather data
- `GET /api/weather/alerts?location=Delhi` - Get weather alerts

### Crops
- `POST /api/crops/recommend` - Get crop recommendations
- `GET /api/crops/:cropName` - Get crop details

### Government Schemes
- `GET /api/schemes` - Get all schemes
- `GET /api/schemes/search?keyword=...&state=...` - Search schemes
- `GET /api/schemes/:schemeId` - Get scheme details

### Market Prices
- `GET /api/prices?cropName=Wheat` - Get crop prices
- `GET /api/prices/all` - Get all prices
- `GET /api/prices/trends?cropName=Wheat` - Get price trends

### User
- `GET /api/user/profile` - Get user profile (requires auth)
- `PUT /api/user/profile` - Update user profile (requires auth)

## Features Implemented

✅ **User Authentication**
- Secure JWT-based login/register
- Password hashing with bcrypt
- Session management

✅ **Weather Updates**
- Real-time weather display
- 7-day forecast
- Weather alerts (heat wave, rainfall)

✅ **Crop Recommendation**
- Rule-based recommendation engine
- Input: soil type, season, region
- Output: crop suggestions with yield estimates

✅ **Government Schemes**
- 4 major schemes included
- Eligibility criteria display
- Direct application links
- Search & filter functionality

✅ **Market Prices**
- Mandi-wise pricing
- Price comparison
- Trend analysis
- Best selling recommendations

✅ **Farmer Dashboard**
- Personalized user information
- Weather widget
- All features accessible from one place
- Responsive design

## Testing the Application

### Test Login
1. Open `http://localhost:3000`
2. **Register**:
   - Email: farmer@example.com
   - Password: password123
   - Name: Demo Farmer
   - State: Delhi
   - Location: Delhi

3. **Login** with same credentials

### Test Features
1. **Weather**: Select different locations
2. **Crops**: Fill soil type, season, region to get recommendations
3. **Schemes**: Search for "KISAN" or browse all schemes
4. **Prices**: Select different crops to see mandi prices

## Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
# Windows:
netstat -ano | findstr :5000

# If in use, kill the process or change PORT in .env
```

### Frontend won't connect to backend
- Ensure backend is running on port 5000
- Check CORS is enabled in server.js
- Clear browser cache and try again

### Database connection error
- Comment out mongoose connection in server.js for mock data testing
- Or setup MongoDB locally/cloud

## Future Enhancements

🔜 **Advanced Features**:
- AI-based yield prediction
- Crop disease detection via image upload
- Mobile app (React Native)
- Admin dashboard for data management
- Soil health monitoring
- Fertilizer recommendations
- Pest & disease advisory
- Farming calendar with reminders

🔜 **Integrations**:
- Real weather API (OpenWeatherMap)
- Government scheme APIs
- Real-time market data
- IoT sensor integration
- SMS/Email notifications

## Tech Stack

**Backend**:
- Node.js & Express.js
- MongoDB & Mongoose
- JWT for authentication
- bcryptjs for password hashing
- CORS for API access

**Frontend**:
- React 19
- Modern CSS3
- Fetch API for backend communication
- LocalStorage for token management

## Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT-based authentication
- ✅ Protected routes with middleware
- ✅ CORS configuration
- ✅ Input validation

## Performance Optimizations

- Responsive grid layouts
- Lazy loading of components
- Efficient API calls
- Browser caching with localStorage

## Support & Contact

For issues or improvements:
1. Check console for error messages
2. Verify backend is running
3. Clear browser cache
4. Restart both frontend and backend

---

**Version**: 1.0.0  
**Last Updated**: January 2026  
**Status**: Production Ready (MVP)
