
import { GoogleGenAI, Type } from "@google/genai";
import type { DeckSlide } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.STRING,
        description: "The title of the pitch deck slide (e.g., 'Problem', 'Solution', 'Market Size').",
      },
      bullets: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING,
        },
        description: "An array of 3-5 concise bullet points for this slide.",
      },
    },
    required: ["title", "bullets"],
  },
};

export const generatePitchDeck = async (idea: string): Promise<DeckSlide[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `My business idea is: ${idea}`,
      config: {
        systemInstruction: `You are an expert pitch deck creator for startups. Your task is to take a business idea and generate a standard, compelling 10-slide pitch deck structure. For each slide, provide a clear title and 3-5 concise bullet points. Focus on clarity, impact, and a logical flow. The standard 10 slides are: 1. Company Purpose, 2. Problem, 3. Solution, 4. Why Now?, 5. Market Size, 6. Competition, 7. Product, 8. Business Model, 9. Team, 10. The Ask.`,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    const deck = JSON.parse(jsonText);
    return deck as DeckSlide[];
  } catch (error) {
    console.error("Error generating pitch deck:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate pitch deck: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating the pitch deck.");
  }
};
