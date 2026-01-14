
import { GoogleGenAI, Type } from "@google/genai";
import { PoemCardData } from "../types";
import { SYSTEM_PROMPT } from "../constants";

export const generatePoemCard = async (emotionContext: string): Promise<PoemCardData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `情境背景：${emotionContext}。請根據這個被丟掉的情緒，生成一份重生的溫暖詩籤。`,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          poem: { type: Type.STRING },
          meaning: { type: Type.STRING },
          blessing: { type: Type.STRING },
          theme: { type: Type.STRING },
        },
        required: ["title", "poem", "meaning", "blessing", "theme"],
      },
    },
  });

  try {
    const data = JSON.parse(response.text || '{}');
    return data as PoemCardData;
  } catch (error) {
    console.error("Failed to parse poem data", error);
    return {
      title: "溫暖的陪伴",
      poem: "陽光穿透雲層間，\n疲憊終會化輕煙。\n深吸一口氣，\n溫柔擁抱明天。",
      meaning: "這是一份來自心底的寧靜，告訴你辛苦了。",
      blessing: "願你的心境如晨曦般明亮。",
      theme: "peace"
    };
  }
};
