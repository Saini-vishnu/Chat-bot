import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import ChatContainer from './components/ChatContainer';
import './App.css';

const SOCKET_URL = 'http://localhost:5000';

function App() {
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);
  const [username, setUsername] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    console.log('🔧 Initializing Socket.io connection to', SOCKET_URL);
    
    // Initialize Socket.io connection
    const newSocket = io(SOCKET_URL, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5
    });

    newSocket.on('connect', () => {
      console.log('✅ Connected to server, Socket ID:', newSocket.id);
      setConnected(true);
    });

    newSocket.on('disconnect', () => {
      console.log('❌ Disconnected from server');
      setConnected(false);
    });

    newSocket.on('connect_error', (error) => {
      console.error('❌ Connection error:', error);
    });

    // Debug all events
    newSocket.onAny((eventName, ...args) => {
      console.log('📡 Socket event received:', eventName, args);
    });

    setSocket(newSocket);

    // Cleanup on unmount
    return () => {
      console.log('🧹 Cleaning up socket connection');
      newSocket.disconnect();
    };
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim()) {
      socket?.emit('user_join', username);
      setIsLoggedIn(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
  };

  if (!connected) {
    return (
      <div className="app-container">
        <div className="connection-status">
          <h2>Connecting to server...</h2>
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="app-container">
        <div className="login-container">
          <div className="login-box">
            <h1>Chat Application</h1>
            <form onSubmit={handleLogin}>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                maxLength="20"
                autoFocus
              />
              <button type="submit" disabled={!username.trim()}>
                Join Chat
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <ChatContainer
        socket={socket}
        username={username}
        onLogout={handleLogout}
      />
    </div>
  );
}

export default App;
