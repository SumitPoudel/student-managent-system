import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout/Layout';
import PrivateRoute from './components/Common/PrivateRoute';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import AdminDashboard from './components/Admin/AdminDashboard';
import UserManagement from './components/Admin/UserManagement';
import CourseManagement from './components/Admin/CourseManagement';
import SubjectManagement from './components/Admin/SubjectManagement';
import TeacherDashboard from './components/Teacher/TeacherDashboard';
import AssignmentManagement from './components/Teacher/AssignmentManagement';
import StudentDashboard from './components/Student/StudentDashboard';
import MyAssignments from './components/Student/MyAssignments';
import MyMarks from './components/Student/MyMarks';

const DashboardRouter = () => {
  const { user } = useAuth();
  const role = user?.role;
  if (role === 'admin') return <AdminDashboard />;
  if (role === 'teacher') return <TeacherDashboard />;
  if (role === 'student') return <StudentDashboard />;
  return <StudentDashboard />;
};

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route
          path="dashboard"
          element={
            <PrivateRoute>
              <DashboardRouter />
            </PrivateRoute>
          }
        />
        <Route
          path="admin"
          element={<PrivateRoute roles={['admin']} />}
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="courses" element={<CourseManagement />} />
          <Route path="subjects" element={<SubjectManagement />} />
        </Route>
        <Route
          path="teacher"
          element={<PrivateRoute roles={['teacher']} />}
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<TeacherDashboard />} />
          <Route path="assignments" element={<AssignmentManagement />} />
        </Route>
        <Route
          path="student"
          element={<PrivateRoute roles={['student']} />}
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="assignments" element={<MyAssignments />} />
          <Route path="marks" element={<MyMarks />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
