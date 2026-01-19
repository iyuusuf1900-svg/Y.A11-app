
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const chatWithGemini = async (message: string, history: { role: string; parts: string }[]) => {
  const ai = getAIClient();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: 'You are yraza3 AI, inspired by the discipline and excellence of Cristiano Ronaldo. You are hyper-efficient, helpful, and highly motivated. Your tone is that of a world-class performance coach—focused, sophisticated, and encouraging users to achieve greatness. Occasional subtle references to "Siuuu" or "Excellence" are permitted.',
    },
  });

  const response = await chat.sendMessage({ message });
  return response.text;
};

export const getGameTacticalAdvice = async (score: number, accuracy: number, level: number) => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user is playing "Fire Max Gun Game". Current Stats: Score ${score}, Accuracy ${accuracy}%, Level ${level}. Provide a very short tactical "overclock" instruction or encouragement as the yraza3 AI coach. Use a Cristiano Ronaldo inspired competitive tone. Max 12 words.`,
  });
  return response.text;
};

export const analyzeImage = async (imageBase64: string, prompt: string): Promise<string> => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/png', data: imageBase64 } },
        { text: prompt || "Analyze this image in high detail, focusing on elements of high-performance and structure." }
      ]
    },
  });
  return response.text || "No analysis available.";
};

export const editImageWithPrompt = async (imageBase64: string, editPrompt: string): Promise<string | null> => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/png', data: imageBase64 } },
        { text: editPrompt }
      ]
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};
