
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { UserRole } from './types';

// Layouts
import AdminLayout from './components/Layout/AdminLayout';
import StudentLayout from './components/Layout/StudentLayout';

// Admin Pages
import AdminDashboard from './pages/Admin/Dashboard';
import CourseManagement from './pages/Admin/CourseManagement';
import CategoryManagement from './pages/Admin/CategoryManagement';
import ClassManagement from './pages/Admin/ClassManagement';
import StudentAdminManagement from './pages/Admin/StudentManagement';
import OrderManagement from './pages/Admin/OrderManagement';

// Student Pages
import Home from './pages/Student/Home';
import CourseCatalog from './pages/Student/CourseCatalog';
import CourseDetail from './pages/Student/CourseDetail';
import StudentDashboard from './pages/Student/Dashboard';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Student Routes */}
          <Route path="/" element={<StudentLayout />}>
            <Route index element={<Home />} />
            <Route path="courses" element={<CourseCatalog />} />
            <Route path="courses/:id" element={<CourseDetail />} />
            <Route 
              path="dashboard" 
              element={
                <ProtectedRoute allowedRoles={[UserRole.STUDENT]}>
                  <StudentDashboard />
                </ProtectedRoute>
              } 
            />
          </Route>

          {/* Admin Routes */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.MANAGER]}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="courses" element={<CourseManagement />} />
            <Route path="categories" element={<CategoryManagement />} />
            <Route path="classes" element={<ClassManagement />} />
            <Route path="students" element={<StudentAdminManagement />} />
            <Route path="orders" element={<OrderManagement />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
