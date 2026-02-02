<<<<<<< HEAD
# 🌾 AgroConnect - Smart Farming Platform

A complete full-stack application helping farmers make informed decisions through weather updates, crop recommendations, government schemes, and market intelligence.

## 🎯 Features

### 🔐 1. User Authentication
- Secure user registration and login
- JWT-based session management
- Password hashing with bcrypt
- Profile management

### 🌦️ 2. Real-Time Weather & Alerts
- Current weather conditions (temperature, humidity, rainfall)
- 7-day weather forecast
- Extreme weather alerts
- Location-based automatic updates
- Seasonal farming tips

### 🌱 3. Smart Crop Recommendation
- Input-based system (soil type, season, region, water availability)
- Expected yield estimates
- Fertilizer suggestions
- Sowing and harvesting schedules
- Rule-based recommendation engine

### 🏛️ 4. Government Schemes Portal
- List of active government schemes
- Eligibility criteria display
- Benefits and subsidy amounts
- Required documents
- Direct application links
- Search and filter functionality

### 📊 5. Market Prices & Mandi Intelligence
- Crop-wise daily prices
- Nearby mandi prices
- Price comparison between mandis
- Historical price trends
- Best selling time suggestions

### 👨‍🌾 6. Farmer Dashboard
- Personalized user dashboard
- Weather summary widget
- Quick access to all features
- Alerts and reminders
- Responsive design for all devices

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (optional, uses mock data by default)
- **Authentication**: JWT
- **Password Security**: bcryptjs
- **API**: RESTful API
- **Validation**: express-validator

### Frontend
- **Framework**: React 19.2.3
- **Styling**: CSS3 (Responsive Design)
- **HTTP Client**: Fetch API
- **State Management**: React Hooks
- **Routing**: Conditional rendering

## 📁 Project Structure

```
agroconnect/
├── backend/
│   ├── models/
│   │   ├── User.js          # User model with auth methods
│   │   ├── Scheme.js        # Government schemes
│   │   ├── Crop.js          # Crop information
│   │   ├── Price.js         # Market prices
│   │   └── Weather.js       # Weather data
│   ├── controllers/
│   │   ├── authController.js      # Login/Register
│   │   ├── userController.js      # Profile management
│   │   ├── weatherController.js   # Weather endpoints
│   │   ├── cropController.js      # Crop recommendations
│   │   ├── schemesController.js   # Schemes endpoints
│   │   └── pricesController.js    # Market prices
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── weatherRoutes.js
│   │   ├── cropRoutes.js
│   │   ├── schemesRoutes.js
│   │   └── pricesRoutes.js
│   ├── middleware/
│   │   └── authenticate.js   # JWT verification
│   ├── server.js            # Main server entry point
│   ├── package.json         # Backend dependencies
│   ├── .env                 # Environment variables
│   └── data/               # Mock data storage
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LoginPage.js    # Login/Register UI
│   │   │   └── Dashboard.js    # Main dashboard
│   │   ├── components/
│   │   │   ├── Navbar.js               # Navigation bar
│   │   │   ├── Weather.js              # Weather display
│   │   │   ├── CropRecommendation.js   # Crop suggestions
│   │   │   ├── GovernmentSchemes.js    # Schemes portal
│   │   │   └── MarketPrices.js         # Market data
│   │   ├── App.js           # Main component
│   │   ├── App.css          # Global styles
│   │   ├── index.js         # Entry point
│   │   └── index.css        # Base styles
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── robots.txt
│   ├── package.json
│   └── README.md
│
├── SETUP_GUIDE.md     # Detailed setup instructions
├── QUICK_START.md     # Quick start commands
└── README.md          # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ installed
- npm or yarn package manager
- Modern web browser

### Installation

**Step 1: Clone or Extract Project**
```bash
cd agroconnect
```

**Step 2: Setup Backend**
```bash
cd backend
npm install
npm start
```
Backend runs on `http://localhost:5000`

**Step 3: Setup Frontend (New Terminal)**
```bash
cd frontend
npm install
npm start
```
Frontend runs on `http://localhost:3000`

