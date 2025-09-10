import { GoogleGenAI, Type } from "@google/genai";
import type { TriviaQuestion } from '../types';
import type { Language } from '../LanguageContext';

// FIX: Initialize GoogleGenAI client strictly with process.env.API_KEY as per coding guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const triviaSchema = {
  type: Type.OBJECT,
  properties: {
    question: {
      type: Type.STRING,
      description: "The trivia question."
    },
    options: {
      type: Type.OBJECT,
      description: "An object containing four possible answers labeled A, B, C, and D.",
      properties: {
        A: { type: Type.STRING, description: "Answer option A." },
        B: { type: Type.STRING, description: "Answer option B." },
        C: { type: Type.STRING, description: "Answer option C." },
        D: { type: Type.STRING, description: "Answer option D." },
      },
      required: ["A", "B", "C", "D"]
    },
    correctAnswer: {
      type: Type.STRING,
      description: "The key of the correct answer, which must be one of 'A', 'B', 'C', or 'D'.",
      enum: ["A", "B", "C", "D"],
    },
    explanation: {
      type: Type.STRING,
      description: "A brief and informative explanation for why the correct answer is right."
    },
    difficulty: {
        type: Type.STRING,
        description: "The actual difficulty level of the generated question. Must be one of: Easy, Medium, Hard, Expert.",
        enum: ["Easy", "Medium", "Hard", "Expert"],
    },
  },
  required: ["question", "options", "correctAnswer", "explanation", "difficulty"]
};

export const generateTriviaQuestion = async (categories: string[], difficulty: string, language: Language): Promise<TriviaQuestion> => {
    try {
        const languageName = language === 'es' ? 'Spanish' : language === 'fr' ? 'French' : language === 'de' ? 'German' : 'English';

        const prompt = `Generate a unique, single, concise, multiple-choice trivia question in ${languageName}.
        Category: ${categories.join(', ')}
        Difficulty: ${difficulty}
        The question must not be a repeat of common trivia questions. Ensure the answer options are plausible but only one is correct. The question text should be short.
        All response fields (question, options, explanation) must be in ${languageName}.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: triviaSchema,
                temperature: 1.0, 
            },
        });

        const jsonText = response.text.trim();
        const triviaData = JSON.parse(jsonText);

        // Basic validation
        if (
            !triviaData.question ||
            !triviaData.options ||
            !triviaData.correctAnswer ||
            !triviaData.explanation ||
            !triviaData.difficulty
        ) {
            throw new Error("Received incomplete trivia data from API.");
        }

        return triviaData as TriviaQuestion;

    } catch (error) {
        console.error("Error generating trivia question:", error);
        // FIX: Removed specific API key error handling as per guidelines to assume the key is valid.
        throw new Error("Failed to generate a new trivia question. The AI might be busy, please try again.");
    }
};