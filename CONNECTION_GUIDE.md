<<<<<<< HEAD
# 🔗 AgroConnect - Frontend & Backend Connection Guide

## ✅ Connection Status

Frontend and Backend are **already configured to connect**!

The frontend is pre-configured to communicate with the backend on:
```
Backend URL: http://localhost:5000
```

---

## 🚀 Step 1: Start Backend

### Option A: Using npm start
```bash
cd backend
npm install          # If you haven't already
npm start
```

**Expected Output**:
```
Server running on port 5000
Note: MongoDB not connected - using mock data instead
```

### Option B: Using node directly
```bash
cd backend
node server.js
```

✅ **Success**: Backend runs on `http://localhost:5000`

---

## 🚀 Step 2: Start Frontend

### In a NEW terminal (don't close the backend terminal)
```bash
cd frontend
npm install          # If you haven't already
npm start
```

**Expected Output**:
```
Compiled successfully!
On Your Network: http://192.168.x.x:3000
Local: http://localhost:3000
```

✅ **Success**: Frontend opens at `http://localhost:3000`

---

## ✅ Verify Connection

### Test Backend Health Check
```bash
# In PowerShell or cmd
curl http://localhost:5000/api/health
```

**Expected Response**:
```json
{
  "status": "Backend is running"
}
```

### Or use the test script
```bash
# Windows
test-connection.bat

# Linux/Mac
bash test-connection.sh
```

---

## 🌐 Access the Application

### Frontend
Open browser: **http://localhost:3000**

### Backend API
Base URL: **http://localhost:5000/api**

### Available Endpoints
- `/api/health` - Check if backend is running
- `/api/auth/register` - User registration
- `/api/auth/login` - User login
- `/api/weather` - Weather data
- `/api/crops/recommend` - Crop recommendations
- `/api/schemes` - Government schemes
- `/api/prices` - Market prices

---

## 🎯 First Time Setup

### Complete Setup (First Time)

**Terminal 1 - Backend**:
```bash
cd backend
npm install
npm start
```

**Terminal 2 - Frontend** (Open NEW terminal):
```bash
cd frontend
npm install
npm start
```

**Browser**:
- Wait for "Compiled successfully" in terminal 2
- Browser opens automatically to `http://localhost:3000`
- Or manually open `http://localhost:3000`

---

## ✨ Test the Connection

### 1. Register New User
- Click "Register here" on login page
- Fill in details:
  - Email: test@example.com
  - Password: Test123
  - Name: Test Farmer
  - State: Delhi
  - Location: Delhi
- Click Register

✅ **If successful**: You're logged in and dashboard appears

### 2. Test Features
- **Weather**: Go to Weather tab → Select location → See weather data
- **Crops**: Go to Crops tab → Fill form → Click "Get Recommendations"
- **Schemes**: Go to Schemes tab → See government schemes
- **Prices**: Go to Prices tab → Select crop → See prices

✅ **If data appears**: Connection is working!

---

## 🔍 Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is already in use
# Windows:
netstat -ano | findstr :5000

# If in use, kill the process or use different port
# Or clear node_modules and reinstall
cd backend
rm -r node_modules
npm install
npm start
```

### Frontend shows "Cannot fetch" error
1. Check if backend is running on port 5000
2. Open browser console (F12)
3. Check Network tab for failed requests
4. Restart both servers

### Frontend loads but no data shows
1. Check browser console for errors (F12)
2. Check backend terminal for error messages
3. Verify API URLs are correct (should be `http://localhost:5000`)
4. Try logging out and logging in again

### "Port 5000 already in use"
```bash
# Kill process on port 5000
# Windows PowerShell:
Stop-Process -Port 5000 -Force

# Or change port in backend/.env:
PORT=5001
# Then update frontend API calls to use port 5001
```

---

## 📊 API Connection Check

### Manual API Testing (Using PowerShell)

```powershell
# Test backend health
Invoke-WebRequest -Uri "http://localhost:5000/api/health"

# Test weather API
Invoke-WebRequest -Uri "http://localhost:5000/api/weather?location=Delhi"

# Test schemes API
Invoke-WebRequest -Uri "http://localhost:5000/api/schemes"
```

---

## 🎯 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Backend won't start | Check MongoDB (if used), try different port |
| Frontend can't connect | Ensure backend is running, check firewall |
| No data displays | Check browser console, verify API URLs |
| Login fails | Check backend terminal for error messages |
| "CORS" error | Ensure backend has CORS enabled (it does by default) |
| Port already in use | Kill process or change port number |

