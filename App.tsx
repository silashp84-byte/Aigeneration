
import React, { useState, useCallback } from 'react';
import { ChatMessage, Sender } from './types';
import { sendChatMessage } from './services/geminiService';
import ChatWindow from './components/ChatWindow';
import MessageInput from './components/MessageInput';
import PersonaSelector from './components/PersonaSelector';
import { PREDEFINED_PERSONAS } from './constants';

function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentPersonaInstruction, setCurrentPersonaInstruction] = useState<string>(
    PREDEFINED_PERSONAS[0].instruction // Default to the first persona's instruction
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handlePersonaChange = useCallback((instruction: string) => {
    setCurrentPersonaInstruction(instruction);
    // Optionally clear chat when persona changes, or just let it continue
    setMessages([]);
    setError(null); // Clear any previous errors
  }, []);

  const handleSendMessage = useCallback(async (text: string) => {
    const newUserMessage: ChatMessage = {
      id: Date.now().toString(),
      text,
      sender: Sender.User,
      timestamp: new Date(),
    };
    setMessages((prevMessages) => [...prevMessages, newUserMessage]);
    setIsLoading(true);
    setError(null); // Clear previous errors

    try {
      const response = await sendChatMessage({
        message: text,
        systemInstruction: currentPersonaInstruction,
      });

      const aiResponseText = response.text || "I'm sorry, I couldn't generate a response.";
      const newAIMessage: ChatMessage = {
        id: Date.now().toString() + '-ai',
        text: aiResponseText,
        sender: Sender.AI,
        timestamp: new Date(),
      };
      setMessages((prevMessages) => [...prevMessages, newAIMessage]);
    } catch (err: any) {
      console.error('Error sending message to Gemini:', err);
      setError('Failed to get a response from the AI. Please try again.');
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          id: Date.now().toString() + '-error',
          text: `Error: ${err.message || 'Unknown error occurred.'}`,
          sender: Sender.AI, // Display error as an AI message for context
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [currentPersonaInstruction]);

  return (
    <div className="flex flex-col h-full w-full max-w-4xl bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold p-4 text-center text-gray-800 dark:text-gray-100 bg-blue-600 dark:bg-blue-800 rounded-t-lg">
        AI Persona Shifter
      </h1>

      <PersonaSelector onPersonaChange={handlePersonaChange} />

      {error && (
        <div className="p-3 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 border-l-4 border-red-500 rounded-b-lg">
          {error}
        </div>
      )}

      <ChatWindow messages={messages} isLoading={isLoading} />
      <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
}

export default App;
