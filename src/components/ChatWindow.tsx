import React from 'react';
import Message from './Message';
import ChatInput from './ChatInput';

interface MessageType {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp?: string;
}

const ChatWindow: React.FC = () => {
  // Placeholder for messages - user can implement state here
  const messages: MessageType[] = [
    {
      id: '1',
      text: 'Hello! How can I help you today?',
      sender: 'bot',
      timestamp: '10:30 AM'
    },
    {
      id: '2',
      text: 'I need help with my project.',
      sender: 'user',
      timestamp: '10:31 AM'
    }
  ];

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl overflow-hidden">
      {/* Chat Header */}
      <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <span className="text-xl">🤖</span>
          </div>
          <div>
            <h2 className="text-lg font-semibold">ChatBot Assistant</h2>
            <p className="text-sm text-blue-100">Online</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <button className="p-2 hover:bg-blue-700 rounded-full transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01" />
            </svg>
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-gray-800">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 dark:text-gray-400 mt-8">
            <div className="text-6xl mb-4">💬</div>
            <h3 className="text-lg font-medium mb-2">Start a conversation!</h3>
            <p className="text-sm">Type a message below to begin chatting.</p>
          </div>
        ) : (
          messages.map((msg) => (
            <Message key={msg.id} text={msg.text} sender={msg.sender} timestamp={msg.timestamp} />
          ))
        )}
      </div>

      {/* Input Area */}
      <ChatInput />
    </div>
  );
};

export default ChatWindow;
