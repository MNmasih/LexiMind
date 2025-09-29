import React from 'react';
import { TutorResponse } from '../types';
import { SubjectIcon, StepsIcon, FinalAnswerIcon } from './icons';

interface ResponseDisplayProps {
  response: TutorResponse;
}

const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ response }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Subject */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
        <div className="flex items-center space-x-4">
          <div className="bg-blue-100 p-3 rounded-full text-blue-600">
            <SubjectIcon />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Subject</h2>
            <p className="text-2xl font-bold text-gray-800">{response.subject}</p>
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
        <div className="flex items-center space-x-4 mb-6">
          <div className="bg-green-100 p-3 rounded-full text-green-600">
            <StepsIcon />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Step-by-Step Solution</h2>
        </div>
        <div className="space-y-6">
          {response.steps.map((step) => (
            <div key={step.step_number} className="flex items-start space-x-4">
              <div className="flex-shrink-0 bg-green-500 text-white h-8 w-8 rounded-full flex items-center justify-center font-bold text-lg">
                {step.step_number}
              </div>
              <p className="text-gray-700 leading-relaxed pt-1">{step.explanation}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Final Answer */}
      <div className="bg-blue-500 text-white p-6 rounded-xl shadow-2xl">
        <div className="flex items-center space-x-4 mb-4">
          <div className="bg-white p-3 rounded-full text-blue-600">
            <FinalAnswerIcon />
          </div>
          <h2 className="text-2xl font-bold">Final Answer</h2>
        </div>
        <p className="text-lg leading-relaxed bg-blue-600 p-4 rounded-lg">{response.final_answer}</p>
      </div>
    </div>
  );
};

export default ResponseDisplay;
