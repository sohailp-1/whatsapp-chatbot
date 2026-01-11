import React from 'react';
import './App.css';
import ChatWindow from './components/ChatWindow/ChatWindow';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>AI Chatbot</h1>
        <p>Ask me anything!</p>
      </header>
      <main className="App-main">
        <ChatWindow />
      </main>
      <footer className="App-footer">
        <p>Powered by AI • Built with React & Express</p>
      </footer>
    </div>
  );
}

export default App;