import React from 'react';
import { useChat } from '../../hooks/useChat';
import MessageList from './MessageList';
import InputBox from './InputBox';
import TypingIndicator from './TypingIndicator';
import './ChatWindow.css';

const ChatWindow = () => {
  const {
    messages,
    inputValue,
    isTyping,
    isLoading,
    error,
    conversationId,
    messagesEndRef,
    sendMessage,
    clearChat,
    handleInputChange,
    handleKeyPress
  } = useChat();

  const handleSend = () => {
    if (!isLoading) {
      sendMessage();
    }
  };

  return (
    <div className="chat-window">
      {/* Chat Header */}
      <div className="chat-header">
        <div className="chat-header-content">
          <div className="chat-title">
            <div className="user-avatar">🤖</div>
            <div>
              <h3>AI Assistant</h3>
              <span className="status-indicator">
                {isTyping ? (
                  <span className="typing-status">typing...</span>
                ) : (
                  <span className="online-status">online</span>
                )}
              </span>
            </div>
          </div>
          <div className="chat-actions">
            <button
              className="clear-chat-btn"
              onClick={clearChat}
              disabled={messages.length === 0}
              title="Clear conversation"
            >
              Clear Chat
            </button>
          </div>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="error-banner">
          <span className="error-text">{error}</span>
          <button
            className="retry-btn"
            onClick={() => sendMessage(inputValue)}
          >
            Retry
          </button>
        </div>
      )}

      {/* Message List */}
      <MessageList
        messages={messages}
        isTyping={isTyping}
        messagesEndRef={messagesEndRef}
      />

      {/* Typing Indicator - appears in chat area above input bar */}
      {isTyping && (
        <div className="typing-indicator-container">
          <TypingIndicator />
        </div>
      )}

      {/* Input Box */}
      <InputBox
        value={inputValue}
        onChange={handleInputChange}
        onSend={handleSend}
        onKeyPress={handleKeyPress}
        disabled={isLoading}
        placeholder={isLoading ? "Thinking..." : "Type your message..."}
      />
    </div>
  );
};

export default ChatWindow;