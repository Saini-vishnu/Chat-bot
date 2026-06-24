import React, { useState, useEffect, useRef } from 'react';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import UserNotification from './UserNotification';
import '../styles/ChatContainer.css';

function ChatContainer({ socket, username, onLogout }) {
  const [messages, setMessages] = useState([]);
  const [notification, setNotification] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!socket) {
      console.warn('⚠️ Socket not available yet');
      return;
    }

    console.log('🔌 Setting up socket listeners, Socket ID:', socket.id);

    // Receive message history
    const handleMessageHistory = (history) => {
      console.log('📨 Received message history:', history);
      setMessages(history || []);
    };

    // Receive new messages
    const handleReceiveMessage = (message) => {
      console.log('📨 Received new message:', message);
      setMessages((prevMessages) => [...prevMessages, message]);
    };

    // User join notification
    const handleUserJoined = (data) => {
      console.log('👋 User joined:', data);
      setNotification({
        type: 'join',
        username: data.username,
        message: data.message
      });
      setTimeout(() => setNotification(null), 3000);
    };

    // User left notification
    const handleUserLeft = (data) => {
      console.log('👋 User left:', data);
      setNotification({
        type: 'leave',
        username: data.username,
        message: data.message
      });
      setTimeout(() => setNotification(null), 3000);
    };

    // Error handling
    const handleError = (data) => {
      console.error('❌ Socket error:', data);
    };

    // Register all listeners
    socket.on('message_history', handleMessageHistory);
    socket.on('receive_message', handleReceiveMessage);
    socket.on('user_joined', handleUserJoined);
    socket.on('user_left', handleUserLeft);
    socket.on('error', handleError);

    console.log('✅ All socket listeners registered');

    // Cleanup function
    return () => {
      console.log('🧹 Removing socket listeners');
      socket.off('message_history', handleMessageHistory);
      socket.off('receive_message', handleReceiveMessage);
      socket.off('user_joined', handleUserJoined);
      socket.off('user_left', handleUserLeft);
      socket.off('error', handleError);
    };
  }, [socket]);

  const handleSendMessage = (message) => {
    console.log('handleSendMessage called with:', message);
    console.log('Socket connected:', socket !== null);
    console.log('Username:', username);
    if (socket && message.trim()) {
      const payload = {
        username,
        message: message.trim()
      };
      console.log('Emitting send_message with payload:', payload);
      socket.emit('send_message', payload);
    } else {
      console.warn('Message not sent - socket:', socket ? 'exists' : 'missing', 'message:', message.trim() ? 'valid' : 'empty');
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="header-content">
          <h1>Chat Room</h1>
          <span className="user-info">👤 {username}</span>
        </div>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>

      {notification && (
        <UserNotification
          type={notification.type}
          username={notification.username}
          message={notification.message}
        />
      )}

      <div className="chat-content">
        <MessageList messages={messages} currentUser={username} />
        <div ref={messagesEndRef} />
      </div>

      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  );
}

export default ChatContainer;
