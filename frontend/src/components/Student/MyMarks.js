import React, { useState } from 'react';
import { FaChartLine } from 'react-icons/fa';

const MyMarks = () => {
  const [marks] = useState([
    { subject: 'Data Structures', exam: 'Midterm', score: 78, maxScore: 100 },
    { subject: 'Algorithms', exam: 'Quiz 1', score: 85, maxScore: 100 },
    { subject: 'Databases', exam: 'Final', score: 92, maxScore: 100 },
    { subject: 'Operating Systems', exam: 'Midterm', score: 70, maxScore: 100 },
  ]);

  const totalMarks = marks.reduce((sum, m) => sum + m.score, 0);
  const average = Math.round(totalMarks / marks.length);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Marks</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card text-center">
          <div className="text-3xl font-bold text-primary-600">{average}%</div>
          <p className="text-sm text-gray-500">Average Marks</p>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-green-600">{marks.length}</div>
          <p className="text-sm text-gray-500">Total Exams</p>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-blue-600">{Math.max(...marks.map(m => m.score))}%</div>
          <p className="text-sm text-gray-500">Highest Score</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Exam Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Score</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Percentage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {marks.map((mark, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{mark.subject}</td>
                <td className="px-6 py-4 text-gray-600">{mark.exam}</td>
                <td className="px-6 py-4 text-gray-600">{mark.score}/{mark.maxScore}</td>
                <td className="px-6 py-4">
                  <span className={`font-bold ${mark.score >= 80 ? 'text-green-600' : mark.score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                    {Math.round((mark.score / mark.maxScore) * 100)}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyMarks;