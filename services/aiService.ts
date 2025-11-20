import { GoogleGenAI, Type } from "@google/genai";
import { StyleConsultationData, ConsultationResponse } from "../types";

const apiKey = process.env.API_KEY;

export const getStyleConsultation = async (data: StyleConsultationData): Promise<ConsultationResponse> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    You are a top-tier celebrity hair stylist at SmartStyle.
    Analyze the user's hair profile and suggest a modern, specific haircut or color service.
    
    User Profile:
    - Current Length: ${data.hairLength}
    - Texture: ${data.hairTexture}
    - Goal: ${data.styleGoal}
    - Main Concern: ${data.concern}

    Provide the output in JSON format with the following fields:
    - suggestion: The name of the cut/style/color.
    - reasoning: A persuasive, expert explanation of why this specific look elevates their style (max 2 sentences).
    - maintenanceLevel: "Low", "Medium", or "High".
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestion: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            maintenanceLevel: { type: Type.STRING }
          },
          required: ["suggestion", "reasoning", "maintenanceLevel"]
        }
      }
    });

    if (!response.text) {
        throw new Error("No response from AI");
    }

    const text = response.text;
    let result: ConsultationResponse;

    // Prioritize direct parsing as responseMimeType guarantees JSON most of the time
    try {
        result = JSON.parse(text) as ConsultationResponse;
    } catch (e) {
        // Fallback: try to extract JSON if the text contains markdown code blocks or conversational filler
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
           throw new Error("Invalid response format");
        }
        result = JSON.parse(jsonMatch[0]) as ConsultationResponse;
    }

    return result;

  } catch (error) {
    console.error("Consultation Error:", error);
    throw new Error("Unable to generate style advice at this time. Please try again.");
  }
};