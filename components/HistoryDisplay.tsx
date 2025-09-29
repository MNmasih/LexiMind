import React from 'react';
import { HistoryEntry } from '../types';
import { HistoryIcon, TrashIcon } from './icons';

interface HistoryDisplayProps {
  history: HistoryEntry[];
  onSelect: (entry: HistoryEntry) => void;
  onClear: () => void;
}

const HistoryDisplay: React.FC<HistoryDisplayProps> = ({ history, onSelect, onClear }) => {
  if (history.length === 0) {
    return null; // Don't render the component if there's no history
  }

  return (
    <div className="mt-16">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <HistoryIcon />
          <h2 className="text-2xl font-bold text-gray-800">History</h2>
        </div>
        <button
          onClick={onClear}
          className="flex items-center space-x-2 text-sm text-red-500 hover:text-red-700 font-semibold focus:outline-none focus:ring-2 focus:ring-red-300 rounded-lg p-2 transition-colors"
          aria-label="Clear history"
        >
          <TrashIcon />
          <span>Clear History</span>
        </button>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200 max-h-96 overflow-y-auto">
        <ul className="divide-y divide-gray-200">
          {history.map((entry) => (
            <li key={entry.id}>
              <button
                onClick={() => onSelect(entry)}
                className="w-full text-left p-4 hover:bg-gray-50 focus:bg-gray-100 focus:outline-none rounded-lg transition-colors duration-200"
                aria-label={`View answer for: ${entry.question}`}
              >
                <p className="text-gray-800 font-medium truncate">{entry.question}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Subject: {entry.response.subject}
                </p>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HistoryDisplay;
