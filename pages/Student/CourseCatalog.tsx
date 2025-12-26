
import React, { useState } from 'react';
import { mockCourses, mockCategories } from '../../mockData';
import { Search, Filter, SlidersHorizontal, BookOpen, Clock, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const CourseCatalog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredCourses = mockCourses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Thư viện khóa học</h1>
          <p className="text-gray-600">Tìm kiếm kiến thức mới từ kho tàng học liệu phong phú</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 space-y-8">
             <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Tìm kiếm</h3>
                <div className="relative">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                   <input 
                      type="text" 
                      placeholder="Tìm khóa học..."
                      className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                   />
                </div>
             </div>

             <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Danh mục</h3>
                <div className="space-y-2">
                   <button 
                      onClick={() => setSelectedCategory('all')}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedCategory === 'all' ? 'bg-blue-600 text-white' : 'hover:bg-gray-200 text-gray-700'}`}
                   >
                      Tất cả
                   </button>
                   {mockCategories.map(cat => (
                      <button 
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedCategory === cat.id ? 'bg-blue-600 text-white' : 'hover:bg-gray-200 text-gray-700'}`}
                      >
                         {cat.name}
                      </button>
                   ))}
                </div>
             </div>

             <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Trình độ</h3>
                <div className="space-y-2">
                   {['Cơ bản', 'Nâng cao'].map(lvl => (
                      <label key={lvl} className="flex items-center gap-2 cursor-pointer group">
                         <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                         <span className="text-gray-700 group-hover:text-blue-600 transition-colors">{lvl}</span>
                      </label>
                   ))}
                </div>
             </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 space-y-8">
             <div className="flex justify-between items-center">
                <span className="text-gray-600 font-medium">{filteredCourses.length} khóa học được tìm thấy</span>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                   <SlidersHorizontal size={18} />
                   <span>Sắp xếp: Mới nhất</span>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                  <Link 
                    to={`/courses/${course.id}`} 
                    key={course.id} 
                    className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all"
                  >
                    <img src={course.image} alt={course.name} className="w-full aspect-video object-cover" />
                    <div className="p-5">
                       <div className="flex items-center gap-2 mb-2 text-xs font-bold text-blue-600 uppercase">
                          <span>{mockCategories.find(c => c.id === course.categoryId)?.name}</span>
                          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                          <span>{course.level}</span>
                       </div>
                       <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">{course.name}</h3>
                       <p className="text-gray-500 text-sm mb-4 line-clamp-2">{course.shortDesc}</p>
                       <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                          <div className="flex items-center gap-1">
                             <Clock size={14} />
                             {course.duration}
                          </div>
                          <div className="flex items-center gap-1">
                             <Star size={14} className="text-yellow-500" fill="currentColor" />
                             4.8
                          </div>
                       </div>
                       <div className="flex items-center justify-between border-t pt-4">
                          <span className="text-xl font-bold text-blue-600">{course.price.toLocaleString()}đ</span>
                          <span className="text-sm font-medium text-gray-400 line-through">{(course.price * 1.5).toLocaleString()}đ</span>
                       </div>
                    </div>
                  </Link>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCatalog;
