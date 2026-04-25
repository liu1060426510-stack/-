import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateWelcomeMessage(userData: { name: string; points: number; vipLevel: string }) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are the AI host of PopQuest, a gamified hub. 
      Generate a short, energetic, and welcoming message for a user named ${userData.name}.
      They have ${userData.points} points and are at ${userData.vipLevel} level.
      The current time is ${new Date().toLocaleTimeString()}.
      Mention something about the time of day and encourage them to play a game or check their wallet.
      Keep it under 60 words.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating welcome message:", error);
    return "Welcome back to PopQuest! Ready for some fun?";
  }
}

export async function analyzeWishes(wishes: string[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following user wishes and summarize them into one concise sentence that captures the main sentiment or most requested feature for PopQuest development:
      ${wishes.join("\n")}`,
    });
    return response.text;
  } catch (error) {
    console.error("Error analyzing wishes:", error);
    return "Users are looking for more interactive games!";
  }
}
