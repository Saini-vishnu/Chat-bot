# Real-Time Chat Application

A modern, fully-featured real-time chat application built with React.js and Node.js WebSockets. Features include live messaging, user presence notifications, message history, and a responsive design that works seamlessly across all devices.

## Features

- ✨ **Real-Time Messaging** - Instant message delivery using WebSockets
- 👥 **User Presence** - Join/leave notifications for all users
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile devices
- 💾 **Message History** - All messages are persisted in SQLite database
- 🎨 **Modern UI** - Clean and intuitive user interface with gradient design
- ⌨️ **Rich Input** - Support for multi-line messages (Shift+Enter)
- 🔄 **Auto-Reconnection** - Automatic reconnection with exponential backoff
- 📊 **Scalable Architecture** - Easy to extend with additional features

## Project Structure

```
Chat/
├── backend/
│   ├── src/
│   │   ├── server.js          # Express + Socket.io server
│   │   └── database.js        # SQLite database setup & queries
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── ChatContainer.js
    │   │   ├── MessageList.js
    │   │   ├── MessageInput.js
    │   │   └── UserNotification.js
    │   ├── styles/
    │   │   ├── ChatContainer.css
    │   │   ├── MessageList.css
    │   │   ├── MessageInput.css
    │   │   └── UserNotification.css
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Socket.io** - Real-time bidirectional communication
- **SQLite3** - Lightweight database
- **CORS** - Cross-Origin Resource Sharing

### Frontend
- **React.js** - UI library
- **Socket.io-client** - WebSocket client
- **CSS3** - Responsive styling with flexbox

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional):
```bash
copy .env.example .env
```

4. Start the server:
```bash
# For development with auto-reload
npm run dev

# For production
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. In a new terminal, navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will open automatically at `http://localhost:3000`

## Usage

1. **Enter your username** in the login screen to join the chat
2. **Type your message** in the input field at the bottom
3. **Press Enter or click Send** to send your message
4. **See real-time updates** as other users join and send messages
5. **Click Logout** to leave the chat

### Keyboard Shortcuts
- **Enter** - Send message
- **Shift + Enter** - New line in message
- **Ctrl/Cmd + Enter** - Alternative send (configurable)

## API & Events

### WebSocket Events

#### Client → Server
- `user_join` - Notify when a user joins
- `send_message` - Send a new message
- `typing` - Indicate user is typing (can be extended)

#### Server → Client
- `message_history` - Receive past messages on connection
- `receive_message` - Receive new messages
- `user_joined` - Notification when user joins
- `user_left` - Notification when user leaves
- `user_typing` - Typing indicator (can be extended)

## Message Schema

### Stored Message Format
```javascript
{
  id: number,              // Auto-incremented ID
  username: string,        // Username of sender
  message: string,         // Message content
  timestamp: datetime      // When message was sent
}
```

## Database

### SQLite Setup
- **Database File**: `chat_messages.db` (created in backend root)
- **Table**: `messages`
- **Retention**: All messages are persisted indefinitely

### Schema
```sql
CREATE TABLE messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL,
  message TEXT NOT NULL,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

## Responsive Design

The application is fully responsive:
- **Desktop** (1200px+) - Full featured layout with all components visible
- **Tablet** (768px - 1199px) - Optimized spacing and button sizes
- **Mobile** (< 768px) - Stacked layout, larger touch targets

Media breakpoints:
- `@media (max-width: 768px)` - Tablet and below
- `@media (max-width: 480px)` - Mobile devices

## Performance Optimizations

- Message history limit: 50 messages per session
- Efficient re-rendering with React hooks
- Optimized CSS animations
- Smooth scrolling to latest messages
- Debounced typing indicators (can be added)

## Future Enhancements

- [ ] User authentication & login system
- [ ] Private messaging between users
- [ ] Message editing and deletion
- [ ] Typing indicators
- [ ] File sharing
- [ ] Emoji support
- [ ] Message search & filtering
- [ ] User profiles
- [ ] Multiple chat rooms
- [ ] Message reactions
- [ ] Online user list with status
- [ ] Admin panel
- [ ] Message encryption

## Troubleshooting

### Connection Issues
- Ensure backend is running on `http://localhost:5000`
- Check CORS settings in `backend/src/server.js`
- Verify firewall isn't blocking port 5000

### Messages Not Sending
- Check console for errors
- Verify Socket.io connection is established
- Check database file permissions

### Frontend Not Loading
- Clear browser cache
- Verify React development server is running
- Check for port 3000 conflicts

## Development Tips

1. **Debug WebSocket Events**:
   - Open browser DevTools
   - Check Network tab → WS to see WebSocket traffic
   - Monitor Socket.io events in console

2. **Test Message History**:
   - Check `chat_messages.db` with SQLite viewer
   - Query database: `SELECT * FROM messages;`

3. **Performance Testing**:
   - Use React DevTools for component profiling
   - Monitor network tab for message payload sizes

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT License - Feel free to use this project for learning and development purposes.

## Support

For issues, questions, or suggestions, please create an issue or contact the development team.

---

**Happy Chatting!** 💬
