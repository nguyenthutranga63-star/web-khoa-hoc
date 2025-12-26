
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { mockUsers } from '../mockData';

interface AuthContextType {
  user: User | null;
  login: (email: string, selectedRole: UserRole) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, selectedRole: UserRole) => {
    // Giả lập gọi API: Tìm user khớp email
    const foundUser = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!foundUser) {
      throw new Error('Email không tồn tại trong hệ thống');
    }

    // Kiểm tra tính hợp lệ của vai trò
    // Nếu chọn "Quản trị viên" (ADMIN) trên UI, cho phép cả role ADMIN và MANAGER trong data
    const isAdminLogin = selectedRole === UserRole.ADMIN && (foundUser.role === UserRole.ADMIN || foundUser.role === UserRole.MANAGER);
    const isStudentLogin = selectedRole === UserRole.STUDENT && foundUser.role === UserRole.STUDENT;

    if (isAdminLogin || isStudentLogin) {
      setUser(foundUser);
      localStorage.setItem('user', JSON.stringify(foundUser));
    } else {
      throw new Error('Vai trò không khớp với tài khoản này');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
