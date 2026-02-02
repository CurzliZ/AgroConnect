<<<<<<< HEAD
# AgroConnect - Architecture & Deployment Guide

## System Architecture

### Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT LAYER                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              React Frontend (Port 3000)               │   │
│  │  - Login/Register Pages                              │   │
│  │  - Dashboard with Tabs                               │   │
│  │  - Weather Component                                 │   │
│  │  - Crop Recommendation Component                     │   │
│  │  - Government Schemes Component                      │   │
│  │  - Market Prices Component                           │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────┬────────────────────────────────────────┘
                     │ HTTP/REST API
                     ↓
┌─────────────────────────────────────────────────────────────┐
│                  API GATEWAY LAYER                           │
│  ┌──────────────────────────────────────────────────────┐   │
│  │    Express.js Server (Port 5000)                     │   │
│  │  - CORS Middleware                                   │   │
│  │  - JSON Body Parser                                  │   │
│  │  - JWT Authentication Middleware                     │   │
│  │  - Error Handling                                    │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────┬────────────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        ↓            ↓            ↓
    ┌────────┐  ┌────────┐   ┌────────┐
    │ Routes │  │ Routes │   │ Routes │
    │  Auth  │  │Weather │   │ Crops  │
    └────────┘  └────────┘   └────────┘
        │            │            │
        ↓            ↓            ↓
    ┌────────────────────────────────────────┐
    │         BUSINESS LOGIC LAYER            │
    │  ┌──────────────────────────────────┐  │
    │  │       Controllers                │  │
    │  │  - authController               │  │
    │  │  - weatherController            │  │
    │  │  - cropController               │  │
    │  │  - schemesController            │  │
    │  │  - pricesController             │  │
    │  │  - userController               │  │
    │  └──────────────────────────────────┘  │
    └────────────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        ↓            ↓            ↓
    ┌────────┐  ┌────────┐   ┌────────┐
    │ Mock   │  │ Mock   │   │ Mock   │
    │ Data   │  │ Data   │   │ Data   │
    │ Layer  │  │ Layer  │   │ Layer  │
    └────────┘  └────────┘   └────────┘
        │            │            │
        └────────────┼────────────┘
                     ↓
    ┌──────────────────────────────────────┐
    │      DATA LAYER (Optional DB)        │
    │  ┌──────────────────────────────────┐│
    │  │      MongoDB (optional)          ││
    │  │  - Users Collection              ││
    │  │  - Schemes Collection            ││
    │  │  - Prices Collection             ││
    │  │  - Weather Collection            ││
    │  └──────────────────────────────────┘│
    └──────────────────────────────────────┘
```

## Component Hierarchy

### Frontend Structure

```
App (Main Component)
│
├── LoginPage (Login/Register Form)
│   ├── Form Group (Email)
│   ├── Form Group (Password)
│   └── Form Group (Additional Fields for Register)
│
└── Dashboard (Protected Route)
    ├── Navbar (Navigation Bar)
    │   ├── Brand Name
    │   ├── User Info
    │   └── Logout Button
    │
    └── Tab Contents
        ├── Overview Tab
        │   ├── Profile Card
        │   ├── Quick Info Card
        │   └── Features Card
        │
        ├── Weather Tab
        │   └── Weather Component
        │       ├── Location Selector
        │       ├── Current Weather Card
        │       ├── Forecast Card
        │       └── Alerts Card
        │
        ├── Crops Tab
        │   └── CropRecommendation Component
        │       ├── Form Section
        │       ├── Recommendation Results
        │       └── Crop Details Cards
        │
        ├── Schemes Tab
        │   └── GovernmentSchemes Component
        │       ├── Search Bar
        │       ├── State Filter
        │       └── Schemes List Cards
        │
        └── Prices Tab
            └── MarketPrices Component
                ├── Crop Selector
                ├── Price Statistics Cards
                └── Mandi-wise Price Cards
```

## API Request Flow

### Authentication Flow

```
User Registration/Login
         │
         ↓
   Frontend sends POST request
   /api/auth/register or /api/auth/login
         │
         ↓
   Backend receives request
         │
         ↓
   authController processes
         │
         ├─→ Check if user exists
         ├─→ Validate credentials
         ├─→ Hash password (registration)
         ├─→ Compare password (login)
         │
         ↓
   Generate JWT Token
         │
         ↓
   Send response to frontend
         │
         ↓
   Frontend stores token in localStorage
         │
         ↓
   Token used in Authorization header
   for protected routes
