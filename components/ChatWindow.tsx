
import React, { useRef, useEffect } from 'react';
import { ChatMessage, Sender } from '../types';

interface ChatWindowProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-700 rounded-b-lg">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`flex ${
            msg.sender === Sender.User ? 'justify-end' : 'justify-start'
          }`}
        >
          <div
            className={`max-w-[70%] px-4 py-2 rounded-lg shadow ${
              msg.sender === Sender.User
                ? 'bg-blue-500 text-white dark:bg-blue-600'
                : 'bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-gray-100'
            }`}
          >
            <p className="text-sm">{msg.text}</p>
            <span className="text-xs opacity-75 mt-1 block">
              {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>
      ))}
      {isLoading && (
        <div className="flex justify-start">
          <div className="max-w-[70%] px-4 py-2 rounded-lg shadow bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-gray-100 animate-pulse">
            <p className="text-sm">Thinking...</p>
          </div>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatWindow;
