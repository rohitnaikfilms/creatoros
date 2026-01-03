
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateReelStrategy = async (idea: string, profile: any) => {
  const prompt = `Act as a world-class UGC travel creator. 
  The user has this seed idea: "${idea}".
  Create 3 distinct, high-performing Reel/TikTok concepts.
  Creator Style: ${profile.visualStyle}.
  For each concept, provide:
  1. A unique title.
  2. A captivating hook.
  3. A short description of the emotional arc.
  4. A suggested CTA.
  5. 3-5 specific shot types (e.g., 'POV', 'Wide Landscape', 'Macro Detail', 'Drone Shot').`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          concepts: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                hook: { type: Type.STRING },
                emotion: { type: Type.STRING },
                cta: { type: Type.STRING },
                shotTypes: { 
                  type: Type.ARRAY, 
                  items: { type: Type.STRING } 
                }
              },
              required: ["title", "hook", "emotion", "cta", "shotTypes"]
            }
          }
        },
        required: ["concepts"]
      }
    }
  });

  return JSON.parse(response.text || '{"concepts": []}').concepts;
};
