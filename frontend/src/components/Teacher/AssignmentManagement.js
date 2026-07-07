import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { teacherAPI } from '../../utils/api';
import LoadingSpinner from '../Common/LoadingSpinner';
import ErrorMessage from '../Common/ErrorMessage';

const AssignmentManagement = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', subject: '', dueDate: '', maxMarks: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      setLoading(true);
      const response = await teacherAPI.getAssignments();
      setAssignments(response.data.data?.assignments || []);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load assignments');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      setError(null);
      await teacherAPI.createAssignment(formData);
      setShowModal(false);
      setFormData({ title: '', description: '', subject: '', dueDate: '', maxMarks: '' });
      await fetchAssignments();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create assignment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this assignment?')) return;
    try {
      await teacherAPI.deleteAssignment(id);
      await fetchAssignments();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete assignment');
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Assignment Management</h1>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center space-x-2">
          <FaPlus /> <span>Create Assignment</span>
        </button>
      </div>

      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {assignments.map((assignment) => (
              <tr key={assignment._id || assignment.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{assignment.title}</td>
                <td className="px-6 py-4 text-gray-600">{assignment.subject?.name || assignment.subject}</td>
                <td className="px-6 py-4 text-gray-600">{assignment.dueDate ? new Date(assignment.dueDate).toLocaleDateString() : '-'}</td>
                <td className="px-6 py-4">
                  <span className="badge bg-green-100 text-green-800">{assignment.status || 'Open'}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-red-600 hover:text-red-700" onClick={() => handleDelete(assignment._id)}>
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {assignments.length === 0 && !loading && (
              <tr><td colSpan="5" className="text-center py-8 text-gray-500">No assignments found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create Assignment</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input name="title" value={formData.title} onChange={handleInputChange} className="input-field mt-1" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea name="description" value={formData.description} onChange={handleInputChange} className="input-field mt-1" rows="3" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Subject</label>
                <input name="subject" value={formData.subject} onChange={handleInputChange} className="input-field mt-1" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Due Date</label>
                <input name="dueDate" type="date" value={formData.dueDate} onChange={handleInputChange} className="input-field mt-1" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Max Marks</label>
                <input name="maxMarks" type="number" value={formData.maxMarks} onChange={handleInputChange} className="input-field mt-1" />
              </div>
              <div className="flex space-x-3 pt-4">
                <button type="submit" disabled={submitting} className="btn-primary flex-1">{submitting ? 'Creating...' : 'Create'}</button>
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignmentManagement;