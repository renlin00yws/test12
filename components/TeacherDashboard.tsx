import React from 'react';
import { STUDENT_PERFORMANCE_DATA, SKILL_BANK } from '../mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export const TeacherDashboard: React.FC = () => {
  // Aggregate data for the chart
  const skillFailCount: Record<string, number> = {};
  
  STUDENT_PERFORMANCE_DATA.forEach(record => {
    record.skills_missed.forEach(skillId => {
      skillFailCount[skillId] = (skillFailCount[skillId] || 0) + 1;
    });
  });

  const chartData = Object.keys(skillFailCount).map(skillId => {
    const skillName = SKILL_BANK.find(s => s.skill_id === skillId)?.skill_name || skillId;
    return {
      name: skillName,
      id: skillId,
      failures: skillFailCount[skillId]
    };
  }).sort((a, b) => b.failures - a.failures);

  // Identify worst question
  const questionScores: Record<string, {total: number, count: number}> = {};
  STUDENT_PERFORMANCE_DATA.forEach(record => {
    if (!questionScores[record.exam_q_id]) questionScores[record.exam_q_id] = {total: 0, count: 0};
    questionScores[record.exam_q_id].total += record.overall_score;
    questionScores[record.exam_q_id].count += 1;
  });

  const questionAverages = Object.entries(questionScores).map(([qid, data]) => ({
    qid,
    avg: data.total / data.count
  })).sort((a, b) => a.avg - b.avg);

  const worstQuestion = questionAverages[0];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-red-500">
          <h3 className="text-gray-500 text-sm font-medium uppercase">Critical Skill Gap</h3>
          <p className="text-2xl font-bold text-gray-900 mt-2">{chartData[0]?.name || "N/A"}</p>
          <p className="text-sm text-gray-600 mt-1">{chartData[0]?.failures} students failed this skill</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-yellow-500">
          <h3 className="text-gray-500 text-sm font-medium uppercase">Hardest Question</h3>
          <p className="text-xl font-bold text-gray-900 mt-2 truncate">{worstQuestion?.qid || "N/A"}</p>
          <p className="text-sm text-gray-600 mt-1">Avg Score: {worstQuestion?.avg.toFixed(1)}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
          <h3 className="text-gray-500 text-sm font-medium uppercase">Remediation Status</h3>
          <p className="text-2xl font-bold text-gray-900 mt-2">Active</p>
          <p className="text-sm text-gray-600 mt-1">System is auto-assigning tasks</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Class Skill Gaps (Frequency)</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" allowDecimals={false} />
              <YAxis dataKey="name" type="category" width={150} style={{ fontSize: '12px' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="failures" fill="#004C97" name="Student Failures" barSize={30} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
         <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-800">Recent Student Activity</h3>
         </div>
         <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Question</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Missed Skills</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {STUDENT_PERFORMANCE_DATA.slice(0, 5).map((record, idx) => (
                <tr key={idx}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{record.user_id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.exam_q_id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.overall_score}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-red-500">
                    {record.skills_missed.join(", ") || "None"}
                  </td>
                </tr>
              ))}
            </tbody>
         </table>
      </div>
    </div>
  );
};
