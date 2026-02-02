#!/bin/bash
# AgroConnect - Connection Test Script

echo "🌾 AgroConnect Connection Test"
echo "=============================="
echo ""

# Test Backend
echo "Testing Backend Connection..."
echo "Checking http://localhost:5000/api/health"

if curl -s http://localhost:5000/api/health | grep -q "Backend is running"; then
  echo "✅ Backend is running and responding!"
else
  echo "❌ Backend is not responding"
  echo "Make sure backend is running: cd backend && npm start"
  exit 1
fi

echo ""
echo "Testing Frontend Connection..."
echo "Checking http://localhost:3000"

if curl -s http://localhost:3000 | grep -q "React"; then
  echo "✅ Frontend is running!"
else
  echo "ℹ️  Frontend is not fully loaded yet. You can access it at http://localhost:3000"
fi

echo ""
echo "✅ Connection test complete!"
echo ""
echo "Frontend: http://localhost:3000"
echo "Backend: http://localhost:5000"
