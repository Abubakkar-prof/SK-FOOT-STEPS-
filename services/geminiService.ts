import { GoogleGenAI } from "@google/genai";
import { products } from './mockData';

// Initialize with a placeholder or env variable. 
// In a real scenario, this comes from process.env.API_KEY
const API_KEY = process.env.API_KEY || ''; 

let ai: GoogleGenAI | null = null;

if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
}

export const getStylistAdvice = async (userQuery: string, chatHistory: string[]): Promise<string> => {
  if (!ai) {
    return "I'm currently in demo mode. To activate my full AI styling capabilities, please configure the API_KEY in the environment.";
  }

  // Create a context string with available products (simplified to save tokens)
  const productContext = products.slice(0, 10).map(p => 
    `- ${p.title} ($${p.price}): ${p.category}, ${p.shortDescription}`
  ).join('\n');

  const systemInstruction = `You are "SoleBot", an expert fashion stylist for SoleCraft, a premium shoe store. 
  Your goal is to help customers find the perfect shoes based on their needs (comfort, style, occasion) using the product list below.
  
  Rules:
  1. Be professional, trendy, and helpful.
  2. Only recommend products from the provided list.
  3. Keep answers concise (under 100 words).
  4. If asked about shipping, say "We offer free shipping on orders over $150."

  Available Products:
  ${productContext}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `History: ${chatHistory.join('\n')} \n User: ${userQuery}`,
      config: {
        systemInstruction: systemInstruction,
      }
    });
    return response.text || "I'm sorry, I couldn't generate a recommendation right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the styling server right now. Please try again later.";
  }
};