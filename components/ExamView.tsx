import React, { useState } from 'react';
import { ExamQuestion } from '../types';
import { generateNextStepHint } from '../services/geminiService';

interface ExamViewProps {
  question: ExamQuestion;
  onComplete: (score: number, missedSkills: string[]) => void;
  onBack: () => void;
}

export const ExamView: React.FC<ExamViewProps> = ({ question, onComplete, onBack }) => {
  const [answer, setAnswer] = useState('');
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);
  const [hints, setHints] = useState<Record<number, string>>({});
  const [loadingHint, setLoadingHint] = useState<number | null>(null);

  const handleFinish = () => {
    // In a real app, we'd have sophisticated parsing. 
    // Here, we ask the user to self-assess or if the answer matches exactly.
    const isExactMatch = answer.replace(/\s/g, '') === question.model_answer_final.replace(/\s/g, '');
    
    if (isExactMatch) {
      onComplete(question.mark_allocation, []);
    } else {
      setShowBreakdown(true);
    }
  };

  const handleSelfAssessmentSubmit = () => {
    // Calculate score based on steps NOT checked (assuming checked = failed)
    const failedSteps = question.skill_breakdown.filter(step => checkedSteps.includes(step.step));
    const failedSkillIds = Array.from(new Set(failedSteps.map(s => s.skill_id)));
    
    const marksLost = failedSteps.reduce((acc, curr) => acc + curr.marks, 0);
    const finalScore = Math.max(0, question.mark_allocation - marksLost);
    
    onComplete(finalScore, failedSkillIds);
  };

  const toggleStep = (stepNum: number) => {
    setCheckedSteps(prev => 
      prev.includes(stepNum) ? prev.filter(s => s !== stepNum) : [...prev, stepNum]
    );
  };

  const requestHint = async (stepNum: number, stepDesc: string) => {
    if (hints[stepNum]) return;
    setLoadingHint(stepNum);
    const hint = await generateNextStepHint(question.question_text, stepDesc);
    setHints(prev => ({ ...prev, [stepNum]: hint }));
    setLoadingHint(null);
  };

  if (showBreakdown) {
    return (
      <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded-lg border border-red-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Self-Diagnosis</h2>
        <p className="mb-4 text-gray-600">
          The exact answer didn't match. Don't worry! Help us identify where you got stuck. 
          <br/><span className="font-semibold text-ib-blue">Select the steps you struggled with:</span>
        </p>

        <div className="space-y-4 mb-6">
          {question.skill_breakdown.map((step) => (
            <div 
              key={step.step} 
              className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                checkedSteps.includes(step.step) 
                  ? 'bg-red-50 border-red-300' 
                  : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
              }`}
              onClick={() => toggleStep(step.step)}
            >
              <div className="flex items-start">
                <input 
                  type="checkbox" 
                  checked={checkedSteps.includes(step.step)}
                  onChange={() => {}} // Handled by div click
                  className="mt-1 h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                />
                <div className="ml-3 w-full">
                  <span className="text-sm font-medium text-gray-900">Step {step.step} ({step.marks} marks)</span>
                  <p className="text-sm text-gray-500">{step.description}</p>
                  
                  {/* Hint System */}
                  <div className="mt-2" onClick={(e) => e.stopPropagation()}>
                    {hints[step.step] ? (
                      <div className="text-xs p-2 bg-yellow-50 text-yellow-800 rounded border border-yellow-200 flex items-start">
                         <span className="mr-1">💡</span> {hints[step.step]}
                      </div>
                    ) : (
                      <button 
                        onClick={() => requestHint(step.step, step.description)}
                        disabled={loadingHint === step.step}
                        className="text-xs text-ib-blue underline hover:text-blue-800"
                      >
                        {loadingHint === step.step ? "Asking AI..." : "Get a hint for this step"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleSelfAssessmentSubmit}
          className="w-full bg-ib-blue text-white py-2 px-4 rounded-md hover:bg-ib-dark transition-colors"
        >
          Submit Diagnosis & Start Remediation
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <button onClick={onBack} className="text-sm text-gray-500 hover:text-gray-800 mb-2">
        &larr; Back to Dashboard
      </button>

      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">{question.title}</h2>
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
            {question.mark_allocation} Marks
          </span>
        </div>
        
        <div className="bg-gray-50 p-6 rounded border border-gray-200 mb-6 min-h-[150px] flex items-center justify-center">
          <p className="text-lg font-serif math-font text-center text-gray-900">
            {question.question_text}
          </p>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-700">
            Your Final Answer
          </label>
          <input
            type="text"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-ib-blue focus:border-ib-blue font-serif"
            placeholder="e.g. 2x + 5"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <p className="text-xs text-gray-500">
            Tip: For this prototype, try entering the exact model answer to pass, or something else to trigger remediation. 
            <br/>Model Answer: <span className="font-mono">{question.model_answer_final}</span>
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={handleFinish}
            disabled={!answer}
            className="bg-green-600 text-white py-2 px-6 rounded-md hover:bg-green-700 disabled:opacity-50 transition-colors"
          >
            Submit Answer
          </button>
        </div>
      </div>
    </div>
  );
};
