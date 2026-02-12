
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

interface SendMessageOptions {
  message: string;
  systemInstruction?: string;
}

/**
 * Sends a message to the Gemini API with an optional system instruction.
 * @param options The message and optional system instruction.
 * @returns The generated content response from the AI.
 */
export async function sendChatMessage(options: SendMessageOptions): Promise<GenerateContentResponse> {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is not defined in the environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const modelName = "gemini-3-flash-preview"; // Default model for text tasks

  const config: { systemInstruction?: string } = {};
  if (options.systemInstruction) {
    config.systemInstruction = options.systemInstruction;
  }

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: modelName,
    contents: options.message,
    config: config,
  });

  return response;
}
