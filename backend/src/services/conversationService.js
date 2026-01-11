const crypto = require('crypto');

class ConversationService {
  constructor() {
    // In-memory storage for conversations
    // In production, you'd want to use a database
    this.conversations = new Map();
    this.maxHistoryLength = 20; // Maximum number of messages to keep in history
  }

  generateConversationId() {
    return crypto.randomUUID();
  }

  getConversation(conversationId) {
    return this.conversations.get(conversationId);
  }

  createConversation() {
    const conversationId = this.generateConversationId();
    const conversation = {
      id: conversationId,
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.conversations.set(conversationId, conversation);
    return conversation;
  }

  addMessage(conversationId, role, content) {
    const conversation = this.conversations.get(conversationId);

    if (!conversation) {
      throw new Error('Conversation not found');
    }

    const message = {
      id: crypto.randomUUID(),
      role: role,
      content: content,
      timestamp: new Date()
    };

    conversation.messages.push(message);
    conversation.updatedAt = new Date();

    // Limit history length to prevent memory issues
    if (conversation.messages.length > this.maxHistoryLength) {
      conversation.messages = conversation.messages.slice(-this.maxHistoryLength);
    }

    return message;
  }

  getMessagesForAI(conversationId, maxTokens = 4000) {
    const conversation = this.conversations.get(conversationId);

    if (!conversation) {
      throw new Error('Conversation not found');
    }

    // Always include system message at the beginning
    const systemMessage = {
      role: 'system',
      content: 'You are a helpful AI assistant. Keep your responses concise and conversational.'
    };

    // Get recent messages, excluding system message
    const userMessages = conversation.messages.filter(m => m.role === 'user');
    const assistantMessages = conversation.messages.filter(m => m.role === 'assistant');

    // Build context with alternating user/assistant messages
    const contextMessages = [systemMessage];

    // Add messages in chronological order, alternating between user and assistant
    let userIndex = 0;
    let assistantIndex = 0;

    while (userIndex < userMessages.length || assistantIndex < assistantMessages.length) {
      if (userIndex < userMessages.length) {
        contextMessages.push({
          role: 'user',
          content: userMessages[userIndex].content
        });
        userIndex++;
      }

      if (assistantIndex < assistantMessages.length) {
        contextMessages.push({
          role: 'assistant',
          content: assistantMessages[assistantIndex].content
        });
        assistantIndex++;
      }
    }

    return contextMessages;
  }

  clearConversation(conversationId) {
    return this.conversations.delete(conversationId);
  }

  getAllConversations() {
    return Array.from(this.conversations.values());
  }
}

module.exports = new ConversationService();