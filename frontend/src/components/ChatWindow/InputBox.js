import React from 'react';
import './InputBox.css';

const InputBox = ({
  value,
  onChange,
  onSend,
  onKeyPress,
  disabled = false,
  placeholder = "Type your message..."
}) => {
  const handleSend = () => {
    if (!disabled && value.trim()) {
      onSend();
    }
  };

  const handleKeyDown = (e) => {
    onKeyPress(e);
  };

  return (
    <div className="input-box-container">
      <div className="input-box-wrapper">
        <textarea
          className="input-textarea"
          value={value}
          onChange={onChange}
          onKeyPress={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          maxLength={2000}
        />
        <button
          className={`send-button ${value.trim() ? 'active' : ''}`}
          onClick={handleSend}
          disabled={disabled || !value.trim()}
          title="Send (Ctrl+Enter)"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>
      <div className="input-hint">
        {value.length}/2000 characters
      </div>
    </div>
  );
};

export default InputBox;