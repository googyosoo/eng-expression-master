import { GoogleGenAI } from "@google/genai";

// Fix: Per coding guidelines, the API key is assumed to be available in process.env.API_KEY.
// The GoogleGenAI instance should be initialized directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const getSentenceFeedback = async (
  expression: string,
  userSentence: string
): Promise<string> => {
  // Fix: Removed check for 'ai' instance as it's now initialized unconditionally.
  // The original check for empty userSentence is still valid.
  if (!userSentence.trim()) {
    return "Please enter a sentence to get feedback."
  }

  const prompt = `
    You are a friendly and encouraging English teacher AI. A Korean student is learning the English expression "${expression}".
    The student's practice sentence is: "${userSentence}".

    Your task is to provide concise and helpful feedback in Korean. Follow these steps:
    1.  First, state whether the sentence is natural and correct. Use simple terms like "완벽해요!", "아주 자연스러워요!", or "조금 어색한 부분이 있어요.".
    2.  If the sentence is incorrect or unnatural, briefly explain why in a simple, easy-to-understand way.
    3.  Provide a corrected or more natural version of the sentence.
    4.  Keep the entire feedback under 3-4 sentences. Be encouraging!

    Example feedback format:
    "아주 자연스러운 문장이에요! 👍 'for now'를 정확한 뉘앙스로 잘 사용하셨어요."
    or
    "좋은 시도예요! 하지만 'I am hard to wake up'은 어색한 표현이에요. 주어를 'It'으로 시작해서 'It's hard for me to wake up.'이라고 말하는 것이 더 자연스럽답니다."
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching Gemini feedback:", error);
    return "피드백을 받아오는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
  }
};