## 🔑 Default Credentials

For testing, use any email and password during registration:
```
Email: farmer@example.com
Password: password123
```

Or register a new account with your details.

## 📱 How to Use

### 1. Register/Login
- Enter email and password
- First-time users: Click "Register here"
- Existing users: Login directly

### 2. Dashboard
After login, you'll see:
- Your profile information
- Quick feature overview
- Navigation tabs

### 3. Weather
- Select a location (Delhi, Mumbai, Bangalore, etc.)
- View current weather and 7-day forecast
- See weather alerts if any

### 4. Crop Recommendation
- Fill soil type, season, and region
- Click "Get Recommendations"
- View recommended crops with details

### 5. Government Schemes
- Browse all available schemes
- Search by keywords
- Filter by state
- View eligibility and benefits
- Click "Apply Now" for application links

### 6. Market Prices
- Select a crop
- View average, highest, and lowest prices
- See mandi-wise pricing
- Get selling recommendations

## 📊 API Endpoints

### Authentication
```
POST /api/auth/register
POST /api/auth/login
```

### User Profile
```
GET /api/user/profile (requires auth)
PUT /api/user/profile (requires auth)
```

### Weather
```
GET /api/weather?location=Delhi
GET /api/weather/alerts?location=Delhi
```

### Crops
```
POST /api/crops/recommend
GET /api/crops/:cropName
```

### Schemes
```
GET /api/schemes
GET /api/schemes/search?keyword=...&state=...
GET /api/schemes/:schemeId
```

### Prices
```
GET /api/prices?cropName=Wheat
GET /api/prices/all
GET /api/prices/trends?cropName=Wheat
```

## 🔧 Configuration

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/agroconnect
JWT_SECRET=agroconnect_secret_key_2024_super_secure
JWT_EXPIRE=7d
NODE_ENV=development
```

### Frontend (No config needed)
- Backend URL: `http://localhost:5000` (hard-coded)
- Frontend runs on: `http://localhost:3000`

## 🌐 Deployed Features

### Currently Working
✅ User Registration & Login
✅ Weather Updates (Mock data)
✅ Crop Recommendations (Rule-based)
✅ Government Schemes Display
✅ Market Prices Display
✅ Responsive Dashboard
✅ Profile Management
✅ Search & Filter

### Mock Data Included
- 5 crop types with details
- 4 government schemes
- 7 market price entries
- 3 locations with weather data

## 🔄 State Management

**Authentication State**:
- Token stored in localStorage
- User data in React state
- Auto-logout on token expiry

**Feature State**:
- Component-level state with React Hooks
- API data caching in component state
- LocalStorage for persistence

## 🎨 UI/UX Features

- 🎨 Modern gradient design
- 📱 Fully responsive (Mobile, Tablet, Desktop)
- ⚡ Fast loading with optimized layout
- 🎯 Intuitive navigation
- ♿ Accessible form inputs
- 🔔 Clear error/success messages
- 📊 Data visualization with cards

## 🔒 Security Features

- Password hashing (bcrypt)
- JWT authentication
- Protected routes
- CORS enabled
- Input validation
- Secure token handling

## 📈 Performance

- Efficient API calls
- Client-side caching
- Optimized rendering
- Responsive grid layouts
- Lazy loading preparation

## 🐛 Troubleshooting

### Backend Won't Start
```bash
# Check if port is in use
# Windows:
netstat -ano | findstr :5000

# Change port in .env if needed
```

### Frontend Can't Connect
- Ensure backend is running
- Check network tab in DevTools
- Clear browser cache
- Check CORS settings

### Authentication Issues
- Clear localStorage
- Login again
- Check JWT_SECRET in .env

### API Errors
- Check backend console for errors
- Verify request format
- Check network connectivity

## 📚 Documentation

- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Detailed setup instructions
- [QUICK_START.md](./QUICK_START.md) - Quick reference commands
- Backend comments - Detailed code documentation
- Frontend comments - Component documentation

