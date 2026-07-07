import React, { useState } from 'react';
import { FaDownload, FaUpload } from 'react-icons/fa';

const MyAssignments = () => {
  const [assignments] = useState([
    { id: 1, title: 'Data Structures Assignment', subject: 'Data Structures', dueDate: '2024-12-20', status: 'Pending', marks: null },
    { id: 2, title: 'Algorithm Quiz', subject: 'Algorithms', dueDate: '2024-12-22', status: 'Submitted', marks: null },
    { id: 3, title: 'Database Project', subject: 'Databases', dueDate: '2024-12-15', status: 'Graded', marks: 85 },
  ]);

  const getStatusBadge = (status) => {
    const colors = {
      Pending: 'bg-yellow-100 text-yellow-800',
      Submitted: 'bg-blue-100 text-blue-800',
      Graded: 'bg-green-100 text-green-800',
    };
    return `badge ${colors[status] || 'bg-gray-100 text-gray-800'}`;
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Assignments</h1>

      <div className="grid gap-4">
        {assignments.map((assignment) => (
          <div key={assignment.id} className="card flex flex-col md:flex-row md:items-center justify-between">
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{assignment.title}</h3>
              <p className="text-sm text-gray-500">{assignment.subject}</p>
              <p className="text-sm text-gray-400">Due: {assignment.dueDate}</p>
            </div>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span className={getStatusBadge(assignment.status)}>{assignment.status}</span>
              {assignment.marks !== null && (
                <span className="font-bold text-primary-600">{assignment.marks}%</span>
              )}
              <button className="btn-secondary flex items-center space-x-1 text-sm">
                <FaDownload /> <span>Download</span>
              </button>
              {assignment.status === 'Pending' && (
                <button className="btn-primary flex items-center space-x-1 text-sm">
                  <FaUpload /> <span>Submit</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyAssignments;