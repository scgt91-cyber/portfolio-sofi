import { GoogleGenAI } from "@google/genai";

// Fix: Refactored to follow @google/genai coding guidelines
export const enhanceBio = async (currentBio: string, tone: 'professional' | 'cyberpunk' | 'minimalist'): Promise<string> => {
  // Fix: Directly check process.env.API_KEY and use standard initialization
  if (!process.env.API_KEY) {
    console.warn("API Key is missing. Returning mock response for demo purposes.");
    if (tone === 'cyberpunk') return "Neural architect & UI Weaver. I fuse logic circuits with aesthetic data streams to construct hyper-functional digital realities. Specialized in visual syntax and user-centric algorithms.";
    if (tone === 'minimalist') return "Design. Code. AI. Essential interfaces for complex systems.";
    return currentBio;
  }

  // Fix: Always use the named parameter pattern for initialization
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const prompt = `Rewrite the following professional bio for a UX/UI Designer & Developer. 
    Current Bio: "${currentBio}"
    
    Target Tone: ${tone}.
    
    Constraints:
    - Keep it under 40 words.
    - Make it sound like a 2025 innovative portfolio.
    - For 'cyberpunk', use tech-heavy, futuristic metaphoric language.
    - For 'minimalist', be extremely concise, using fragments.
    - For 'professional', make it sound high-end agency ready.
    - Do not use hashtags or emojis.
    `;

    // Fix: Using 'gemini-3-flash-preview' which is recommended for basic text tasks
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    // Fix: Directly access the .text property from GenerateContentResponse
    return response.text || currentBio;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI node. Please try again later.";
  }
};