## 🎓 Learning Resources

### Backend Concepts
- Express.js REST API
- JWT authentication
- Mongoose schemas
- Password hashing
- Middleware pattern

### Frontend Concepts
- React functional components
- React Hooks (useState, useEffect)
- Conditional rendering
- API integration
- Local storage
- CSS Grid & Flexbox

## 🚀 Future Enhancements

### Phase 2
- [ ] Real weather API integration (OpenWeatherMap)
- [ ] Real government schemes API
- [ ] MongoDB database integration
- [ ] Email notifications
- [ ] User preferences

### Phase 3
- [ ] Mobile app (React Native)
- [ ] Admin dashboard
- [ ] Advanced analytics
- [ ] Farmer community forum
- [ ] Video tutorials

### Phase 4
- [ ] AI-based yield prediction
- [ ] Crop disease detection (Image upload)
- [ ] IoT sensor integration
- [ ] SMS notifications
- [ ] Multi-language support

## 📞 Support

### Common Issues

**Q: Backend gives "port already in use" error**
A: Kill process on port 5000 or change PORT in .env

**Q: Frontend shows "Cannot fetch"**
A: Ensure backend is running on port 5000

**Q: Login fails**
A: Check backend console for detailed error messages

### Getting Help
1. Check browser console (F12)
2. Check backend terminal
3. Review error messages carefully
4. Restart both servers

## 📄 License

This project is open source for educational purposes.

## 🙏 Acknowledgments

Built with:
- ❤️ for farmers
- 🌾 agricultural passion
- 💻 full-stack development
- 🎯 smart technology solutions

## 📝 Version Info

- **Version**: 1.0.0 (MVP)
- **Status**: Production Ready
- **Last Updated**: January 2026
- **Platform**: Cross-platform (Windows, Mac, Linux)

---

### Made with ❤️ for Indian Farmers

**AgroConnect** - Empowering farmers with technology and information.

🌾 **Smart Farming. Better Decisions. Better Harvest.** 🌾
=======
# 🌾 AgroConnect - Smart Farming Platform

A complete full-stack application helping farmers make informed decisions through weather updates, crop recommendations, government schemes, and market intelligence.

## 🎯 Features

### 🔐 1. User Authentication
- Secure user registration and login
- JWT-based session management
- Password hashing with bcrypt
- Profile management

### 🌦️ 2. Real-Time Weather & Alerts
- Current weather conditions (temperature, humidity, rainfall)
- 7-day weather forecast
- Extreme weather alerts
- Location-based automatic updates
- Seasonal farming tips

### 🌱 3. Smart Crop Recommendation
- Input-based system (soil type, season, region, water availability)
- Expected yield estimates
- Fertilizer suggestions
- Sowing and harvesting schedules
- Rule-based recommendation engine

### 🏛️ 4. Government Schemes Portal
- List of active government schemes
- Eligibility criteria display
- Benefits and subsidy amounts
- Required documents
- Direct application links
- Search and filter functionality

### 📊 5. Market Prices & Mandi Intelligence
- Crop-wise daily prices
- Nearby mandi prices
- Price comparison between mandis
- Historical price trends
- Best selling time suggestions

### 👨‍🌾 6. Farmer Dashboard
- Personalized user dashboard
- Weather summary widget
- Quick access to all features
- Alerts and reminders
- Responsive design for all devices

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (optional, uses mock data by default)
- **Authentication**: JWT
- **Password Security**: bcryptjs
- **API**: RESTful API
- **Validation**: express-validator

### Frontend
- **Framework**: React 19.2.3
- **Styling**: CSS3 (Responsive Design)
- **HTTP Client**: Fetch API
- **State Management**: React Hooks
- **Routing**: Conditional rendering

## 📁 Project Structure

