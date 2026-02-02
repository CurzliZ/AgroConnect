<<<<<<< HEAD
## Quick Start Commands

### Option 1: Start Backend & Frontend Separately

**Terminal 1 - Backend**:
```bash
cd agroconnect/backend
npm install
npm start
```

**Terminal 2 - Frontend**:
```bash
cd agroconnect/frontend
npm install
npm start
```

### Option 2: Using Package.json Scripts

**Setup (one-time)**:
```bash
cd backend && npm install
cd ../frontend && npm install
```

**Run**:
- Start backend: `cd backend && npm start` (runs on port 5000)
- Start frontend: `cd frontend && npm start` (runs on port 3000)

### Credentials for Testing
```
Email: farmer@example.com
Password: password123 (or any password on register)
```

### API Base URL
```
http://localhost:5000
```

### Frontend URL
```
http://localhost:3000
```

## Project Files Created

### Backend Files
- `backend/server.js` - Main Express server
- `backend/package.json` - Backend dependencies
- `backend/.env` - Environment variables
- `backend/models/` - Database models (User, Scheme, Crop, Price, Weather)
- `backend/controllers/` - API logic (auth, weather, crops, schemes, prices, user)
- `backend/routes/` - API endpoints
- `backend/middleware/authenticate.js` - JWT authentication

### Frontend Files
- `frontend/src/App.js` - Main React component
- `frontend/src/App.css` - Global styles
- `frontend/src/pages/LoginPage.js` - Login/Register UI
- `frontend/src/pages/Dashboard.js` - Main dashboard
- `frontend/src/components/` - Reusable components:
  - `Navbar.js` - Top navigation
  - `Weather.js` - Weather display
  - `CropRecommendation.js` - Crop suggestions
  - `GovernmentSchemes.js` - Schemes portal
  - `MarketPrices.js` - Market data

## Features Included

1. ✅ User Registration & Login (JWT)
2. ✅ Weather & Climate Alerts
3. ✅ Crop Recommendation Engine
4. ✅ Government Schemes Portal
5. ✅ Market Prices & Mandi Data
6. ✅ Farmer Dashboard
7. ✅ Responsive Design
8. ✅ Profile Management

## Next Steps

1. **Run Backend**: `npm start` in backend folder
2. **Run Frontend**: `npm start` in frontend folder  
3. **Open Browser**: `http://localhost:3000`
4. **Register/Login**: Create account and explore features
5. **Test Features**: Try each tab in dashboard

## Important Notes

- Backend runs on **port 5000**
- Frontend runs on **port 3000**
- Database uses **mock data** (no MongoDB required for demo)
- All data is reset on server restart
- JWT tokens stored in browser localStorage

---
Enjoy using AgroConnect! 🌾
=======
## Quick Start Commands

### Option 1: Start Backend & Frontend Separately

**Terminal 1 - Backend**:
```bash
cd agroconnect/backend
npm install
npm start
```

**Terminal 2 - Frontend**:
```bash
cd agroconnect/frontend
npm install
npm start
```

### Option 2: Using Package.json Scripts

**Setup (one-time)**:
```bash
cd backend && npm install
cd ../frontend && npm install
```

**Run**:
- Start backend: `cd backend && npm start` (runs on port 5000)
- Start frontend: `cd frontend && npm start` (runs on port 3000)

### Credentials for Testing
```
Email: farmer@example.com
Password: password123 (or any password on register)
```

### API Base URL
```
http://localhost:5000
```

### Frontend URL
```
http://localhost:3000
```

## Project Files Created

### Backend Files
- `backend/server.js` - Main Express server
- `backend/package.json` - Backend dependencies
- `backend/.env` - Environment variables
- `backend/models/` - Database models (User, Scheme, Crop, Price, Weather)
- `backend/controllers/` - API logic (auth, weather, crops, schemes, prices, user)
- `backend/routes/` - API endpoints
- `backend/middleware/authenticate.js` - JWT authentication

### Frontend Files
- `frontend/src/App.js` - Main React component
- `frontend/src/App.css` - Global styles
- `frontend/src/pages/LoginPage.js` - Login/Register UI
- `frontend/src/pages/Dashboard.js` - Main dashboard
- `frontend/src/components/` - Reusable components:
  - `Navbar.js` - Top navigation
  - `Weather.js` - Weather display
  - `CropRecommendation.js` - Crop suggestions
  - `GovernmentSchemes.js` - Schemes portal
  - `MarketPrices.js` - Market data

## Features Included

1. ✅ User Registration & Login (JWT)
2. ✅ Weather & Climate Alerts
3. ✅ Crop Recommendation Engine
4. ✅ Government Schemes Portal
5. ✅ Market Prices & Mandi Data
6. ✅ Farmer Dashboard
7. ✅ Responsive Design
8. ✅ Profile Management

## Next Steps

1. **Run Backend**: `npm start` in backend folder
2. **Run Frontend**: `npm start` in frontend folder  
3. **Open Browser**: `http://localhost:3000`
4. **Register/Login**: Create account and explore features
5. **Test Features**: Try each tab in dashboard

## Important Notes

- Backend runs on **port 5000**
- Frontend runs on **port 3000**
- Database uses **mock data** (no MongoDB required for demo)
- All data is reset on server restart
- JWT tokens stored in browser localStorage

---
Enjoy using AgroConnect! 🌾
>>>>>>> bc2f1bc910ca2fff7597da075a09bf637bf33459
