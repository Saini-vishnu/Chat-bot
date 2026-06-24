#!/bin/bash

echo ""
echo "========================================"
echo "  Real-Time Chat Application Installer"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed. Please install Node.js first."
    echo "Download from: https://nodejs.org/"
    exit 1
fi

echo "Installing backend dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install backend dependencies"
    exit 1
fi
cd ..

echo ""
echo "Installing frontend dependencies..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install frontend dependencies"
    exit 1
fi
cd ..

echo ""
echo "========================================"
echo "   Installation Complete!"
echo "========================================"
echo ""
echo "To start the application, follow these steps:"
echo ""
echo "1. In Terminal 1, navigate to the backend folder and run:"
echo "   cd backend"
echo "   npm run dev"
echo ""
echo "2. In Terminal 2, navigate to the frontend folder and run:"
echo "   cd frontend"
echo "   npm start"
echo ""
echo "The chat app will open automatically at http://localhost:3000"
echo "Backend will be running on http://localhost:5000"
echo ""
echo "Happy Chatting!"
echo "========================================"
echo ""