```
agroconnect/
├── backend/
│   ├── models/
│   │   ├── User.js          # User model with auth methods
│   │   ├── Scheme.js        # Government schemes
│   │   ├── Crop.js          # Crop information
│   │   ├── Price.js         # Market prices
│   │   └── Weather.js       # Weather data
│   ├── controllers/
│   │   ├── authController.js      # Login/Register
│   │   ├── userController.js      # Profile management
│   │   ├── weatherController.js   # Weather endpoints
│   │   ├── cropController.js      # Crop recommendations
│   │   ├── schemesController.js   # Schemes endpoints
│   │   └── pricesController.js    # Market prices
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── weatherRoutes.js
│   │   ├── cropRoutes.js
│   │   ├── schemesRoutes.js
│   │   └── pricesRoutes.js
│   ├── middleware/
│   │   └── authenticate.js   # JWT verification
│   ├── server.js            # Main server entry point
│   ├── package.json         # Backend dependencies
│   ├── .env                 # Environment variables
│   └── data/               # Mock data storage
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LoginPage.js    # Login/Register UI
│   │   │   └── Dashboard.js    # Main dashboard
│   │   ├── components/
│   │   │   ├── Navbar.js               # Navigation bar
│   │   │   ├── Weather.js              # Weather display
│   │   │   ├── CropRecommendation.js   # Crop suggestions
│   │   │   ├── GovernmentSchemes.js    # Schemes portal
│   │   │   └── MarketPrices.js         # Market data
│   │   ├── App.js           # Main component
│   │   ├── App.css          # Global styles
│   │   ├── index.js         # Entry point
│   │   └── index.css        # Base styles
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── robots.txt
│   ├── package.json
│   └── README.md
│
├── SETUP_GUIDE.md     # Detailed setup instructions
├── QUICK_START.md     # Quick start commands
└── README.md          # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ installed
- npm or yarn package manager
- Modern web browser

### Installation

**Step 1: Clone or Extract Project**
```bash
cd agroconnect
```

**Step 2: Setup Backend**
```bash
cd backend
npm install
npm start
```
Backend runs on `http://localhost:5000`

**Step 3: Setup Frontend (New Terminal)**
```bash
cd frontend
npm install
npm start
```
Frontend runs on `http://localhost:3000`

## 🔑 Default Credentials

For testing, use any email and password during registration:
```
Email: farmer@example.com
Password: password123
```

Or register a new account with your details.

## 📱 How to Use

### 1. Register/Login
- Enter email and password
- First-time users: Click "Register here"
- Existing users: Login directly

### 2. Dashboard
After login, you'll see:
- Your profile information
- Quick feature overview
- Navigation tabs

### 3. Weather
- Select a location (Delhi, Mumbai, Bangalore, etc.)
- View current weather and 7-day forecast
- See weather alerts if any

### 4. Crop Recommendation
- Fill soil type, season, and region
- Click "Get Recommendations"
- View recommended crops with details

### 5. Government Schemes
- Browse all available schemes
- Search by keywords
- Filter by state
- View eligibility and benefits
- Click "Apply Now" for application links

### 6. Market Prices
- Select a crop
- View average, highest, and lowest prices
- See mandi-wise pricing
- Get selling recommendations

## 📊 API Endpoints

### Authentication
```
POST /api/auth/register
POST /api/auth/login
```

### User Profile
```
GET /api/user/profile (requires auth)
PUT /api/user/profile (requires auth)
```

### Weather
```
GET /api/weather?location=Delhi
GET /api/weather/alerts?location=Delhi
```

### Crops
```
POST /api/crops/recommend
GET /api/crops/:cropName
```

### Schemes
```
GET /api/schemes
GET /api/schemes/search?keyword=...&state=...
GET /api/schemes/:schemeId
```

### Prices
```
GET /api/prices?cropName=Wheat
GET /api/prices/all
GET /api/prices/trends?cropName=Wheat
```

## 🔧 Configuration

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/agroconnect
JWT_SECRET=agroconnect_secret_key_2024_super_secure
JWT_EXPIRE=7d
NODE_ENV=development
```

### Frontend (No config needed)
- Backend URL: `http://localhost:5000` (hard-coded)
- Frontend runs on: `http://localhost:3000`

## 🌐 Deployed Features

