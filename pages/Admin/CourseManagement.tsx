
import React, { useState } from 'react';
import { mockCourses, mockCategories } from '../../mockData';
import { Course, CourseStatus, CourseLevel } from '../../types';
import { Plus, Edit2, Trash2, Eye, EyeOff, Search, Filter } from 'lucide-react';

const CourseManagement: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleStatus = (id: string) => {
    setCourses(prev => prev.map(c => 
      c.id === id ? { ...c, status: c.status === CourseStatus.OPEN ? CourseStatus.LOCKED : CourseStatus.OPEN } : c
    ));
  };

  const deleteCourse = (id: string) => {
    if(confirm('Bạn chắc chắn muốn xóa khóa học này?')) {
      setCourses(prev => prev.filter(c => c.id !== id));
    }
  };

  const filteredCourses = courses.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Quản lý Khóa học</h1>
          <p className="text-gray-500">Tạo mới và quản lý nội dung các khóa học của bạn</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
          <Plus size={20} />
          Thêm khóa học
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-xl border border-gray-100">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Tìm theo tên hoặc mã khóa học..." 
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <select className="px-4 py-2 border rounded-lg bg-white">
            <option value="">Tất cả danh mục</option>
            {mockCategories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
          <button className="p-2 border rounded-lg hover:bg-gray-50"><Filter size={20} /></button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Hình ảnh</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Mã & Tên</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Danh mục</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Giá bán</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Trạng thái</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredCourses.map((course) => (
                <tr key={course.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <img src={course.image} alt={course.name} className="w-16 h-10 object-cover rounded shadow-sm" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{course.name}</div>
                    <div className="text-xs text-gray-500">{course.code} • {course.level}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {mockCategories.find(c => c.id === course.categoryId)?.name}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-blue-600">
                    {course.price.toLocaleString()}đ
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      course.status === CourseStatus.OPEN 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {course.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded" title="Sửa">
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => toggleStatus(course.id)}
                        className={`p-1.5 rounded ${course.status === CourseStatus.OPEN ? 'text-gray-600 hover:bg-gray-100' : 'text-green-600 hover:bg-green-50'}`} 
                        title={course.status === CourseStatus.OPEN ? "Ẩn" : "Hiện"}
                      >
                        {course.status === CourseStatus.OPEN ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                      <button 
                        onClick={() => deleteCourse(course.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded" 
                        title="Xóa"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CourseManagement;
