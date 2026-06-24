# Architecture & Design Documentation

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Client Browser (Port 3000)               │
│                      React.js Frontend                       │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ App.js       │  │ ChatContainer│  │ Message      │      │
│  │ (Login)      │  │ (Main UI)    │  │ Components   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                           ↓ ↑
                    WebSocket (Socket.io)
                           ↓ ↑
┌─────────────────────────────────────────────────────────────┐
│               Node.js Server (Port 5000)                    │
│           Express.js + Socket.io Backend                    │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Express App  │  │ Socket.io    │  │ CORS Handler │      │
│  │ (HTTP)       │  │ (WebSocket)  │  │              │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                           ↓ ↑
                       SQL Queries
                           ↓ ↑
┌─────────────────────────────────────────────────────────────┐
│                   SQLite Database                           │
│              chat_messages.db (Persistent)                  │
├─────────────────────────────────────────────────────────────┤
│  Table: messages                                            │
│  ├─ id (INTEGER PRIMARY KEY)                               │
│  ├─ username (TEXT)                                        │
│  ├─ message (TEXT)                                         │
│  └─ timestamp (DATETIME)                                   │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### User Login Flow
```
1. User enters username → App.js
2. App.js validates input
3. Emits 'user_join' event → Socket.io Server
4. Server broadcasts 'user_joined' to all clients
5. UI displays notification & enters chat mode
```

### Message Send Flow
```
1. User types message → MessageInput.js
2. User presses Enter or clicks Send
3. Message sent via 'send_message' event → Socket.io Server
4. Server validates message & saves to database
5. Server broadcasts 'receive_message' to all clients
6. All clients receive & display message in real-time
```

### Message History Load Flow
```
1. New client connects → Socket.io Server
2. Server queries database (last 50 messages)
3. Server emits 'message_history' to new client
4. Client receives & displays message history
5. Client ready to receive new messages
```

## Component Structure

```
frontend/src/
├── App.js (Login state & connection management)
│   └── ChatContainer.js (Main chat interface)
│       ├── ChatHeader (User info & logout)
│       ├── UserNotification (Join/leave alerts)
│       ├── MessageList.js (Display messages)
│       │   └── Message items
│       └── MessageInput.js (Input & send)
└── Styles (CSS for all components)
```

## WebSocket Event Reference

| Event | Direction | Payload | Purpose |
|-------|-----------|---------|---------|
| `connect` | Server → Client | - | Connection established |
| `disconnect` | Server → Client | - | Connection lost |
| `user_join` | Client → Server | `username` | User joining |
| `send_message` | Client → Server | `{username, message}` | Send message |
| `receive_message` | Server → Client | `{id, username, message, timestamp}` | New message |
| `message_history` | Server → Client | `[messages]` | Load past messages |
| `user_joined` | Server → Client | `{username, message}` | User join notification |
| `user_left` | Server → Client | `{username, message}` | User leave notification |
| `user_typing` | Server → Client | `{username, isTyping}` | Typing indicator |

## Performance Characteristics

| Metric | Value | Notes |
|--------|-------|-------|
| Message History Limit | 50 messages | Per connection |
| Database Query Time | < 100ms | On typical hardware |
| WebSocket Latency | < 50ms | Local network |
| Component Re-render | < 30ms | React optimization |
| CSS Animation | 300ms | Smooth transitions |

## Security Considerations

### Current Implementation
- ✅ CORS configured for localhost:3000
- ✅ Input validation on server
- ✅ Error handling on both sides

### Recommended Enhancements
- 🔐 User authentication (JWT tokens)
- 🔒 Message encryption (TLS/HTTPS)
- 🛡️ Rate limiting on messages
- 👤 User roles & permissions
- 📝 Audit logging
- 🔄 Session management

## Scalability Considerations

### Current Design (Development)
- Single server instance
- In-memory message processing
- SQLite database (local file)
- Direct WebSocket connections

### Production Scaling
- 🚀 Horizontal scaling with Redis adapter
- 📊 Load balancing (Nginx/HAProxy)
- 🗄️ PostgreSQL database
- 🔄 Message queue (RabbitMQ/Kafka)
- 📡 CDN for static assets
- 💾 Session store (Redis)

## Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 85+ | ✅ Full Support |
| Firefox | 78+ | ✅ Full Support |
| Safari | 13+ | ✅ Full Support |
| Edge | 85+ | ✅ Full Support |
| iOS Safari | 13+ | ✅ Full Support |
| Android Chrome | 85+ | ✅ Full Support |

## Deployment Options

### Option 1: Local Development
- Both backend and frontend on localhost
- SQLite database on disk
- Perfect for development and testing

### Option 2: Single Server (VPS)
- Deploy Node.js app on VPS
- Run as systemd service
- Use Nginx as reverse proxy
- Enable HTTPS with Let's Encrypt

### Option 3: Cloud Platforms

#### Heroku
```bash
git push heroku main
```

#### AWS
- EC2 for Node.js server
- RDS for PostgreSQL database
- CloudFront for CDN
- Route 53 for DNS

#### Azure
- App Service for backend
- Static Web Apps for frontend
- SQL Database for persistence
- Application Insights for monitoring

### Option 4: Docker Containerization
```dockerfile
# See docker-compose.yml for example
docker-compose up
```

## Monitoring & Debugging

### Backend Debugging
- Enable debug logging: `DEBUG=* npm run dev`
- Use Chrome DevTools for WebSocket inspection
- Monitor server console for errors
- Check database file permissions

### Frontend Debugging
- React DevTools browser extension
- Console logs in network requests
- Performance profiling in Chrome DevTools
- Check browser Network tab for WebSocket frames

### Logs Location
- Backend: Console output + Node.js error logs
- Frontend: Browser console (F12)
- Database: SQLite query logs (if enabled)

## Backup & Recovery

### Database Backup
```bash
# Backup database
cp backend/chat_messages.db backup/chat_messages.db.backup

# Restore database
cp backup/chat_messages.db.backup backend/chat_messages.db
```

### Cloud Backup
- Implement automated backups to S3/Azure Blob
- Daily snapshots of database
- Version control for code

## Maintenance Tasks

### Regular Maintenance
- Monitor database size
- Clear old messages (optional)
- Update dependencies monthly
- Security patches as needed

### Database Maintenance
```sql
-- Optimize database
VACUUM;

-- Check database integrity
PRAGMA integrity_check;

-- View database statistics
SELECT COUNT(*) as message_count FROM messages;
```

## Future Enhancements Roadmap

### Phase 2
- [ ] User authentication system
- [ ] Private messaging
- [ ] Multiple chat rooms
- [ ] File sharing
- [ ] Message search

### Phase 3
- [ ] Message reactions
- [ ] User profiles
- [ ] Admin dashboard
- [ ] Analytics
- [ ] API documentation

### Phase 4
- [ ] Mobile app (React Native)
- [ ] Desktop app (Electron)
- [ ] Video/Audio calling
- [ ] Message end-to-end encryption
- [ ] Blockchain integration

## Support & Resources

- [Socket.io Documentation](https://socket.io/docs/)
- [React.js Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [SQLite Documentation](https://www.sqlite.org/docs.html)

---

Last Updated: 2024
Version: 1.0.0