```

### Protected Route Flow

```
User requests protected resource
         │
         ↓
   Frontend adds Authorization header
   Bearer {token}
         │
         ↓
   Backend receives request
         │
         ↓
   authenticate Middleware checks token
         │
         ├─→ Extract token from header
         ├─→ Verify JWT signature
         ├─→ Check expiration
         │
         ↓
   If valid → Attach user to request
   If invalid → Return 401 Unauthorized
         │
         ↓
   Controller handles request
         │
         ↓
   Response sent to frontend
```

## Data Flow Examples

### Get Weather

```
Frontend Weather Component
    │
    ├─→ User selects location
    │
    └─→ fetchWeather() called
        │
        └─→ fetch('http://localhost:5000/api/weather?location=Delhi')
            │
            ├─→ Backend receives GET request
            │
            ├─→ weatherController.getWeather()
            │
            ├─→ Returns mock weather data
            │
            └─→ Frontend receives JSON response
                │
                └─→ setWeather(data)
                    │
                    └─→ Component re-renders
                        │
                        └─→ Display weather info
```

### Get Crop Recommendations

```
Frontend CropRecommendation Component
    │
    ├─→ User fills form
    │   ├─ Soil Type: Loamy
    │   ├─ Season: Kharif
    │   ├─ Region: North
    │   └─ Water: Medium
    │
    └─→ handleSubmit() called
        │
        └─→ fetch('http://localhost:5000/api/crops/recommend', {
                method: 'POST',
                body: formData
            })
            │
            ├─→ Backend receives POST request
            │
            ├─→ cropController.recommendCrops()
            │
            ├─→ Filter crops database by criteria
            │
            ├─→ Returns matching crops
            │
            └─→ Frontend receives recommendations
                │
                └─→ Display recommendation cards
```

## Deployment Options

### Option 1: Local Development
```bash
# Backend
cd backend
npm install
npm start
# Runs on localhost:5000

# Frontend (new terminal)
cd frontend
npm install
npm start
# Runs on localhost:3000
```

### Option 2: Heroku Deployment

**Backend on Heroku**:
```bash
# Install Heroku CLI
# Login to Heroku
heroku create your-app-name

# Set environment variables
heroku config:set JWT_SECRET=your_secret
heroku config:set MONGODB_URI=your_mongodb_uri

# Deploy
git push heroku main
```

**Frontend on Netlify/Vercel**:
```bash
# Build frontend
cd frontend
npm run build

# Deploy via Netlify/Vercel CLI
# Update API URLs to production backend
```

### Option 3: Docker Deployment

**Backend Dockerfile**:
```dockerfile
FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

**Frontend Dockerfile**:
```dockerfile
FROM node:16 as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Docker Compose**:
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/agroconnect
  
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
  
  mongo:
    image: mongo:5
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:
```

## Performance Optimization

### Frontend Optimizations
- Code splitting with React.lazy()
- Image optimization
- CSS minification
- Gzip compression
- Browser caching
- LocalStorage for offline support

### Backend Optimizations
- Connection pooling
- Query optimization
- Response compression
- Request validation
- Rate limiting
- Caching strategies

## Security Measures

### Authentication & Authorization
- JWT tokens with expiration
- Password hashing (bcrypt)
- HTTPS in production
- CORS configuration
- Rate limiting

### Data Protection
- Input sanitization
- SQL injection prevention
- XSS protection
- CSRF tokens
- Secure headers

## Monitoring & Logging

### Backend Monitoring
- Error logging
- Request logging
- Performance metrics
- Database connection status

### Frontend Monitoring
- Error boundaries
- Console error tracking
- API call logging
- User action tracking

## Scalability Roadmap

### Phase 1 (Current)
- Single backend server
- Mock data
- Horizontal scaling ready

### Phase 2
- Load balancing
- MongoDB integration
- Caching layer (Redis)
- CDN for static files

### Phase 3
- Microservices architecture
- Event streaming
- Real-time updates (WebSocket)
- API Gateway

### Phase 4
- Multi-region deployment
- Disaster recovery
- Advanced analytics
- AI/ML integration

## Troubleshooting Deployment

### Backend Won't Start
```bash
# Check logs
npm start -- debug

# Check port
netstat -ano | findstr :5000

# Check dependencies
npm list
```

### Frontend Not Connecting
```bash
# Check API URL
console.log('API_URL')

# Check network requests
# DevTools → Network tab

# Check CORS
# Backend should have Access-Control-Allow-Origin: *
```

### Database Connection Failed
```bash
# Check MongoDB connection string
# Verify MongoDB is running
# Check firewall rules
```

---

