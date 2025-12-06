// 1. Skill Bank
export interface Skill {
  skill_id: string;
  topic_id: string;
  skill_name: string;
  prerequisites: string[];
  difficulty: string;
}

// 2. Skill-Based Practice Questions
export interface SkillQuestion {
  q_id: string;
  skill_id: string;
  question_text: string;
  correct_answer: string;
  ai_prompt_tag: string;
}

// Skill Breakdown Step for Exam Questions
export interface SkillBreakdownStep {
  step: number;
  skill_id: string;
  marks: number;
  description: string;
}

// 3. Full IB Exam Questions
export interface ExamQuestion {
  exam_q_id: string;
  mark_allocation: number;
  question_text: string;
  skill_breakdown: SkillBreakdownStep[];
  model_answer_final: string;
  title: string; // Added for UI display
}

// 4. Student Performance Data
export interface StudentPerformance {
  user_id: string;
  exam_q_id: string;
  overall_score: number;
  skills_missed: string[];
  remediation_status: Record<string, string>; // e.g., {"CALC_C1": "Completed"}
  timestamp: string;
}

// App internal state types
export type UserRole = 'student' | 'teacher' | null;

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  EXAM_ATTEMPT = 'EXAM_ATTEMPT',
  EXAM_RESULT = 'EXAM_RESULT',
  REMEDIATION = 'REMEDIATION',
}
