
import React from 'react';
import { mockCourses, mockClasses } from '../../mockData';
import { BookOpen, Calendar, Clock, Award, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const StudentDashboard: React.FC = () => {
  // Mocking enrolled courses for demo
  const enrolledCourses = [mockCourses[0]];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Khóa học của tôi</h1>
        <p className="text-gray-500">Chào mừng bạn trở lại! Tiếp tục hành trình chinh phục kiến thức.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          {enrolledCourses.map(course => {
            const cl = mockClasses.find(c => c.courseId === course.id);
            return (
              <div key={course.id} className="bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row">
                <div className="w-full md:w-64 h-48 md:h-auto shrink-0">
                  <img src={course.image} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{course.name}</h3>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold">ĐANG HỌC</span>
                  </div>
                  <p className="text-gray-500 text-sm mb-6">Lớp: <span className="font-medium">{cl?.name}</span></p>
                  
                  <div className="mt-auto space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold text-gray-400">
                        <span>Tiến độ: 45%</span>
                        <span>12/24 bài học</span>
                      </div>
                      <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-blue-600 h-full w-[45%]"></div>
                      </div>
                    </div>
                    <Link to={`/courses/${course.id}`} className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors">
                      Tiếp tục học
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-8">
          <div className="bg-white border rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Calendar size={20} className="text-blue-600" /> Lịch học sắp tới
            </h3>
            <div className="space-y-4">
               {[
                 { date: 'Hôm nay', time: '19:30', topic: 'React Context API' },
                 { date: 'Thứ 4, 15/05', time: '19:30', topic: 'Redux Toolkit Intro' }
               ].map((session, i) => (
                 <div key={i} className="flex gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer group">
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex flex-col items-center justify-center text-blue-600 shrink-0">
                       <span className="text-[10px] font-bold uppercase">T5</span>
                       <span className="text-lg font-bold">12</span>
                    </div>
                    <div className="flex-1 overflow-hidden">
                       <h4 className="font-bold text-gray-900 truncate group-hover:text-blue-600">{session.topic}</h4>
                       <p className="text-xs text-gray-500">{session.date} • {session.time}</p>
                    </div>
                    <ChevronRight size={16} className="text-gray-300 self-center" />
                 </div>
               ))}
            </div>
            <button className="w-full mt-6 text-sm font-bold text-blue-600 hover:underline">Xem toàn bộ lịch</button>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
             <div className="relative z-10">
                <h3 className="font-bold text-lg mb-2">Thành tích của bạn</h3>
                <div className="flex items-center gap-4 mt-4">
                   <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                      <Award size={24} />
                   </div>
                   <div>
                      <p className="text-sm opacity-80">Chứng chỉ đã đạt</p>
                      <p className="text-xl font-bold">02</p>
                   </div>
                </div>
             </div>
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