---

## 🔐 How the Connection Works

```
User opens http://localhost:3000
        ↓
Frontend React App loads
        ↓
User registers/logs in
        ↓
Frontend sends request to http://localhost:5000/api/auth/login
        ↓
Backend receives request
        ↓
Backend processes and returns response
        ↓
Frontend receives data
        ↓
Frontend displays data to user
```

---

## 📱 Test on Different Devices

### Same Computer
- **Frontend**: `http://localhost:3000`
- **Backend**: `http://localhost:5000`

### From Another Computer on Same Network
- **Frontend**: `http://YOUR_IP:3000`
- **Backend**: `http://YOUR_IP:5000`
  - Replace YOUR_IP with your computer's IP address
  - Find IP: `ipconfig` (Windows) or `ifconfig` (Linux/Mac)

---

## ✅ Verification Checklist

- [ ] Backend starts without errors
- [ ] Backend shows "Server running on port 5000"
- [ ] Frontend compiles successfully
- [ ] Frontend opens automatically
- [ ] Can access `http://localhost:3000`
- [ ] Can access `http://localhost:5000/api/health`
- [ ] Can register/login
- [ ] Dashboard loads after login
- [ ] Weather tab shows data
- [ ] Crops tab works
- [ ] Schemes tab shows schemes
- [ ] Prices tab shows prices

---

## 🎉 You're Connected!

Once all items in the checklist are ✅, you have successfully connected frontend and backend!

---

## 📞 Quick Reference

### Start Backend
```bash
cd backend && npm start
```
Port: **5000**

### Start Frontend
```bash
cd frontend && npm start
```
Port: **3000**

### Access Application
```
http://localhost:3000
```

### Test Connection
```bash
# Windows
test-connection.bat

# Linux/Mac
bash test-connection.sh
```

### API Base URL
```
http://localhost:5000/api
```

---

## 🚀 You're All Set!

The frontend and backend are now connected and ready to use.

**Start both servers and open** `http://localhost:3000` **to begin!**

---

**Happy Farming! 🌾**
=======
# 🔗 AgroConnect - Frontend & Backend Connection Guide

## ✅ Connection Status

Frontend and Backend are **already configured to connect**!

The frontend is pre-configured to communicate with the backend on:
```
Backend URL: http://localhost:5000
```

---

## 🚀 Step 1: Start Backend

### Option A: Using npm start
```bash
cd backend
npm install          # If you haven't already
npm start
```

**Expected Output**:
```
Server running on port 5000
Note: MongoDB not connected - using mock data instead
```

### Option B: Using node directly
```bash
cd backend
node server.js
```

✅ **Success**: Backend runs on `http://localhost:5000`

---

## 🚀 Step 2: Start Frontend

### In a NEW terminal (don't close the backend terminal)
```bash
cd frontend
npm install          # If you haven't already
npm start
```

**Expected Output**:
```
Compiled successfully!
On Your Network: http://192.168.x.x:3000
Local: http://localhost:3000
```

✅ **Success**: Frontend opens at `http://localhost:3000`

---

## ✅ Verify Connection

### Test Backend Health Check
```bash
# In PowerShell or cmd
curl http://localhost:5000/api/health
```

**Expected Response**:
```json
{
  "status": "Backend is running"
}
```

### Or use the test script
```bash
# Windows
test-connection.bat

# Linux/Mac
bash test-connection.sh
```

---

## 🌐 Access the Application

### Frontend
Open browser: **http://localhost:3000**

### Backend API
Base URL: **http://localhost:5000/api**

### Available Endpoints
- `/api/health` - Check if backend is running
- `/api/auth/register` - User registration
- `/api/auth/login` - User login
- `/api/weather` - Weather data
- `/api/crops/recommend` - Crop recommendations
- `/api/schemes` - Government schemes
- `/api/prices` - Market prices

---

## 🎯 First Time Setup

### Complete Setup (First Time)

**Terminal 1 - Backend**:
```bash
cd backend
npm install
npm start
```

**Terminal 2 - Frontend** (Open NEW terminal):
```bash
cd frontend
npm install
npm start
```

**Browser**:
- Wait for "Compiled successfully" in terminal 2
- Browser opens automatically to `http://localhost:3000`
- Or manually open `http://localhost:3000`

