import React from 'react';
import { formatTime } from '../../utils/formatTime';
import './MessageBubble.css';

const MessageBubble = ({ message, isLastMessage }) => {
  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';
  const isError = message.isError;

  if (isSystem) {
    return (
      <div className="system-message">
        <div className="system-content">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className={`message-bubble ${isUser ? 'user-bubble' : 'bot-bubble'} ${isError ? 'error-bubble' : ''}`}>
      <div className="message-content">
        {message.content}
      </div>
      <div className="message-meta">
        <div className="message-time">
          {formatTime(message.timestamp)}
        </div>
        {isUser && (
          <div className="message-status-container">
            {message.status === 'delivered' && (
              <div className="message-status delivered">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="#007aff"/>
                </svg>
              </div>
            )}
            {message.status === 'sent' && (
              <div className="message-status sent">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="#8e8e93"/>
                </svg>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;