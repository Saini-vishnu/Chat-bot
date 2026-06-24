import React from 'react';
import '../styles/UserNotification.css';

function UserNotification({ type, username, message }) {
  return (
    <div className={`notification notification-${type}`}>
      <span>{message}</span>
    </div>
  );
}

export default UserNotification;
