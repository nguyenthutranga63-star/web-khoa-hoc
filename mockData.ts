
import { User, UserRole, Category, Course, CourseLevel, CourseStatus, Class, Order } from './types';

export const mockUsers: User[] = [
  { id: '1', email: 'admin@edupro.com', name: 'Super Admin', role: UserRole.ADMIN },
  { id: '2', email: 'manager@edupro.com', name: 'Hoàng Quản Lý', role: UserRole.MANAGER },
  { id: '3', email: 'student@example.com', name: 'Nguyễn Văn A', role: UserRole.STUDENT },
  { id: 'inst1', email: 'teacher1@edupro.com', name: 'Giảng viên Minh', role: UserRole.MANAGER },
];

export const mockCategories: Category[] = [
  { id: 'cat1', name: 'Lập trình Web', order: 1, isHidden: false },
  { id: 'cat2', name: 'Data Science', order: 2, isHidden: false },
  { id: 'cat3', name: 'UI/UX Design', order: 3, isHidden: false },
];

export const mockCourses: Course[] = [
  {
    id: 'c1',
    code: 'WEB101',
    name: 'React Mastery 2024',
    categoryId: 'cat1',
    shortDesc: 'Học React từ cơ bản đến nâng cao.',
    longDesc: 'Khóa học bao gồm React Hooks, Context API, Redux Toolkit và các dự án thực tế.',
    price: 2500000,
    image: 'https://picsum.photos/400/250?random=1',
    duration: '12 tuần',
    level: CourseLevel.BASIC,
    status: CourseStatus.OPEN,
    instructorId: 'inst1'
  },
  {
    id: 'c2',
    code: 'DS201',
    name: 'Python for Data Science',
    categoryId: 'cat2',
    shortDesc: 'Phân tích dữ liệu với Python.',
    longDesc: 'Sử dụng Pandas, Numpy và Matplotlib để trực quan hóa dữ liệu.',
    price: 3200000,
    image: 'https://picsum.photos/400/250?random=2',
    duration: '10 tuần',
    level: CourseLevel.ADVANCED,
    status: CourseStatus.OPEN,
    instructorId: 'inst1'
  }
];

export const mockClasses: Class[] = [
  {
    id: 'cl1',
    courseId: 'c1',
    name: 'Lớp React - K1',
    instructorId: 'inst1',
    maxStudents: 30,
    currentStudents: 12,
    startDate: '2024-06-01',
    endDate: '2024-09-01',
    status: 'OPEN'
  }
];

export const mockOrders: Order[] = [
  {
    id: 'ord1',
    studentId: '3',
    courseId: 'c1',
    classId: 'cl1',
    amount: 2500000,
    status: 'COMPLETED',
    createdAt: '2024-05-15T10:00:00Z'
  }
];
