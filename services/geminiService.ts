import { GoogleGenAI } from "@google/genai";
import { Asset } from '../types';

// Initialize Gemini AI only if API key is available
let ai: GoogleGenAI | null = null;

const getAI = () => {
  if (!ai && import.meta.env.VITE_API_KEY && import.meta.env.VITE_API_KEY !== 'your_google_gemini_api_key_here') {
    try {
      ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });
    } catch (error) {
      console.error("Failed to initialize Gemini AI:", error);
      return null;
    }
  }
  return ai;
};

export const generateFleetReport = async (assets: Asset[]): Promise<string> => {
  const aiInstance = getAI();
  if (!aiInstance) {
    return "AI service is not configured. Please set a valid VITE_API_KEY in your environment variables.";
  }

  try {
    const dataSummary = assets.map(a =>
      `ID: ${a.id}, Status: ${a.status}, Fuel: ${a.fuelLevel}%, Location: [${a.location.lat}, ${a.location.lng}]`
    ).join('\n');

    const response = await aiInstance.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a logistics operations manager assistant. Analyze the following fleet data and provide a concise, strategic summary (max 100 words). Focus on efficiency, potential risks (low fuel, breakdowns), and overall health. Data:\n${dataSummary}`,
    });

    return response.text || "No analysis available.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to generate AI report at this time. Please check your API connection.";
  }
};

export const askAssistant = async (query: string, contextData: string): Promise<string> => {
  const aiInstance = getAI();
  if (!aiInstance) {
    return "AI service is not configured. Please set a valid VITE_API_KEY in your environment variables.";
  }

  try {
    const response = await aiInstance.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Context Data: ${contextData}\n\nUser Query: ${query}\n\nAnswer as a helpful logistics assistant.`,
    });
    return response.text || "I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI Assistant is currently offline.";
  }
}