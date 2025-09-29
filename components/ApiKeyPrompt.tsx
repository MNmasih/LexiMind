import React, { useState } from 'react';
import { LightbulbIcon } from './icons';

interface ApiKeyPromptProps {
  onApiKeySubmit: (apiKey: string) => void;
}

const ApiKeyPrompt: React.FC<ApiKeyPromptProps> = ({ onApiKeySubmit }) => {
  const [key, setKey] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (key.trim()) {
      onApiKeySubmit(key);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center font-sans">
      <div className="max-w-md w-full mx-auto p-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
          <header className="text-center mb-8">
            <div className="flex justify-center items-center gap-4 mb-4">
              <LightbulbIcon />
              <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                LexiMind
              </h1>
            </div>
            <p className="text-lg text-gray-600">
              Welcome! Please enter your Google AI API key to begin.
            </p>
          </header>
          <form onSubmit={handleSubmit}>
            <label htmlFor="api-key-input" className="block text-lg font-semibold text-gray-700 mb-2">
              Google AI API Key
            </label>
            <input
              id="api-key-input"
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="Enter your API key here"
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out text-base"
            />
            <button
              type="submit"
              className="mt-6 w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-transform transform hover:scale-105 duration-300"
            >
              Save & Start
            </button>
            <p className="text-xs text-gray-500 mt-4 text-center">
              Your API key is stored locally in your browser and is never sent to our servers.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyPrompt;