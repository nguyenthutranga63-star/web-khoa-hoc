
import React, { useState, useRef, useEffect } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { Search, Bell, User as UserIcon, Menu, X, LogOut, LayoutDashboard, UserCircle } from 'lucide-react';

const StudentLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  // Đóng menu khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navbar */}
      <header className="sticky top-0 z-[100] bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold text-blue-600">EduPro</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/courses" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Khóa học</Link>
              <Link to="/mentors" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Giảng viên</Link>
              {user?.role === UserRole.STUDENT && (
                <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Học tập</Link>
              )}
            </nav>

            {/* Right side */}
            <div className="flex items-center space-x-2 md:space-x-4">
              <button className="p-2 text-gray-500 hover:text-blue-600 hidden sm:block">
                <Search size={20} />
              </button>
              
              {user ? (
                <div className="flex items-center space-x-1 md:space-x-4">
                  <button className="p-2 text-gray-500 hover:text-blue-600 relative">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                  </button>
                  
                  {/* Profile Dropdown */}
                  <div className="relative" ref={profileRef}>
                    <button 
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-blue-600 font-bold border-2 transition-all ${isProfileOpen ? 'border-blue-600 bg-blue-50' : 'border-transparent bg-blue-100 hover:border-blue-300'}`}
                    >
                      {user.name.charAt(0).toUpperCase()}
                    </button>

                    {isProfileOpen && (
                      <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-xl py-2 z-[110] animate-in fade-in zoom-in duration-200">
                        <div className="px-4 py-3 border-b border-gray-50 mb-1">
                          <p className="text-sm font-bold text-gray-900 truncate">{user.name}</p>
                          <p className="text-xs text-gray-500 truncate">{user.email}</p>
                        </div>
                        
                        {user.role === UserRole.STUDENT ? (
                          <Link 
                            to="/dashboard" 
                            onClick={() => setIsProfileOpen(false)}
                            className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                          >
                            <LayoutDashboard size={16} />
                            Hồ sơ của tôi
                          </Link>
                        ) : (
                          <Link 
                            to="/admin" 
                            onClick={() => setIsProfileOpen(false)}
                            className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                          >
                            <UserCircle size={16} />
                            Trang Quản trị
                          </Link>
                        )}
                        
                        <button 
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors mt-1 border-t border-gray-50"
                        >
                          <LogOut size={16} />
                          Đăng xuất
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium hidden sm:block">Đăng nhập</Link>
                  <Link to="/register" className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 font-medium transition-colors shadow-md shadow-blue-200">
                    Đăng ký
                  </Link>
                </div>
              )}

              {/* Mobile menu button */}
              <button className="md:hidden p-2 text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-6 space-y-4 shadow-xl animate-in slide-in-from-top duration-300">
            <Link to="/courses" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 hover:text-blue-600 font-semibold py-2">Khóa học</Link>
            <Link to="/mentors" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 hover:text-blue-600 font-semibold py-2">Giảng viên</Link>
            {user?.role === UserRole.STUDENT && (
              <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 hover:text-blue-600 font-semibold py-2 border-b border-gray-50 pb-4">Học tập của tôi</Link>
            )}
            {!user && (
              <div className="pt-2 flex flex-col gap-3">
                <Link to="/login" onClick={() => setIsMenuOpen(false)} className="text-center text-gray-700 font-bold py-3 border rounded-xl">Đăng nhập</Link>
                <Link to="/register" onClick={() => setIsMenuOpen(false)} className="bg-blue-600 text-white text-center py-3 rounded-xl font-bold shadow-lg shadow-blue-100">Đăng ký tài khoản</Link>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-bold text-blue-500 mb-6">EduPro</h2>
            <p className="text-gray-400 leading-relaxed">Nền tảng học tập trực tuyến hàng đầu dành cho cộng đồng công nghệ Việt, giúp bạn nâng tầm sự nghiệp.</p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-6 text-gray-200">Liên kết</h3>
            <ul className="space-y-3 text-gray-400">
              <li><Link to="/courses" className="hover:text-blue-400 transition-colors">Tất cả khóa học</Link></li>
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Về chúng tôi</Link></li>
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Điều khoản & Bảo mật</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-6 text-gray-200">Chủ đề phổ biến</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-blue-400 cursor-pointer transition-colors">Lập trình Web Frontend</li>
              <li className="hover:text-blue-400 cursor-pointer transition-colors">Trí tuệ nhân tạo & Data</li>
              <li className="hover:text-blue-400 cursor-pointer transition-colors">Thiết kế UI/UX Mobile</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-6 text-gray-200">Kết nối với chúng tôi</h3>
            <p className="text-gray-400 mb-2">Email: support@edupro.com</p>
            <p className="text-gray-400 mb-4">Hotline: 1900 1234 (8:00 - 21:00)</p>
            <div className="flex gap-4">
               <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 cursor-pointer transition-colors">F</div>
               <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-400 cursor-pointer transition-colors">T</div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© 2024 EduPro Management System. All rights reserved. Designed with passion for education.</p>
        </div>
      </footer>
    </div>
  );
};

export default StudentLayout;
