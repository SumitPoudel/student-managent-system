import React, { useState, useEffect } from 'react';
import { teacherAPI } from '../../utils/api';
import LoadingSpinner from '../Common/LoadingSpinner';
import ErrorMessage from '../Common/ErrorMessage';
import { FaClipboardList, FaCalendarCheck, FaChartLine, FaBook } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const TeacherDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    totalAssignments: 0,
    totalStudents: 0,
    pendingGrading: 0,
    todayClasses: 0,
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const response = await teacherAPI.getDashboard();
      setStats(response.data.data || stats);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { title: 'Assignments', value: stats.totalAssignments, icon: FaClipboardList, color: 'bg-blue-500' },
    { title: 'Students', value: stats.totalStudents, icon: FaBook, color: 'bg-green-500' },
    { title: 'Pending Grading', value: stats.pendingGrading, icon: FaChartLine, color: 'bg-orange-500' },
    { title: 'Today\'s Classes', value: stats.todayClasses, icon: FaCalendarCheck, color: 'bg-purple-500' },
  ];

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Teacher Dashboard</h1>
      {error && <ErrorMessage message={error} />}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div key={index} className="card flex items-center">
            <div className={`${stat.color} text-white p-4 rounded-lg mr-4`}>
              <stat.icon className="text-2xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Assignments</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Data Structures Assignment</span>
              <span className="text-sm text-gray-400">Due: Tomorrow</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Algorithm Quiz</span>
              <span className="text-sm text-gray-400">Due: 2 days</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link to="/teacher/assignments/new" className="w-full btn-primary flex items-center justify-center">
              Create Assignment
            </Link>
            <Link to="/teacher/attendance" className="w-full btn-secondary flex items-center justify-center">
              Take Attendance
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;