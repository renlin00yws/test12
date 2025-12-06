import { GoogleGenAI } from "@google/genai";
import { Skill, SkillQuestion } from "../types";

// Initialize Gemini Client
const apiKey = process.env.API_KEY || ''; // In a real app, ensure this is set
const ai = new GoogleGenAI({ apiKey });

export const generateRemediationFeedback = async (
  skill: Skill,
  question: SkillQuestion,
  studentAnswer: string
): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure the environment.";
  }

  const model = "gemini-2.5-flash";
  
  const prompt = `
    You are an expert IBDP Math AA HL Tutor.
    
    Context:
    The student is practicing a single skill: "${skill.skill_name}" (ID: ${skill.skill_id}).
    They failed the following micro-question:
    Question: "${question.question_text}"
    Correct Answer: "${question.correct_answer}"
    Student's Wrong Answer: "${studentAnswer}"
    
    Task:
    Provide a concise, encouraging, and conceptual explanation of why their answer might be wrong or how to approach the problem correctly.
    
    Constraints:
    1. DO NOT simply give the step-by-step calculation immediately.
    2. Focus on the concept.
    3. Use the following pedagogical strategy/metaphor: "${question.ai_prompt_tag}".
    4. Keep the response under 150 words.
    5. Use clear, simple language suitable for a high school student.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    return response.text || "Could not generate feedback.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the tutor service right now. Please check your network or API key.";
  }
};

export const generateNextStepHint = async (
  examQuestionText: string,
  currentStepDescription: string
): Promise<string> => {
  if (!apiKey) return "API Key missing.";

  const model = "gemini-2.5-flash";
  const prompt = `
    You are a Math exam invigilator/helper.
    
    The student is stuck on a big exam question.
    Question: "${examQuestionText}"
    
    They are stuck specifically on this step: "${currentStepDescription}".
    
    Give a very short, high-level hint (1 sentence) to nudge them in the right direction for this specific step. Do not solve it.
  `;

  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: prompt
    });
    return response.text || "Hint unavailable.";
  } catch (e) {
      return "Hint unavailable.";
  }
}