### Currently Working
✅ User Registration & Login
✅ Weather Updates (Mock data)
✅ Crop Recommendations (Rule-based)
✅ Government Schemes Display
✅ Market Prices Display
✅ Responsive Dashboard
✅ Profile Management
✅ Search & Filter

### Mock Data Included
- 5 crop types with details
- 4 government schemes
- 7 market price entries
- 3 locations with weather data

## 🔄 State Management

**Authentication State**:
- Token stored in localStorage
- User data in React state
- Auto-logout on token expiry

**Feature State**:
- Component-level state with React Hooks
- API data caching in component state
- LocalStorage for persistence

## 🎨 UI/UX Features

- 🎨 Modern gradient design
- 📱 Fully responsive (Mobile, Tablet, Desktop)
- ⚡ Fast loading with optimized layout
- 🎯 Intuitive navigation
- ♿ Accessible form inputs
- 🔔 Clear error/success messages
- 📊 Data visualization with cards

## 🔒 Security Features

- Password hashing (bcrypt)
- JWT authentication
- Protected routes
- CORS enabled
- Input validation
- Secure token handling

## 📈 Performance

- Efficient API calls
- Client-side caching
- Optimized rendering
- Responsive grid layouts
- Lazy loading preparation

## 🐛 Troubleshooting

### Backend Won't Start
```bash
# Check if port is in use
# Windows:
netstat -ano | findstr :5000

# Change port in .env if needed
```

### Frontend Can't Connect
- Ensure backend is running
- Check network tab in DevTools
- Clear browser cache
- Check CORS settings

### Authentication Issues
- Clear localStorage
- Login again
- Check JWT_SECRET in .env

### API Errors
- Check backend console for errors
- Verify request format
- Check network connectivity

## 📚 Documentation

- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Detailed setup instructions
- [QUICK_START.md](./QUICK_START.md) - Quick reference commands
- Backend comments - Detailed code documentation
- Frontend comments - Component documentation

## 🎓 Learning Resources

### Backend Concepts
- Express.js REST API
- JWT authentication
- Mongoose schemas
- Password hashing
- Middleware pattern

### Frontend Concepts
- React functional components
- React Hooks (useState, useEffect)
- Conditional rendering
- API integration
- Local storage
- CSS Grid & Flexbox

## 🚀 Future Enhancements

### Phase 2
- [ ] Real weather API integration (OpenWeatherMap)
- [ ] Real government schemes API
- [ ] MongoDB database integration
- [ ] Email notifications
- [ ] User preferences

### Phase 3
- [ ] Mobile app (React Native)
- [ ] Admin dashboard
- [ ] Advanced analytics
- [ ] Farmer community forum
- [ ] Video tutorials

### Phase 4
- [ ] AI-based yield prediction
- [ ] Crop disease detection (Image upload)
- [ ] IoT sensor integration
- [ ] SMS notifications
- [ ] Multi-language support

## 📞 Support

### Common Issues

**Q: Backend gives "port already in use" error**
A: Kill process on port 5000 or change PORT in .env

**Q: Frontend shows "Cannot fetch"**
A: Ensure backend is running on port 5000

**Q: Login fails**
A: Check backend console for detailed error messages

### Getting Help
1. Check browser console (F12)
2. Check backend terminal
3. Review error messages carefully
4. Restart both servers

## 📄 License

This project is open source for educational purposes.

## 🙏 Acknowledgments

Built with:
- ❤️ for farmers
- 🌾 agricultural passion
- 💻 full-stack development
- 🎯 smart technology solutions

## 📝 Version Info

- **Version**: 1.0.0 (MVP)
- **Status**: Production Ready
- **Last Updated**: January 2026
- **Platform**: Cross-platform (Windows, Mac, Linux)

---

### Made with ❤️ for Indian Farmers

**AgroConnect** - Empowering farmers with technology and information.

🌾 **Smart Farming. Better Decisions. Better Harvest.** 🌾
>>>>>>> bc2f1bc910ca2fff7597da075a09bf637bf33459
