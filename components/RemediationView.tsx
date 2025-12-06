import React, { useState, useEffect } from 'react';
import { Skill, SkillQuestion } from '../types';
import { SKILL_BANK, SKILL_QUESTIONS } from '../mockData';
import { generateRemediationFeedback } from '../services/geminiService';

interface RemediationViewProps {
  missedSkillIds: string[];
  onComplete: () => void;
}

export const RemediationView: React.FC<RemediationViewProps> = ({ missedSkillIds, onComplete }) => {
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
  const [currentSkill, setCurrentSkill] = useState<Skill | null>(null);
  const [question, setQuestion] = useState<SkillQuestion | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [loadingFeedback, setLoadingFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    if (currentSkillIndex < missedSkillIds.length) {
      const skillId = missedSkillIds[currentSkillIndex];
      const skill = SKILL_BANK.find(s => s.skill_id === skillId) || null;
      const q = SKILL_QUESTIONS.find(sq => sq.skill_id === skillId) || null;
      
      setCurrentSkill(skill);
      setQuestion(q);
      setUserAnswer('');
      setFeedback(null);
      setIsCorrect(false);
    } else {
      onComplete();
    }
  }, [currentSkillIndex, missedSkillIds, onComplete]);

  const handleSubmit = async () => {
    if (!question || !currentSkill) return;

    // Simple normalization for check
    const normalizedUser = userAnswer.replace(/\s/g, '').toLowerCase();
    const normalizedCorrect = question.correct_answer.replace(/\s/g, '').toLowerCase();

    if (normalizedUser === normalizedCorrect) {
      setIsCorrect(true);
      setFeedback("Correct! You've mastered this building block.");
    } else {
      setIsCorrect(false);
      setLoadingFeedback(true);
      const aiResponse = await generateRemediationFeedback(currentSkill, question, userAnswer);
      setFeedback(aiResponse);
      setLoadingFeedback(false);
    }
  };

  const handleNext = () => {
    setCurrentSkillIndex(prev => prev + 1);
  };

  if (!currentSkill || !question) {
    return <div className="text-center p-10">Loading remediation...</div>;
  }

  const progress = ((currentSkillIndex) / missedSkillIds.length) * 100;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div className="bg-ib-blue h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
      </div>
      <p className="text-sm text-gray-500 text-right">Skill {currentSkillIndex + 1} of {missedSkillIds.length}</p>

      <div className="bg-white shadow-lg rounded-lg border-t-4 border-yellow-400 overflow-hidden">
        <div className="p-6">
          <div className="flex items-center mb-4">
            <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2.5 py-0.5 rounded uppercase tracking-wide">
              Remediation Mode
            </span>
            <h3 className="ml-3 text-lg font-bold text-gray-800">{currentSkill.skill_name}</h3>
          </div>

          <p className="text-gray-600 mb-6">
            Let's fix this foundation before returning to the main exam question.
          </p>

          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 mb-6 text-center">
            <p className="text-xl font-serif math-font text-gray-900">{question.question_text}</p>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Enter your answer..."
              disabled={isCorrect}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-yellow-500 focus:border-yellow-500"
            />
            
            <button
              onClick={handleSubmit}
              disabled={loadingFeedback || isCorrect || !userAnswer}
              className={`w-full py-3 px-4 rounded-md font-medium text-white transition-colors ${
                isCorrect ? 'bg-green-500' : 'bg-ib-blue hover:bg-ib-dark'
              }`}
            >
              {loadingFeedback ? "Analyzing with Gemini..." : isCorrect ? "Correct!" : "Check Answer"}
            </button>
          </div>
        </div>

        {/* Feedback Section */}
        {feedback && (
          <div className={`p-6 border-t ${isCorrect ? 'bg-green-50 border-green-100' : 'bg-blue-50 border-blue-100'}`}>
            <h4 className={`font-bold mb-2 ${isCorrect ? 'text-green-800' : 'text-blue-800'}`}>
              {isCorrect ? "Great Job!" : "AI Tutor Feedback"}
            </h4>
            <div className="prose prose-sm text-gray-700">
               {feedback}
            </div>
            
            {(isCorrect || feedback) && (
              <div className="mt-4 flex justify-end">
                <button
                  onClick={handleNext}
                  className="flex items-center text-gray-900 bg-white border border-gray-300 focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 font-medium rounded-lg text-sm px-5 py-2.5"
                >
                  {currentSkillIndex + 1 === missedSkillIds.length ? "Finish Remediation" : "Next Skill"}
                  <span className="ml-2">&rarr;</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
