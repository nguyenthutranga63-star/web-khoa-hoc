
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockCourses, mockClasses } from '../../mockData';
import { CheckCircle2, Clock, Users, BookOpen, Star, PlayCircle, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const CourseDetail: React.FC = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const course = mockCourses.find(c => c.id === id);
  const [selectedClassId, setSelectedClassId] = useState('');
  const [isPurchasing, setIsPurchasing] = useState(false);

  if (!course) return <div>Khóa học không tồn tại</div>;

  const courseClasses = mockClasses.filter(cl => cl.courseId === id);

  const handleEnroll = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (!selectedClassId) {
      alert('Vui lòng chọn lớp học');
      return;
    }
    setIsPurchasing(true);
    // Simulate payment flow
    setTimeout(() => {
      setIsPurchasing(false);
      alert('Đăng ký thành công! Chào mừng bạn đến với khóa học.');
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <div className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <div className="flex gap-2">
               <span className="bg-blue-600 px-3 py-1 rounded text-xs font-bold uppercase">{course.level}</span>
               <span className="bg-white/20 px-3 py-1 rounded text-xs font-bold uppercase">React Ecosystem</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold">{course.name}</h1>
            <p className="text-lg text-gray-300">{course.shortDesc}</p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
               <div className="flex items-center gap-1"><Star size={18} className="text-yellow-500" fill="currentColor" /> 4.9 (1,245 reviews)</div>
               <div className="flex items-center gap-1"><Users size={18} /> 5,000+ Students</div>
               <div className="flex items-center gap-1"><Clock size={18} /> {course.duration}</div>
            </div>
          </div>
          <div className="w-full md:w-96 bg-white rounded-2xl shadow-2xl p-6 text-gray-900 flex flex-col">
             <div className="aspect-video rounded-xl overflow-hidden mb-6 relative group cursor-pointer">
                <img src={course.image} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <PlayCircle size={64} className="text-white" />
                </div>
             </div>
             <div className="mb-6">
                <span className="text-3xl font-extrabold text-blue-600">{course.price.toLocaleString()}đ</span>
                <span className="ml-2 text-sm text-gray-400 line-through">3,500,000đ</span>
             </div>

             <div className="space-y-4 mb-6">
                <h4 className="font-bold text-gray-800">Chọn lớp học:</h4>
                {courseClasses.length > 0 ? (
                  courseClasses.map(cl => (
                    <label 
                      key={cl.id} 
                      className={`flex flex-col p-3 border-2 rounded-xl cursor-pointer transition-all ${selectedClassId === cl.id ? 'border-blue-600 bg-blue-50' : 'border-gray-100'}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold">{cl.name}</span>
                        <input 
                          type="radio" 
                          name="class" 
                          className="w-4 h-4 text-blue-600" 
                          checked={selectedClassId === cl.id}
                          onChange={() => setSelectedClassId(cl.id)}
                        />
                      </div>
                      <div className="text-xs text-gray-500">Khai giảng: {cl.startDate} • Sĩ số: {cl.currentStudents}/{cl.maxStudents}</div>
                    </label>
                  ))
                ) : (
                  <p className="text-sm text-orange-600 bg-orange-50 p-2 rounded">Hiện chưa có lớp học mới</p>
                )}
             </div>

             <button 
               onClick={handleEnroll}
               disabled={isPurchasing || (courseClasses.length === 0)}
               className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
             >
                {isPurchasing ? 'Đang xử lý...' : 'Mua ngay'}
             </button>
             <p className="text-center text-xs text-gray-400 mt-4">Cam kết hoàn tiền trong 7 ngày nếu không hài lòng</p>
          </div>
        </div>
      </div>

      {/* Course Content Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-bold mb-6">Bạn sẽ học được gì?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'Master React Hooks & Context API',
                  'Xây dựng các ứng dụng quy mô lớn',
                  'Tối ưu hóa performance cho Frontend',
                  'Kỹ năng code chuẩn Senior',
                  'Làm chủ hệ sinh thái React',
                  'Phát triển đồ án thực tế 100%'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-green-500 shrink-0 mt-1" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-6">Mô tả khóa học</h2>
              <div className="prose max-w-none text-gray-600">
                <p>{course.longDesc}</p>
                <p className="mt-4">
                  Khóa học này được thiết kế để đưa bạn từ một người mới bắt đầu (hoặc đã biết cơ bản) trở thành một chuyên gia thực thụ. 
                  Chúng tôi không chỉ dạy cú pháp, chúng tôi dạy tư duy giải quyết vấn đề.
                </p>
              </div>
            </section>

            <section>
               <h2 className="text-2xl font-bold mb-6">Chương trình học</h2>
               <div className="border rounded-xl divide-y">
                  {[
                    'Giới thiệu & Setup môi trường',
                    'JavaScript ES6+ quan trọng',
                    'React Component & Props',
                    'State & Lifecycle',
                    'Hooks chuyên sâu (useMemo, useCallback)',
                    'Quản lý State với Redux/Context'
                  ].map((unit, i) => (
                    <div key={i} className="flex items-center justify-between p-4 hover:bg-gray-50 cursor-pointer group">
                       <div className="flex items-center gap-3">
                          <PlayCircle size={20} className="text-gray-400 group-hover:text-blue-600" />
                          <span className="font-medium">Chương {i+1}: {unit}</span>
                       </div>
                       <Lock size={16} className="text-gray-300" />
                    </div>
                  ))}
               </div>
            </section>
          </div>

          <div className="space-y-8">
             <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <h3 className="font-bold text-lg mb-4">Thông tin bổ sung</h3>
                <ul className="space-y-4">
                   <li className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Thời lượng</span>
                      <span className="font-bold">{course.duration}</span>
                   </li>
                   <li className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Bài giảng</span>
                      <span className="font-bold">24 bài</span>
                   </li>
                   <li className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Ngôn ngữ</span>
                      <span className="font-bold">Tiếng Việt</span>
                   </li>
                </ul>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
