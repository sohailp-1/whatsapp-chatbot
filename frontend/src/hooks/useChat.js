import { useState, useRef, useCallback, useEffect } from 'react';
import { chatApi } from '../services/api';

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const statusTimeoutRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      if (statusTimeoutRef.current) {
        clearTimeout(statusTimeoutRef.current);
      }
    };
  }, []);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const addMessage = useCallback((message) => {
    setMessages(prev => [...prev, message]);
  }, []);

  const updateMessageStatus = useCallback((messageId, status) => {
    setMessages(prev => prev.map(msg =>
      msg.id === messageId ? { ...msg, status } : msg
    ));
  }, []);

  const startTyping = useCallback(() => {
    setIsTyping(true);
  }, []);

  const stopTyping = useCallback(() => {
    setIsTyping(false);
  }, []);

  const sendMessage = useCallback(async (message) => {
    if (!message.trim() || isLoading) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date(),
      status: 'sent' // Initial status
    };

    // Add user message immediately
    addMessage(userMessage);
    setInputValue('');
    setError(null);
    setIsLoading(true);

    try {
      // Start typing indicator when we begin API call
      setIsTyping(true);

      // Send to API
      const response = await chatApi.sendMessage(message, conversationId);

      if (!conversationId) {
        setConversationId(response.data.conversationId);
      }

      // Mark message as delivered after a short delay (simulating delivery)
      setTimeout(() => {
        updateMessageStatus(userMessage.id, 'delivered');
      }, 500);

      // Add AI response
      const aiMessage = {
        id: response.data.message.id,
        role: 'assistant',
        content: response.data.message.content,
        timestamp: new Date(response.data.message.timestamp)
      };

      addMessage(aiMessage);
    } catch (err) {
      console.error('Send message error:', err);

      // Show graceful system message instead of raw error
      const errorMessage = {
        id: Date.now().toString(),
        role: 'system',
        content: 'Network error. Please check your connection and try again.',
        timestamp: new Date(),
        isSystem: true,
        isError: true
      };

      addMessage(errorMessage);

      // Update user message status to error after delay
      setTimeout(() => {
        updateMessageStatus(userMessage.id, 'error');
      }, 1000);

      // Remove the system message after showing it
      setTimeout(() => {
        setMessages(prev => prev.filter(msg => msg.id !== errorMessage.id));
      }, 3000);
    } finally {
      setIsLoading(false);
      // Stop typing indicator when response arrives or error occurs
      setIsTyping(false);
    }
  }, [addMessage, conversationId, isLoading, updateMessageStatus]);

  const clearChat = useCallback(async () => {
    if (!conversationId) {
      setMessages([]);
      return;
    }

    try {
      await chatApi.clearConversation(conversationId);
      setMessages([]);
      setConversationId(null);
      setError(null);
    } catch (err) {
      setError('Failed to clear conversation');
      console.error('Clear chat error:', err);
    }
  }, [conversationId]);

  const handleInputChange = useCallback((e) => {
    setInputValue(e.target.value);
  }, []);

  const handleSend = useCallback(() => {
    sendMessage(inputValue);
  }, [inputValue, sendMessage]);

  const handleKeyPress = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  return {
    messages,
    inputValue,
    isTyping,
    isLoading,
    error,
    conversationId,
    messagesEndRef,
    setInputValue,
    sendMessage: handleSend,
    clearChat,
    handleInputChange,
    handleKeyPress
  };
};