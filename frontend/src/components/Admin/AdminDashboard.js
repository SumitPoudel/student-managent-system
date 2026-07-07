// src/components/Admin/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../utils/api';
import LoadingSpinner from '../Common/LoadingSpinner';
import ErrorMessage from '../Common/ErrorMessage';
import { FaUsers, FaBook, FaGraduationCap, FaBell } from 'react-icons/fa';

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalCourses: 0,
    totalNotices: 0,
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getDashboard();
      setStats(response.data.data || stats);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: FaUsers,
      color: 'bg-blue-500',
    },
    {
      title: 'Total Teachers',
      value: stats.totalTeachers,
      icon: FaGraduationCap,
      color: 'bg-green-500',
    },
    {
      title: 'Total Courses',
      value: stats.totalCourses,
      icon: FaBook,
      color: 'bg-purple-500',
    },
    {
      title: 'Active Notices',
      value: stats.totalNotices,
      icon: FaBell,
      color: 'bg-orange-500',
    },
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>
      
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
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">New student registered</span>
              <span className="text-sm text-gray-400">2 hours ago</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Course added: Computer Science</span>
              <span className="text-sm text-gray-400">5 hours ago</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-gray-600">Notice published: Exam Schedule</span>
              <span className="text-sm text-gray-400">1 day ago</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full btn-primary text-left flex items-center justify-center">
              Add New Student
            </button>
            <button className="w-full btn-secondary text-left flex items-center justify-center">
              Create Course
            </button>
            <button className="w-full btn-secondary text-left flex items-center justify-center">
              Publish Notice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;