
import React, { useState } from 'react';
import { mockClasses, mockCourses, mockUsers } from '../../mockData';
import { Class } from '../../types';
import { Plus, Edit2, Power, Users, Calendar, Search } from 'lucide-react';

const ClassManagement: React.FC = () => {
  const [classes, setClasses] = useState<Class[]>(mockClasses);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleClassStatus = (id: string) => {
    setClasses(prev => prev.map(cl => 
      cl.id === id ? { ...cl, status: cl.status === 'OPEN' ? 'CLOSED' : 'OPEN' } : cl
    ));
  };

  const filteredClasses = classes.filter(cl => 
    cl.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Quản lý Lớp học</h1>
          <p className="text-gray-500">Mở lớp, phân công giảng viên và theo dõi sĩ số</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
          <Plus size={20} />
          Tạo lớp mới
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-gray-100 flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Tìm tên lớp học..." 
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredClasses.map((cl) => {
          const course = mockCourses.find(c => c.id === cl.courseId);
          const instructor = mockUsers.find(u => u.id === cl.instructorId);
          const percent = Math.round((cl.currentStudents / cl.maxStudents) * 100);

          return (
            <div key={cl.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{course?.code}</span>
                    <h3 className="text-lg font-bold text-gray-900">{cl.name}</h3>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-bold ${cl.status === 'OPEN' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {cl.status === 'OPEN' ? 'ĐANG MỞ' : 'ĐÃ ĐÓNG'}
                  </span>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users size={16} />
                    <span>Giảng viên: <span className="font-medium text-gray-900">{instructor?.name}</span></span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar size={16} />
                    <span>{cl.startDate} - {cl.endDate}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-gray-500">Sĩ số: {cl.currentStudents}/{cl.maxStudents}</span>
                    <span className={percent > 90 ? 'text-red-600' : 'text-blue-600'}>{percent}%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all ${percent > 90 ? 'bg-red-500' : 'bg-blue-500'}`}
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-6 py-3 flex gap-3 border-t">
                <button className="flex-1 flex items-center justify-center gap-2 text-sm font-bold text-gray-700 hover:bg-gray-200 py-2 rounded-lg transition-colors">
                  <Edit2 size={16} /> Sửa
                </button>
                <button 
                  onClick={() => toggleClassStatus(cl.id)}
                  className={`flex-1 flex items-center justify-center gap-2 text-sm font-bold py-2 rounded-lg transition-colors ${
                    cl.status === 'OPEN' ? 'text-red-600 hover:bg-red-50' : 'text-green-600 hover:bg-green-50'
                  }`}
                >
                  <Power size={16} /> {cl.status === 'OPEN' ? 'Đóng lớp' : 'Mở lại'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ClassManagement;
