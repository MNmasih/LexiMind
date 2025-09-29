import React, { useState, useEffect, useRef } from 'react';
import getTutorResponse from './services/geminiService';
import { TutorResponse, HistoryEntry } from './types';
import ResponseDisplay from './components/ResponseDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorDisplay from './components/ErrorDisplay';
import { LightbulbIcon } from './components/icons';
import ApiKeyPrompt from './components/ApiKeyPrompt';
import HistoryDisplay from './components/HistoryDisplay';

const App: React.FC = () => {
  const [apiKey, setApiKey] = useState<string | null>(() => localStorage.getItem('gemini-api-key'));
  const [question, setQuestion] = useState<string>(() => localStorage.getItem('leximind-autosaved-question') || '');
  const [response, setResponse] = useState<TutorResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try {
        const savedHistory = localStorage.getItem('leximind-history');
        return savedHistory ? JSON.parse(savedHistory) : [];
    } catch (e) {
        console.error("Failed to parse history from localStorage", e);
        return [];
    }
  });

  const questionRef = useRef(question);
  questionRef.current = question;

  useEffect(() => {
    const autoSaveInterval = setInterval(() => {
      const currentQuestion = questionRef.current;
      if (currentQuestion.trim()) {
        localStorage.setItem('leximind-autosaved-question', currentQuestion);
      } else {
        localStorage.removeItem('leximind-autosaved-question');
      }
    }, 30000); // Auto-save every 30 seconds

    return () => {
      clearInterval(autoSaveInterval);
    };
  }, []); // Run only on component mount

  const handleApiKeySave = (key: string) => {
    if (key.trim()) {
      localStorage.setItem('gemini-api-key', key.trim());
      setApiKey(key.trim());
    }
  };
  
  const handleClearApiKey = () => {
    localStorage.removeItem('gemini-api-key');
    setApiKey(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) {
      setError("Please enter a question.");
      return;
    }

    if (!apiKey) {
      setError("API Key is missing. Please set it again.");
      handleClearApiKey();
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setResponse(null);

    try {
      const result = await getTutorResponse(question, apiKey);
      setResponse(result);
      
      const newEntry: HistoryEntry = { id: Date.now().toString(), question, response: result };
      const updatedHistory = [newEntry, ...history];
      setHistory(updatedHistory);
      localStorage.setItem('leximind-history', JSON.stringify(updatedHistory));

      // Clear auto-saved question and input field after success
      localStorage.removeItem('leximind-autosaved-question');
      setQuestion('');

    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistory = (entry: HistoryEntry) => {
    setQuestion(entry.question);
    setResponse(entry.response);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear your entire history? This action cannot be undone.")) {
        setHistory([]);
        localStorage.removeItem('leximind-history');
    }
  };
  
  if (!apiKey) {
    return <ApiKeyPrompt onApiKeySubmit={handleApiKeySave} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-3xl mx-auto">
          
          <header className="text-center mb-10">
            <div className="flex justify-center items-center gap-4 mb-4">
              <LightbulbIcon />
              <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">
                LexiMind
              </h1>
            </div>
            <p className="text-xl text-gray-600">
              Your expert AI tutor for any school or college subject.
            </p>
          </header>

          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mb-8">
            <form onSubmit={handleSubmit}>
              <label htmlFor="question-input" className="block text-lg font-semibold text-gray-700 mb-2">
                Student’s Question
              </label>
              <textarea
                id="question-input"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="e.g., What is the Pythagorean theorem and how is it used?"
                className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out text-base resize-none"
                disabled={isLoading}
                aria-label="Question Input"
              />
              <button
                type="submit"
                className="mt-4 w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:bg-gray-400 disabled:cursor-not-allowed transition-transform transform hover:scale-105 duration-300"
                disabled={isLoading}
              >
                {isLoading ? 'Solving...' : 'Solve Question'}
              </button>
            </form>
          </div>

          <div className="mt-8">
            {isLoading && <LoadingSpinner />}
            {error && <ErrorDisplay message={error} />}
            {response && <ResponseDisplay response={response} />}
          </div>
          
          <HistoryDisplay 
            history={history} 
            onSelect={handleSelectHistory}
            onClear={handleClearHistory}
          />

          <footer className="text-center mt-12">
            <button 
              onClick={handleClearApiKey}
              className="text-sm text-gray-500 hover:text-gray-700 underline focus:outline-none focus:ring-2 focus:ring-blue-300 rounded"
            >
              Change API Key
            </button>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default App;