const aiService = require('../services/aiService');
const conversationService = require('../services/conversationService');
const logger = require('../utils/logger');

class ChatController {
  async sendMessage(req, res) {
    try {
      const { message, conversationId } = req.body;

      // Get or create conversation
      let conversation;
      if (conversationId) {
        conversation = conversationService.getConversation(conversationId);
        if (!conversation) {
          return res.status(404).json({
            success: false,
            error: 'Conversation not found'
          });
        }
      } else {
        conversation = conversationService.createConversation();
      }

      // Add user message to conversation
      conversationService.addMessage(conversation.id, 'user', message);

      // Get conversation history for AI
      const messagesForAI = conversationService.getMessagesForAI(conversation.id);

      // Get AI response
      logger.info(`Processing message for conversation ${conversation.id}`);
      const aiResponse = await aiService.getResponse(messagesForAI);

      // Add AI response to conversation
      const botMessage = conversationService.addMessage(
        conversation.id,
        'assistant',
        aiResponse.content
      );

      // Return response
      res.json({
        success: true,
        data: {
          conversationId: conversation.id,
          message: {
            id: botMessage.id,
            role: 'assistant',
            content: aiResponse.content,
            timestamp: botMessage.timestamp
          },
          usage: aiResponse.usage
        }
      });

    } catch (error) {
      logger.error('ChatController sendMessage error:', error);

      if (error.message.includes('Conversation not found')) {
        return res.status(404).json({
          success: false,
          error: error.message
        });
      }

      if (error.message.includes('AI API request failed')) {
        return res.status(503).json({
          success: false,
          error: 'AI service temporarily unavailable'
        });
      }

      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  async getConversation(req, res) {
    try {
      const { conversationId } = req.params;

      const conversation = conversationService.getConversation(conversationId);

      if (!conversation) {
        return res.status(404).json({
          success: false,
          error: 'Conversation not found'
        });
      }

      res.json({
        success: true,
        data: conversation
      });

    } catch (error) {
      logger.error('ChatController getConversation error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  async clearConversation(req, res) {
    try {
      const { conversationId } = req.params;

      const deleted = conversationService.clearConversation(conversationId);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          error: 'Conversation not found'
        });
      }

      res.json({
        success: true,
        message: 'Conversation cleared successfully'
      });

    } catch (error) {
      logger.error('ChatController clearConversation error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }
}

module.exports = new ChatController();