
export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  STUDENT = 'STUDENT'
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface Category {
  id: string;
  name: string;
  order: number;
  isHidden: boolean;
}

export enum CourseLevel {
  BASIC = 'Cơ bản',
  ADVANCED = 'Nâng cao'
}

export enum CourseStatus {
  OPEN = 'Đang mở',
  LOCKED = 'Tạm khóa'
}

export interface Course {
  id: string;
  code: string;
  name: string;
  categoryId: string;
  shortDesc: string;
  longDesc: string;
  price: number;
  image: string;
  duration: string;
  level: CourseLevel;
  status: CourseStatus;
  instructorId: string;
}

export interface Class {
  id: string;
  courseId: string;
  name: string;
  instructorId: string;
  maxStudents: number;
  currentStudents: number;
  startDate: string;
  endDate: string;
  status: 'OPEN' | 'CLOSED';
}

export interface Schedule {
  id: string;
  classId: string;
  date: string;
  time: string;
  location: string;
  content: string;
}

export interface Order {
  id: string;
  studentId: string;
  courseId: string;
  classId: string;
  amount: number;
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED';
  createdAt: string;
}

export interface Review {
  id: string;
  courseId: string;
  studentId: string;
  rating: number;
  comment: string;
  createdAt: string;
}
