import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Question, Difficulty } from "../types";
import { SYSTEM_INSTRUCTION, generatePrompt } from "../constants";

// Define the response schema for strictly typed JSON output
const questionSchema: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      section: { type: Type.STRING },
      title: { type: Type.STRING },
      scenario: { type: Type.STRING },
      options: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            text: { type: Type.STRING },
          },
          required: ["id", "text"]
        },
      },
      correctOptionId: { type: Type.STRING },
      explanation: { type: Type.STRING },
    },
    required: ["section", "title", "scenario", "options", "correctOptionId", "explanation"],
  },
};

export const generateTestQuestions = async (difficulty: Difficulty): Promise<Question[]> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API_KEY not found in environment variables");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: generatePrompt(difficulty),
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: questionSchema,
        temperature: 0.3, // Low temperature for precision and math accuracy
      },
    });

    const rawQuestions = JSON.parse(response.text || "[]");
    
    // Map to ensure IDs are numbers for the frontend logic
    return rawQuestions.map((q: any, index: number) => ({
      ...q,
      id: index + 1,
    }));

  } catch (error) {
    console.error("Failed to generate questions:", error);
    // Fallback or re-throw depending on app needs. 
    // For now we re-throw so the UI can show an error.
    throw error;
  }
};