---

## ✨ Test the Connection

### 1. Register New User
- Click "Register here" on login page
- Fill in details:
  - Email: test@example.com
  - Password: Test123
  - Name: Test Farmer
  - State: Delhi
  - Location: Delhi
- Click Register

✅ **If successful**: You're logged in and dashboard appears

### 2. Test Features
- **Weather**: Go to Weather tab → Select location → See weather data
- **Crops**: Go to Crops tab → Fill form → Click "Get Recommendations"
- **Schemes**: Go to Schemes tab → See government schemes
- **Prices**: Go to Prices tab → Select crop → See prices

✅ **If data appears**: Connection is working!

---

## 🔍 Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is already in use
# Windows:
netstat -ano | findstr :5000

# If in use, kill the process or use different port
# Or clear node_modules and reinstall
cd backend
rm -r node_modules
npm install
npm start
```

### Frontend shows "Cannot fetch" error
1. Check if backend is running on port 5000
2. Open browser console (F12)
3. Check Network tab for failed requests
4. Restart both servers

### Frontend loads but no data shows
1. Check browser console for errors (F12)
2. Check backend terminal for error messages
3. Verify API URLs are correct (should be `http://localhost:5000`)
4. Try logging out and logging in again

### "Port 5000 already in use"
```bash
# Kill process on port 5000
# Windows PowerShell:
Stop-Process -Port 5000 -Force

# Or change port in backend/.env:
PORT=5001
# Then update frontend API calls to use port 5001
```

---

## 📊 API Connection Check

### Manual API Testing (Using PowerShell)

```powershell
# Test backend health
Invoke-WebRequest -Uri "http://localhost:5000/api/health"

# Test weather API
Invoke-WebRequest -Uri "http://localhost:5000/api/weather?location=Delhi"

# Test schemes API
Invoke-WebRequest -Uri "http://localhost:5000/api/schemes"
```

---

## 🎯 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Backend won't start | Check MongoDB (if used), try different port |
| Frontend can't connect | Ensure backend is running, check firewall |
| No data displays | Check browser console, verify API URLs |
| Login fails | Check backend terminal for error messages |
| "CORS" error | Ensure backend has CORS enabled (it does by default) |
| Port already in use | Kill process or change port number |

---

## 🔐 How the Connection Works

```
User opens http://localhost:3000
        ↓
Frontend React App loads
        ↓
User registers/logs in
        ↓
Frontend sends request to http://localhost:5000/api/auth/login
        ↓
Backend receives request
        ↓
Backend processes and returns response
        ↓
Frontend receives data
        ↓
Frontend displays data to user
```

---

## 📱 Test on Different Devices

### Same Computer
- **Frontend**: `http://localhost:3000`
- **Backend**: `http://localhost:5000`

### From Another Computer on Same Network
- **Frontend**: `http://YOUR_IP:3000`
- **Backend**: `http://YOUR_IP:5000`
  - Replace YOUR_IP with your computer's IP address
  - Find IP: `ipconfig` (Windows) or `ifconfig` (Linux/Mac)

---

## ✅ Verification Checklist

- [ ] Backend starts without errors
- [ ] Backend shows "Server running on port 5000"
- [ ] Frontend compiles successfully
- [ ] Frontend opens automatically
- [ ] Can access `http://localhost:3000`
- [ ] Can access `http://localhost:5000/api/health`
- [ ] Can register/login
- [ ] Dashboard loads after login
- [ ] Weather tab shows data
- [ ] Crops tab works
- [ ] Schemes tab shows schemes
- [ ] Prices tab shows prices

---

## 🎉 You're Connected!

Once all items in the checklist are ✅, you have successfully connected frontend and backend!

---

## 📞 Quick Reference

### Start Backend
```bash
cd backend && npm start
```
Port: **5000**

### Start Frontend
```bash
cd frontend && npm start
```
Port: **3000**

### Access Application
```
http://localhost:3000
```

### Test Connection
```bash
# Windows
test-connection.bat

# Linux/Mac
bash test-connection.sh
```

### API Base URL
```
http://localhost:5000/api
```

---

## 🚀 You're All Set!

The frontend and backend are now connected and ready to use.

**Start both servers and open** `http://localhost:3000` **to begin!**

---

**Happy Farming! 🌾**
>>>>>>> bc2f1bc910ca2fff7597da075a09bf637bf33459
