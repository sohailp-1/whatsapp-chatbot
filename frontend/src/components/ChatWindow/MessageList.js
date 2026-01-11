import React from 'react';
import MessageBubble from './MessageBubble';
import './MessageList.css';

const MessageList = ({ messages, isTyping, messagesEndRef }) => {
  if (messages.length === 0 && !isTyping) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          💬
        </div>
        <h3>Start a Conversation</h3>
        <p>Ask me anything! I'm here to help.</p>
      </div>
    );
  }

  return (
    <div className="message-list">
      {messages.map((message, index) => (
        <MessageBubble
          key={message.id}
          message={message}
          isLastMessage={index === messages.length - 1}
        />
      ))}

      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;