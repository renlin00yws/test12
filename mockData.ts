import { Skill, SkillQuestion, ExamQuestion, StudentPerformance } from './types';

export const SKILL_BANK: Skill[] = [
  {
    skill_id: "CALC_A2",
    topic_id: "CALC_5",
    skill_name: "Chain Rule Application",
    prerequisites: ["ALG_E1"],
    difficulty: "HL_3"
  },
  {
    skill_id: "ALG_E1",
    topic_id: "ALG_1",
    skill_name: "Exponential Laws",
    prerequisites: [],
    difficulty: "SL_2"
  },
  {
    skill_id: "CALC_P2",
    topic_id: "CALC_6",
    skill_name: "Product Rule",
    prerequisites: ["CALC_D1"],
    difficulty: "HL_3"
  },
  {
    skill_id: "CALC_I1",
    topic_id: "CALC_7",
    skill_name: "Integration by Parts",
    prerequisites: ["CALC_P2"],
    difficulty: "HL_4"
  }
];

export const SKILL_QUESTIONS: SkillQuestion[] = [
  {
    q_id: "CALC_A2_P1",
    skill_id: "CALC_A2",
    question_text: "Find the derivative of f(x) = e^(4x^2).",
    correct_answer: "8xe^(4x^2)",
    ai_prompt_tag: "Explain Chain Rule using the 'Russian Nesting Doll' metaphor."
  },
  {
    q_id: "CALC_A2_P2",
    skill_id: "CALC_A2",
    question_text: "Differentiate y = sin(3x + 1).",
    correct_answer: "3cos(3x+1)",
    ai_prompt_tag: "Explain how to identify the 'inner' and 'outer' functions."
  },
  {
    q_id: "ALG_E1_P1",
    skill_id: "ALG_E1",
    question_text: "Simplify (e^x)^3 * e^2x.",
    correct_answer: "e^(5x)",
    ai_prompt_tag: "Explain the laws of exponents when multiplying same bases."
  },
  {
    q_id: "CALC_P2_P1",
    skill_id: "CALC_P2",
    question_text: "Find the derivative of y = x * sin(x).",
    correct_answer: "sin(x) + xcos(x)",
    ai_prompt_tag: "Explain the structure u'v + uv' for Product Rule."
  }
];

export const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    exam_q_id: "IB_MAY_19_HL_P1_Q8",
    title: "Calculus - Integration & Derivatives",
    mark_allocation: 6,
    question_text: "Let f(x) = x * e^(4x^2). Find the integral of f(x) with respect to x.",
    model_answer_final: "(1/8)e^(4x^2) + C",
    skill_breakdown: [
      {
        step: 1,
        skill_id: "ALG_E1",
        marks: 1,
        description: "Recognizing exponential form structure"
      },
      {
        step: 2,
        skill_id: "CALC_A2",
        marks: 2,
        description: "Reverse Chain Rule (Integration by Substitution recognition)"
      },
      {
        step: 3,
        skill_id: "CALC_I1",
        marks: 3,
        description: "Execution of integration steps (standard or substitution)"
      }
    ]
  },
  {
    exam_q_id: "IB_NOV_20_HL_P2_Q3",
    title: "Calculus - Product Rule",
    mark_allocation: 5,
    question_text: "Find the gradient of the tangent to the curve y = x^2 * ln(x) at x = e.",
    model_answer_final: "3e",
    skill_breakdown: [
      {
        step: 1,
        skill_id: "CALC_P2",
        marks: 3,
        description: "Applying the Product Rule to find dy/dx"
      },
      {
        step: 2,
        skill_id: "ALG_E1",
        marks: 2,
        description: "Evaluating natural log and exponential at specific point"
      }
    ]
  }
];

export const STUDENT_PERFORMANCE_DATA: StudentPerformance[] = [
  {
    user_id: "STUDENT_SMITH_101",
    exam_q_id: "IB_MAY_19_HL_P1_Q8",
    overall_score: 2,
    skills_missed: ["CALC_A2", "CALC_I1"],
    remediation_status: { "CALC_A2": "Pending", "CALC_I1": "Pending" },
    timestamp: "2023-05-10T10:00:00Z"
  },
  {
    user_id: "STUDENT_JONES_102",
    exam_q_id: "IB_MAY_19_HL_P1_Q8",
    overall_score: 5,
    skills_missed: ["ALG_E1"],
    remediation_status: { "ALG_E1": "Completed" },
    timestamp: "2023-05-11T14:30:00Z"
  },
  {
    user_id: "STUDENT_LEE_103",
    exam_q_id: "IB_NOV_20_HL_P2_Q3",
    overall_score: 1,
    skills_missed: ["CALC_P2", "ALG_E1"],
    remediation_status: { "CALC_P2": "In Progress" },
    timestamp: "2023-05-12T09:15:00Z"
  },
    {
    user_id: "STUDENT_SMITH_101",
    exam_q_id: "IB_NOV_20_HL_P2_Q3",
    overall_score: 3,
    skills_missed: ["CALC_P2"],
    remediation_status: { "CALC_P2": "Pending" },
    timestamp: "2023-05-12T09:15:00Z"
  }
];
