import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const generateThemeRecommendations = async (businessType: string, userIntent: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a web design expert for Akrit Web Studio. 
      A client with a ${businessType} business wants a website. 
      Their intent is: ${userIntent}. 
      Recommend 3 futuristic website themes with descriptions, features, and suggested color schemes.
      Format the response as JSON.`,
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("AI Generation Error:", error);
    return [];
  }
};

export const chatWithSupport = async (message: string, history: { role: string, content: string }[]) => {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: "You are the AI assistant for Akrit Web Studio. You help users with web design, business automation, and agency services. Be professional, futuristic, and helpful."
      }
    });

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
            ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.content }] })),
            { role: 'user', parts: [{ text: message }] }
        ]
    });

    return response.text;
  } catch (error) {
    console.error("AI Chat Error:", error);
    return "I'm having trouble connecting to my creative circuits. Please try again soon.";
  }
};
