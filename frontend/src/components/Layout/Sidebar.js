import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  FaHome,
  FaUsers,
  FaBook,
  FaGraduationCap,
  FaClipboardList,
  FaCalendarCheck,
  FaBell,
  FaChartLine,
} from 'react-icons/fa';

const Sidebar = () => {
  const { user, isAdmin, isTeacher, isStudent } = useAuth();

  const getMenuItems = () => {
    const items = [];

    // Common items for all
    items.push({ 
      to: '/dashboard', 
      icon: FaHome, 
      label: 'Dashboard' 
    });

    if (isAdmin) {
      items.push(
        { to: '/admin/users', icon: FaUsers, label: 'Users' },
        { to: '/admin/courses', icon: FaGraduationCap, label: 'Courses' },
        { to: '/admin/subjects', icon: FaBook, label: 'Subjects' },
        { to: '/admin/reports', icon: FaChartLine, label: 'Reports' }
      );
    }

    if (isTeacher) {
      items.push(
        { to: '/teacher/assignments', icon: FaClipboardList, label: 'Assignments' },
        { to: '/teacher/attendance', icon: FaCalendarCheck, label: 'Attendance' },
        { to: '/teacher/marks', icon: FaChartLine, label: 'Marks' }
      );
    }

    if (isStudent) {
      items.push(
        { to: '/student/assignments', icon: FaClipboardList, label: 'My Assignments' },
        { to: '/student/marks', icon: FaChartLine, label: 'My Marks' },
        { to: '/student/attendance', icon: FaCalendarCheck, label: 'Attendance' }
      );
    }

    // Common items
    items.push({ to: '/notices', icon: FaBell, label: 'Notices' });

    return items;
  };

  const menuItems = getMenuItems();

  return (
    <aside className="w-64 bg-white shadow-md min-h-screen p-4 sticky top-16">
      <nav className="space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-primary-600'
              }`
            }
          >
            <item.icon className="text-lg" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="px-4">
          <p className="text-xs text-gray-500">Logged in as</p>
          <p className="text-sm font-medium text-gray-900">{user?.name}</p>
          <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;