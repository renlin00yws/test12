import React, { useState } from 'react';
import { UserRole, ViewState, ExamQuestion } from './types';
import { EXAM_QUESTIONS } from './mockData';
import { ExamView } from './components/ExamView';
import { RemediationView } from './components/RemediationView';
import { TeacherDashboard } from './components/TeacherDashboard';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(null);
  const [viewState, setViewState] = useState<ViewState>(ViewState.DASHBOARD);
  
  // Student State
  const [activeQuestion, setActiveQuestion] = useState<ExamQuestion | null>(null);
  const [missedSkills, setMissedSkills] = useState<string[]>([]);

  // Navigation Handlers
  const handleStartExam = (q: ExamQuestion) => {
    setActiveQuestion(q);
    setViewState(ViewState.EXAM_ATTEMPT);
  };

  const handleExamComplete = (score: number, skills: string[]) => {
    if (skills.length > 0) {
      setMissedSkills(skills);
      setViewState(ViewState.REMEDIATION);
    } else {
      // Perfect score or no marked skills
      alert(`Great job! You scored ${score}/${activeQuestion?.mark_allocation}. returning to dashboard.`);
      setViewState(ViewState.DASHBOARD);
      setActiveQuestion(null);
    }
  };

  const handleRemediationComplete = () => {
    alert("Remediation Complete! Now try the exam question again.");
    setViewState(ViewState.EXAM_ATTEMPT); // Loop back to the exam question
    setMissedSkills([]);
  };

  const renderContent = () => {
    if (!role) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-ib-blue mb-2">IBDP Math AA HL</h1>
            <p className="text-xl text-gray-600">Adaptive Review System</p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <button 
              onClick={() => setRole('student')}
              className="p-8 bg-white border-2 border-ib-blue rounded-xl shadow-lg hover:shadow-xl hover:bg-blue-50 transition-all text-center"
            >
              <span className="text-4xl block mb-4">🎓</span>
              <span className="text-xl font-bold text-ib-blue">Student Access</span>
            </button>
            <button 
              onClick={() => setRole('teacher')}
              className="p-8 bg-white border-2 border-gray-600 rounded-xl shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all text-center"
            >
              <span className="text-4xl block mb-4">📊</span>
              <span className="text-xl font-bold text-gray-700">Teacher Analytics</span>
            </button>
          </div>
        </div>
      );
    }

    if (role === 'teacher') {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
           <div className="flex justify-between items-center mb-8">
             <h2 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h2>
             <button onClick={() => setRole(null)} className="text-sm text-gray-500 hover:text-gray-900">Log Out</button>
           </div>
           <TeacherDashboard />
        </div>
      );
    }

    // STUDENT VIEW
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-ib-blue">My Review</h2>
            <p className="text-sm text-gray-500">Welcome back, Student Smith</p>
          </div>
          <button onClick={() => { setRole(null); setViewState(ViewState.DASHBOARD); }} className="text-sm text-gray-500">Log Out</button>
        </header>

        {viewState === ViewState.DASHBOARD && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXAM_QUESTIONS.map((q) => (
              <div key={q.exam_q_id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6 border border-gray-200">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-gray-800">{q.title}</h3>
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">Past Paper</span>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{q.question_text}</p>
                <button 
                  onClick={() => handleStartExam(q)}
                  className="w-full py-2 bg-ib-blue text-white rounded hover:bg-ib-dark transition-colors"
                >
                  Attempt Question
                </button>
              </div>
            ))}
          </div>
        )}

        {viewState === ViewState.EXAM_ATTEMPT && activeQuestion && (
          <ExamView 
            question={activeQuestion} 
            onComplete={handleExamComplete}
            onBack={() => setViewState(ViewState.DASHBOARD)}
          />
        )}

        {viewState === ViewState.REMEDIATION && (
          <RemediationView 
            missedSkillIds={missedSkills}
            onComplete={handleRemediationComplete}
          />
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-ib-dark shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-white font-bold text-xl tracking-tight">IBDP Math AA HL</span>
              <span className="ml-2 text-blue-200 text-sm">Targeted Review</span>
            </div>
          </div>
        </div>
      </nav>
      {renderContent()}
    </div>
  );
};

export default App;