**Architecture Documentation v1.0** | Updated: January 2026
=======
# AgroConnect - Architecture & Deployment Guide

## System Architecture

### Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT LAYER                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              React Frontend (Port 3000)               │   │
│  │  - Login/Register Pages                              │   │
│  │  - Dashboard with Tabs                               │   │
│  │  - Weather Component                                 │   │
│  │  - Crop Recommendation Component                     │   │
│  │  - Government Schemes Component                      │   │
│  │  - Market Prices Component                           │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────┬────────────────────────────────────────┘
                     │ HTTP/REST API
                     ↓
┌─────────────────────────────────────────────────────────────┐
│                  API GATEWAY LAYER                           │
│  ┌──────────────────────────────────────────────────────┐   │
│  │    Express.js Server (Port 5000)                     │   │
│  │  - CORS Middleware                                   │   │
│  │  - JSON Body Parser                                  │   │
│  │  - JWT Authentication Middleware                     │   │
│  │  - Error Handling                                    │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────┬────────────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        ↓            ↓            ↓
    ┌────────┐  ┌────────┐   ┌────────┐
    │ Routes │  │ Routes │   │ Routes │
    │  Auth  │  │Weather │   │ Crops  │
    └────────┘  └────────┘   └────────┘
        │            │            │
        ↓            ↓            ↓
    ┌────────────────────────────────────────┐
    │         BUSINESS LOGIC LAYER            │
    │  ┌──────────────────────────────────┐  │
    │  │       Controllers                │  │
    │  │  - authController               │  │
    │  │  - weatherController            │  │
    │  │  - cropController               │  │
    │  │  - schemesController            │  │
    │  │  - pricesController             │  │
    │  │  - userController               │  │
    │  └──────────────────────────────────┘  │
    └────────────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        ↓            ↓            ↓
    ┌────────┐  ┌────────┐   ┌────────┐
    │ Mock   │  │ Mock   │   │ Mock   │
    │ Data   │  │ Data   │   │ Data   │
    │ Layer  │  │ Layer  │   │ Layer  │
    └────────┘  └────────┘   └────────┘
        │            │            │
        └────────────┼────────────┘
                     ↓
    ┌──────────────────────────────────────┐
    │      DATA LAYER (Optional DB)        │
    │  ┌──────────────────────────────────┐│
    │  │      MongoDB (optional)          ││
    │  │  - Users Collection              ││
    │  │  - Schemes Collection            ││
    │  │  - Prices Collection             ││
    │  │  - Weather Collection            ││
    │  └──────────────────────────────────┘│
    └──────────────────────────────────────┘
```

## Component Hierarchy

### Frontend Structure

```
App (Main Component)
│
├── LoginPage (Login/Register Form)
│   ├── Form Group (Email)
│   ├── Form Group (Password)
│   └── Form Group (Additional Fields for Register)
│
└── Dashboard (Protected Route)
    ├── Navbar (Navigation Bar)
    │   ├── Brand Name
    │   ├── User Info
    │   └── Logout Button
    │
    └── Tab Contents
        ├── Overview Tab
        │   ├── Profile Card
        │   ├── Quick Info Card
        │   └── Features Card
        │
        ├── Weather Tab
        │   └── Weather Component
        │       ├── Location Selector
        │       ├── Current Weather Card
        │       ├── Forecast Card
        │       └── Alerts Card
        │
        ├── Crops Tab
        │   └── CropRecommendation Component
        │       ├── Form Section
        │       ├── Recommendation Results
        │       └── Crop Details Cards
        │
        ├── Schemes Tab
        │   └── GovernmentSchemes Component
        │       ├── Search Bar
        │       ├── State Filter
        │       └── Schemes List Cards
        │
        └── Prices Tab
            └── MarketPrices Component
                ├── Crop Selector
                ├── Price Statistics Cards
                └── Mandi-wise Price Cards
```

## API Request Flow

### Authentication Flow

```
User Registration/Login
         │
         ↓
   Frontend sends POST request
   /api/auth/register or /api/auth/login
         │
         ↓
   Backend receives request
         │
         ↓
   authController processes
         │
         ├─→ Check if user exists
         ├─→ Validate credentials
         ├─→ Hash password (registration)
         ├─→ Compare password (login)
         │
         ↓
   Generate JWT Token
         │
         ↓
   Send response to frontend
         │
         ↓
   Frontend stores token in localStorage
         │
         ↓
   Token used in Authorization header
   for protected routes
