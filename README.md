# AI Chatbot Application

A full-stack AI chatbot application with a WhatsApp-like interface, built with React frontend and Node.js/Express backend.

## Features

### 🤖 AI Integration
- Support for both OpenAI and Google Gemini APIs
- Conversation context management
- Continuous chat with memory
- Error handling and retry mechanisms

### 💬 WhatsApp-like UI
- Message bubbles (user on right, bot on left)
- Time stamps and typing indicators
- Auto-scroll to latest messages
- Clean, responsive design
- Clear chat functionality

### 🛡️ Robust Architecture
- Proper error handling and validation
- Rate limiting protection
- Environment-based configuration
- CORS support for cross-origin requests

## Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Axios** - HTTP client for API communication
- **CSS-in-JS** - Component styling
- **Custom hooks** - State management with `useChat`

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Axios** - HTTP client for AI API calls
- **dotenv** - Environment variable management
- **CORS** - Cross-origin resource sharing

### AI APIs
- **OpenAI** - GPT-3.5 Turbo and beyond
- **Google Gemini** - Gemini Pro model
- Configurable via environment variables

## Project Structure

```
chatbot/
├── backend/                 # Node.js + Express API
│   ├── src/
│   │   ├── app.js          # Express application
│   │   ├── server.js       # Server startup
│   │   ├── config/
│   │   │   └── env.js      # Environment configuration
│   │   ├── controllers/
│   │   │   └── chatController.js # Chat API logic
│   │   ├── services/
│   │   │   ├── aiService.js    # AI API integration
│   │   │   └── conversationService.js # Context management
│   │   └── middleware/
│   │       ├── error.js        # Error handling
│   │       └── validation.js   # Request validation
│   └── package.json
├── frontend/                # React application
│   ├── public/
│   │   └── index.html      # HTML template
│   ├── src/
│   │   ├── App.js          # Main app component
│   │   ├── index.js        # App entry point
│   │   ├── components/
│   │   │   └── ChatWindow/ # Chat components
│   │   │       ├── ChatWindow.js
│   │   │       ├── MessageList.js
│   │   │       ├── MessageBubble.js
│   │   │       ├── TypingIndicator.js
│   │   │       └── InputBox.js
│   │   ├── hooks/
│   │   │   └── useChat.js  # Chat state management
│   │   ├── services/
│   │   │   └── api.js      # API communication
│   │   └── utils/
│   │       └── formatTime.js # Time formatting
│   └── package.json
└── README.md
```

## Installation

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Configure environment variables:
   ```bash
   # Edit .env file
   PORT=3001
   AI_API_TYPE=openai  # or gemini
   AI_API_KEY=your-api-key-here
   ```

5. Start the server:
   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Configure environment variables:
   ```bash
   # Edit .env file
   REACT_APP_API_BASE_URL=http://localhost:3001
   ```

5. Start the development server:
   ```bash
   npm start
   ```

## Configuration

### Environment Variables

#### Backend (.env)
```bash
# Server Configuration
PORT=3001
NODE_ENV=development

# AI Configuration
AI_API_TYPE=openai  # or gemini
AI_API_KEY=your-api-key-here

# OpenAI Specific
OPENAI_MODEL=gpt-3.5-turbo
OPENAI_MAX_TOKENS=150
OPENAI_TEMPERATURE=0.7

# Gemini Specific
GEMINI_MODEL=gemini-pro
GEMINI_MAX_TOKENS=150
GEMINI_TEMPERATURE=0.7
```

#### Frontend (.env)
```bash
REACT_APP_API_BASE_URL=http://localhost:3001
REACT_APP_CHAT_TITLE=AI Chatbot
REACT_APP_MAX_MESSAGE_LENGTH=2000
```

### AI API Setup

#### OpenAI
1. Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Set `AI_API_TYPE=openai` in backend .env
3. Set `AI_API_KEY=your-openai-api-key`

#### Google Gemini
1. Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Set `AI_API_TYPE=gemini` in backend .env
3. Set `AI_API_KEY=your-gemini-api-key`

## API Endpoints

### POST /api/chat
Send a message to the AI assistant.

**Request Body:**
```json
{
  "message": "Hello, how are you?",
  "conversationId": "optional-conversation-id"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "conversationId": "conversation-id",
    "message": {
      "id": "message-id",
      "role": "assistant",
      "content": "I'm doing well, thank you for asking!",
      "timestamp": "2024-01-08T10:30:00Z"
    },
    "usage": {
      "prompt_tokens": 10,
      "completion_tokens": 15,
      "total_tokens": 25
    }
  }
}
```

### GET /api/chat/:conversationId
Get a specific conversation.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "conversation-id",
    "messages": [
      {
        "id": "message-id",
        "role": "user",
        "content": "Hello",
        "timestamp": "2024-01-08T10:30:00Z"
      }
    ],
    "createdAt": "2024-01-08T10:30:00Z",
    "updatedAt": "2024-01-08T10:30:00Z"
  }
}
```

### DELETE /api/chat/:conversationId
Clear a conversation.

**Response:**
```json
{
  "success": true,
  "message": "Conversation cleared successfully"
}
```

## Usage

1. **Start Backend Server:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Start Frontend:**
   ```bash
   cd frontend
   npm start
   ```

3. **Open Browser:**
   Navigate to `http://localhost:3000`

4. **Start Chatting:**
   - Type messages in the input box
   - Press Enter or click Send
   - View AI responses with conversation history
   - Use Clear Chat to start a new conversation

## Features in Action

### 🔄 Continuous Conversation
The chatbot maintains context across multiple messages, allowing for natural, flowing conversations.

### ⏰ Time Stamps
Each message displays the time it was sent, providing context and conversation history.

### 💬 Typing Indicators
Visual feedback shows when the AI is processing your message, creating a more natural chat experience.

### 📱 Responsive Design
The application works seamlessly on desktop, tablet, and mobile devices.

### 🧹 Clear Chat
Easily start fresh conversations with the Clear Chat button.

## Error Handling

### Frontend Errors
- Network connectivity issues
- AI API service unavailable
- Rate limiting exceeded
- Invalid input validation

### Backend Errors
- AI API authentication failures
- Rate limiting protection
- Request validation errors
- Server-side exceptions

## Development

### Code Structure
- **Modular Design**: Each component has a specific responsibility
- **Error Boundaries**: Graceful error handling throughout
- **Type Safety**: Input validation and sanitization
- **Performance**: Optimized re-renders and memoization

### Testing
- Component testing with React Testing Library
- API testing with Jest and SuperTest
- Integration testing for end-to-end functionality

### Deployment
- Docker support for containerized deployment
- Environment-based configuration
- Production-ready build processes

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for your changes
5. Run the test suite
6. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:
- Create an issue on GitHub
- Check the documentation
- Review the code examples

## Future Enhancements

- [ ] User authentication and profiles
- [ ] File upload and image processing
- [ ] Voice input/output
- [ ] Multi-language support
- [ ] Advanced conversation analytics
- [ ] Plugin system for additional functionality
- [ ] Dark mode toggle
- [ ] Message reactions and emojis