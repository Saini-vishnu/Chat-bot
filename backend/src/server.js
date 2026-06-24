const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');
const { saveMessage, getMessageHistory } = require('./database');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Socket.io events
io.on('connection', async (socket) => {
  console.log('🆕 New user connected:', socket.id);
  console.log(`👥 Total connected clients: ${io.engine.clientsCount}`);

  // Send message history to newly connected user
  try {
    const history = await getMessageHistory(50);
    console.log(`📤 Sending ${history.length} messages to new client`);
    socket.emit('message_history', history);
  } catch (err) {
    console.error('Error fetching message history:', err);
  }

  // Handle incoming messages
  socket.on('send_message', async (data) => {
    console.log('Message received from client:', data);
    try {
      const { username, message } = data;

      // Validate input
      if (!username || !message) {
        console.error('Missing username or message');
        socket.emit('error', { error: 'Username and message are required' });
        return;
      }

      console.log(`Saving message from ${username}: ${message}`);
      // Save to database
      const savedMessage = await saveMessage(username, message);
      console.log('Message saved successfully:', savedMessage);

      // Broadcast to all connected clients
      const messagePayload = {
        id: savedMessage.id,
        username: savedMessage.username,
        message: savedMessage.message,
        timestamp: savedMessage.timestamp
      };
      console.log('📡 Broadcasting message to all clients:', messagePayload);
      io.emit('receive_message', messagePayload);
      console.log('✅ Message broadcast complete');

    } catch (err) {
      console.error('Error saving message:', err);
      socket.emit('error', { error: 'Failed to send message' });
    }
  });

  // Handle user join
  socket.on('user_join', (username) => {
    socket.username = username;
    io.emit('user_joined', {
      username,
      message: `${username} joined the chat`,
      timestamp: new Date()
    });
    console.log(`${username} joined the chat`);
  });

  // Handle user leave
  socket.on('disconnect', () => {
    if (socket.username) {
      io.emit('user_left', {
        username: socket.username,
        message: `${socket.username} left the chat`,
        timestamp: new Date()
      });
      console.log(`${socket.username} left the chat`);
    }
  });

  // Handle typing indicator
  socket.on('typing', (data) => {
    socket.broadcast.emit('user_typing', {
      username: data.username,
      isTyping: data.isTyping
    });
  });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