```

### Protected Route Flow

```
User requests protected resource
         │
         ↓
   Frontend adds Authorization header
   Bearer {token}
         │
         ↓
   Backend receives request
         │
         ↓
   authenticate Middleware checks token
         │
         ├─→ Extract token from header
         ├─→ Verify JWT signature
         ├─→ Check expiration
         │
         ↓
   If valid → Attach user to request
   If invalid → Return 401 Unauthorized
         │
         ↓
   Controller handles request
         │
         ↓
   Response sent to frontend
```

## Data Flow Examples

### Get Weather

```
Frontend Weather Component
    │
    ├─→ User selects location
    │
    └─→ fetchWeather() called
        │
        └─→ fetch('http://localhost:5000/api/weather?location=Delhi')
            │
            ├─→ Backend receives GET request
            │
            ├─→ weatherController.getWeather()
            │
            ├─→ Returns mock weather data
            │
            └─→ Frontend receives JSON response
                │
                └─→ setWeather(data)
                    │
                    └─→ Component re-renders
                        │
                        └─→ Display weather info
```

### Get Crop Recommendations

```
Frontend CropRecommendation Component
    │
    ├─→ User fills form
    │   ├─ Soil Type: Loamy
    │   ├─ Season: Kharif
    │   ├─ Region: North
    │   └─ Water: Medium
    │
    └─→ handleSubmit() called
        │
        └─→ fetch('http://localhost:5000/api/crops/recommend', {
                method: 'POST',
                body: formData
            })
            │
            ├─→ Backend receives POST request
            │
            ├─→ cropController.recommendCrops()
            │
            ├─→ Filter crops database by criteria
            │
            ├─→ Returns matching crops
            │
            └─→ Frontend receives recommendations
                │
                └─→ Display recommendation cards
```

## Deployment Options

### Option 1: Local Development
```bash
# Backend
cd backend
npm install
npm start
# Runs on localhost:5000

# Frontend (new terminal)
cd frontend
npm install
npm start
# Runs on localhost:3000
```

### Option 2: Heroku Deployment

**Backend on Heroku**:
```bash
# Install Heroku CLI
# Login to Heroku
heroku create your-app-name

# Set environment variables
heroku config:set JWT_SECRET=your_secret
heroku config:set MONGODB_URI=your_mongodb_uri

# Deploy
git push heroku main
```

**Frontend on Netlify/Vercel**:
```bash
# Build frontend
cd frontend
npm run build

# Deploy via Netlify/Vercel CLI
# Update API URLs to production backend
```

### Option 3: Docker Deployment

**Backend Dockerfile**:
```dockerfile
FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

**Frontend Dockerfile**:
```dockerfile
FROM node:16 as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Docker Compose**:
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/agroconnect
  
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
  
  mongo:
    image: mongo:5
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:
```

## Performance Optimization

### Frontend Optimizations
- Code splitting with React.lazy()
- Image optimization
- CSS minification
- Gzip compression
- Browser caching
- LocalStorage for offline support

### Backend Optimizations
- Connection pooling
- Query optimization
- Response compression
- Request validation
- Rate limiting
- Caching strategies

## Security Measures

### Authentication & Authorization
- JWT tokens with expiration
- Password hashing (bcrypt)
- HTTPS in production
- CORS configuration
- Rate limiting

### Data Protection
- Input sanitization
- SQL injection prevention
- XSS protection
- CSRF tokens
- Secure headers

## Monitoring & Logging

### Backend Monitoring
- Error logging
- Request logging
- Performance metrics
- Database connection status

### Frontend Monitoring
- Error boundaries
- Console error tracking
- API call logging
- User action tracking

## Scalability Roadmap

### Phase 1 (Current)
- Single backend server
- Mock data
- Horizontal scaling ready

### Phase 2
- Load balancing
- MongoDB integration
- Caching layer (Redis)
- CDN for static files

### Phase 3
- Microservices architecture
- Event streaming
- Real-time updates (WebSocket)
- API Gateway

### Phase 4
- Multi-region deployment
- Disaster recovery
- Advanced analytics
- AI/ML integration

## Troubleshooting Deployment

### Backend Won't Start
```bash
# Check logs
npm start -- debug

# Check port
netstat -ano | findstr :5000

# Check dependencies
npm list
```

### Frontend Not Connecting
```bash
# Check API URL
console.log('API_URL')

# Check network requests
# DevTools → Network tab

# Check CORS
# Backend should have Access-Control-Allow-Origin: *
```

### Database Connection Failed
```bash
# Check MongoDB connection string
# Verify MongoDB is running
# Check firewall rules
```

---

**Architecture Documentation v1.0** | Updated: January 2026
>>>>>>> bc2f1bc910ca2fff7597da075a09bf637bf33459
