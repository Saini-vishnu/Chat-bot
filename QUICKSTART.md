# Quick Start Guide

## System Requirements
- Node.js v14 or higher
- npm v6 or higher
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Installation

### Option 1: Automated Installation (Recommended)

**On Windows:**
```bash
install.bat
```

**On macOS/Linux:**
```bash
chmod +x install.sh
./install.sh
```

### Option 2: Manual Installation

#### Backend Setup
```bash
cd backend
npm install
```

#### Frontend Setup
```bash
cd frontend
npm install
```

## Running the Application

### Option 1: Automated Start (Recommended)

**On Windows:**
```bash
start.bat
```

**On macOS/Linux:**
```bash
chmod +x start.sh
./start.sh
```

### Option 2: Manual Start

**Terminal 1 - Backend Server:**
```bash
cd backend
npm run dev
```
Output should show: `Server running on http://localhost:5000`

**Terminal 2 - Frontend Server:**
```bash
cd frontend
npm start
```
Output should show: `Compiled successfully!` and automatically open `http://localhost:3000`

## Using the Chat Application

1. **Join Chat**: Enter your username and click "Join Chat"
2. **Send Messages**: Type your message and press Enter or click Send
3. **Multi-line Messages**: Use Shift+Enter for new lines
4. **Logout**: Click the Logout button to leave the chat

## Features

✅ **Real-time messaging** via WebSockets
✅ **Message history** persisted in database
✅ **User join/leave notifications**
✅ **Responsive design** for all devices
✅ **Auto-reconnection** with fallback
✅ **Clean modern UI** with gradient design

## Troubleshooting

### Backend won't start
- Check if port 5000 is already in use
- Try: `lsof -i :5000` (macOS/Linux) or `netstat -ano | findstr :5000` (Windows)

### Frontend won't connect
- Ensure backend is running first
- Check browser console for errors
- Verify CORS settings in backend/src/server.js

### Messages not persisting
- Check if SQLite database file (chat_messages.db) has write permissions
- Delete the database file to reset: `rm chat_messages.db`

### Port conflicts
- Backend: Change PORT in backend/.env (default: 5000)
- Frontend: Set PORT environment variable (default: 3000)

## Development

### Backend Development
- Edit files in `backend/src/`
- Server auto-reloads with nodemon (when using `npm run dev`)
- API runs on `http://localhost:5000`

### Frontend Development
- Edit files in `frontend/src/`
- Changes auto-reload in browser
- React DevTools recommended for debugging

## Database

SQLite database file location:
- `backend/chat_messages.db`

To inspect database:
```bash
# Install sqlite3 CLI
brew install sqlite3  # macOS
# or apt install sqlite3  # Linux

# Open database
sqlite3 backend/chat_messages.db

# View messages
SELECT * FROM messages;

# Count messages
SELECT COUNT(*) FROM messages;

# Clear all messages
DELETE FROM messages;
```

## Environment Variables

Create `backend/.env` file (optional):
```
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

## Performance Tips

- Clear browser cache if UI looks wrong
- Use Chrome DevTools for performance analysis
- Monitor network tab for message payload sizes
- Check React DevTools for re-render optimization

## Next Steps

1. ✅ Install the application
2. ✅ Start backend and frontend
3. ✅ Open browser to http://localhost:3000
4. ✅ Create multiple accounts and chat!
5. 📚 Review code in backend/src/ and frontend/src/
6. 🔧 Customize styles and features as needed

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review console and terminal logs
3. Check backend/src/server.js and frontend/src/ for configuration

---

**Enjoy your real-time chat application!** 💬
