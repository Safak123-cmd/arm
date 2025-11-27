import { GoogleGenAI, Type } from "@google/genai";
import { Difficulty, Theme, MathProblem } from '../types';

// Initialize the API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateMathProblem = async (
  theme: Theme,
  difficulty: Difficulty
): Promise<MathProblem> => {
  const model = "gemini-2.5-flash";

  let promptConstraint = "";
  switch (difficulty) {
    case Difficulty.EASY:
      promptConstraint = "Generate two numbers whose sum is between 2 and 10. Both numbers must be positive integers.";
      break;
    case Difficulty.MEDIUM:
      promptConstraint = "Generate two numbers whose sum is between 11 and 20. Both numbers must be positive integers.";
      break;
    case Difficulty.HARD:
      promptConstraint = "Generate two numbers whose sum is between 20 and 50. Both numbers must be positive integers.";
      break;
  }

  const prompt = `
    Create a fun, child-friendly addition math problem based on the theme: "${theme}".
    ${promptConstraint}
    The "questionText" should be a short, engaging sentence involving the two numbers and the theme objects (e.g., "3 cats met 2 more cats.").
    The "visualEmoji" should be a single emoji related to the theme/objects.
    The "encouragement" should be a very short positive phrase (max 5 words) to say if they get it right.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questionText: { type: Type.STRING },
            number1: { type: Type.INTEGER },
            number2: { type: Type.INTEGER },
            answer: { type: Type.INTEGER },
            visualEmoji: { type: Type.STRING },
            encouragement: { type: Type.STRING },
          },
          required: ["questionText", "number1", "number2", "answer", "visualEmoji", "encouragement"],
        },
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
       throw new Error("Empty response from AI");
    }
    
    const problem = JSON.parse(jsonText) as MathProblem;
    return problem;

  } catch (error) {
    console.error("Error generating math problem:", error);
    // Fallback if API fails to ensure game doesn't crash
    return {
      questionText: `What is the sum of these numbers?`,
      number1: 2,
      number2: 3,
      answer: 5,
      visualEmoji: "❓",
      encouragement: "Great job!",
    };
  }
};
