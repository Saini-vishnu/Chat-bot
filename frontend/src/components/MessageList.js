import React from 'react';
import '../styles/MessageList.css';

function MessageList({ messages, currentUser }) {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="messages-list">
      {messages.length === 0 ? (
        <div className="empty-state">
          <p>No messages yet. Start the conversation!</p>
        </div>
      ) : (
        messages.map((msg, index) => (
          <div
            key={msg.id || index}
            className={`message ${msg.username === currentUser ? 'current-user' : 'other-user'}`}
          >
            <div className="message-header">
              <span className="username">{msg.username}</span>
              <span className="timestamp">{formatTime(msg.timestamp)}</span>
            </div>
            <div className="message-content">
              <p>{msg.message}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MessageList;
