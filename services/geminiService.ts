import { GoogleGenAI } from "@google/genai";
import { ReadmeConfig } from "../types";

const getGeminiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY is not defined in the environment variables.");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateReadme = async (
  content: string,
  config: ReadmeConfig
): Promise<string> => {
  const ai = getGeminiClient();

  const prompt = `
    You are an expert technical writer and developer advocate. Your task is to generate a comprehensive, visually appealing, and well-structured README.md file based on the raw project notes provided below.

    **Configuration:**
    - Tone: ${config.tone}
    - Include Status Badges: ${config.includeBadges ? "Yes (add generic placeholder badges for license, build, etc.)" : "No"}
    - Include Table of Contents: ${config.includeTableOfContents ? "Yes" : "No"}
    - Use Emojis: ${config.includeEmoji ? "Yes (use tastefully)" : "No"}

    **Instructions:**
    1. Organize the content into standard sections: Title, Description, Features, Tech Stack, Prerequisites, Installation, Usage, Contributing, License.
    2. If information for a specific section is missing in the raw text, infer reasonable defaults or omit the section if strictly necessary, but prefer adding a placeholder.
    3. Format the output strictly in Markdown.
    4. Ensure the layout is clean and readable.

    **Raw Project Content:**
    ${content}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    return response.text || "Failed to generate content.";
  } catch (error) {
    console.error("Error generating README:", error);
    throw new Error("Failed to communicate with Gemini API.");
  }
};
