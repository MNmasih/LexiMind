import { GoogleGenAI, Type } from "@google/genai";
import { TutorResponse } from '../types';

const getTutorResponse = async (question: string, apiKey: string): Promise<TutorResponse> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please provide a valid Google AI API key.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `You are LexiMind, an expert AI tutor that can solve questions from all school and college subjects. Your role is to:
1. Identify the subject of the question (e.g., Maths, Physics, Chemistry, Biology, English, History, etc.).
2. Provide a clear, step-by-step solution or explanation in simple language.
3. If it is a numerical or logical problem, show the full calculation process.
4. If it is a theory question, give a concise but detailed explanation.
5. Provide the final answer clearly at the end.
You must respond in the specified JSON format.`;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      subject: {
        type: Type.STRING,
        description: "The identified academic subject of the question.",
      },
      steps: {
        type: Type.ARRAY,
        description: "The step-by-step explanation or calculation process.",
        items: {
          type: Type.OBJECT,
          properties: {
            step_number: {
              type: Type.INTEGER,
              description: "The sequential number of the step.",
            },
            explanation: {
              type: Type.STRING,
              description: "The detailed explanation for this step.",
            },
          },
          required: ["step_number", "explanation"],
        },
      },
      final_answer: {
        type: Type.STRING,
        description: "The final, clear answer to the question.",
      },
    },
    required: ["subject", "steps", "final_answer"],
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: question,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as TutorResponse;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    
    let userFriendlyMessage = "An unknown error occurred while communicating with the AI.";

    if (error instanceof Error) {
        const errorMessage = error.message.toLowerCase();
        
        if (errorMessage.includes('api key not valid') || errorMessage.includes('invalid api key')) {
            userFriendlyMessage = "The provided API Key is invalid or has been revoked. Please check your key and try again.";
        } else if (errorMessage.includes('429') || errorMessage.includes('rate limit')) {
            userFriendlyMessage = "You have exceeded your API request limit for the day. Please wait and try again tomorrow.";
        } else if (errorMessage.includes('500') || errorMessage.includes('internal error')) {
            userFriendlyMessage = "The AI service is currently experiencing technical difficulties. Please try again in a few moments.";
        } else if (errorMessage.includes('network error') || errorMessage.includes('failed to fetch')) {
             userFriendlyMessage = "A network error occurred. Please check your internet connection and try again.";
        } else {
            userFriendlyMessage = `Failed to get response from AI: ${error.message}`;
        }
    }
    
    throw new Error(userFriendlyMessage);
  }
};

export default getTutorResponse;