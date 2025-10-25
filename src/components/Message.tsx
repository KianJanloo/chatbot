import React from 'react';

interface MessageProps {
  text: string;
  sender: 'user' | 'bot';
  timestamp?: string;
}

const Message: React.FC<MessageProps> = ({ text, sender, timestamp }) => {
  const isUser = sender === 'user';
  const currentTime = timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`flex items-end gap-2 mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center text-sm font-semibold">
          🤖
        </div>
      )}
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`max-w-xs px-4 py-3 rounded-2xl shadow-md ${
            isUser
              ? 'bg-blue-500 text-white rounded-br-sm'
              : 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-bl-sm border border-gray-200 dark:border-gray-600'
          }`}
        >
          {text}
        </div>
        <span className="text-xs text-gray-500 dark:text-gray-400 mt-1 px-2">
          {currentTime}
        </span>
      </div>
      {isUser && (
        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-sm font-semibold text-white">
          👤
        </div>
      )}
    </div>
  );
};

export default Message;
