
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getLuckyCommentary(prizeName: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `사용자가 룰렛 이벤트에서 '${prizeName}'을(를) 획득했습니다. 이에 대해 매우 재치있고 짧은(20자 이내) 축하 멘트 또는 위로 멘트를 한국어로 작성해주세요.`,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });
    return response.text || "행운은 계속됩니다!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return prizeName.includes("꽝") ? "아쉽지만 다음 기회를 노려보세요!" : "축하합니다! 대단한 행운이에요!";
  }
}
