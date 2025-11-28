import { GoogleGenAI } from "@google/genai";
import { NoticeData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCondolenceMessage = async (data: NoticeData): Promise<string> => {
  try {
    const prompt = `
      You are a helpful assistant for a Gujarati community.
      Create a very short, respectful, and polite condolence message (Avsan Nondh message) in Gujarati language based on the following details.
      The message should be suitable to append at the bottom of a WhatsApp death notification.
      
      Details:
      Name: ${data.name}
      Age: ${data.age}
      Village: ${data.nativeVillage}
      
      Do not repeat all the details, just write a 1-2 sentence soulful tribute praying for the departed soul.
      Output ONLY the Gujarati text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text?.trim() || "પ્રભુ દિવ્ય આત્માને શાંતિ અર્પે.";
  } catch (error) {
    console.error("Error generating message:", error);
    return "પ્રભુ દિવ્ય આત્માને શાંતિ અર્પે.";
  }
};