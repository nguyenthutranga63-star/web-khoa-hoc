
import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, ShieldCheck, Users, Star } from 'lucide-react';
import { mockCourses } from '../../mockData';

const Home: React.FC = () => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white pt-24 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Nâng Tầm Kỹ Năng <br /> <span className="text-blue-300">Cùng Chuyên Gia</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10">
            Hơn 100+ khóa học từ lập trình, thiết kế đến marketing được thiết kế chuyên biệt cho lộ trình nghề nghiệp của bạn.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/courses" className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-lg">
              Khám phá ngay
            </Link>
            <button className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-lg border-2 border-white/30 hover:bg-white/10 transition-all">
              <PlayCircle size={24} /> Xem giới thiệu
            </button>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Khóa học nổi bật</h2>
            <p className="text-gray-500 mt-1">Lựa chọn hàng đầu từ cộng đồng học viên EduPro</p>
          </div>
          <Link to="/courses" className="text-blue-600 font-semibold hover:underline">Xem tất cả</Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-gray-900">Tại sao chọn EduPro?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
             <div className="space-y-4">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto">
                   <ShieldCheck size={32} />
                </div>
                <h3 className="text-xl font-bold">Chứng chỉ uy tín</h3>
                <p className="text-gray-600">Được công nhận bởi các đối tác tuyển dụng hàng đầu trong ngành công nghệ.</p>
             </div>
             <div className="space-y-4">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto">
                   <Users size={32} />
                </div>
                <h3 className="text-xl font-bold">Cộng đồng sôi nổi</h3>
                <p className="text-gray-600">Giao lưu và học hỏi cùng hơn 50,000 học viên khác mỗi ngày.</p>
             </div>
             <div className="space-y-4">
                <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto">
                   <Star size={32} />
                </div>
                <h3 className="text-xl font-bold">Giảng viên xịn</h3>
                <p className="text-gray-600">Học trực tiếp từ các chuyên gia đang làm việc tại Big Tech.</p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const CourseCard = ({ course }: { course: any }) => (
  <Link to={`/courses/${course.id}`} className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
    <div className="relative aspect-video">
      <img src={course.image} alt={course.name} className="w-full h-full object-cover" />
      <div className="absolute top-4 left-4">
        <span className="bg-white/90 backdrop-blur px-2 py-1 rounded-md text-xs font-bold text-blue-600 uppercase">
          {course.level}
        </span>
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2 line-clamp-2">
        {course.name}
      </h3>
      <p className="text-gray-500 text-sm mb-4 line-clamp-2">{course.shortDesc}</p>
      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-1 text-yellow-500">
           <Star size={16} fill="currentColor" />
           <span className="text-sm font-bold text-gray-700">4.9</span>
           <span className="text-xs text-gray-400 font-normal">(1.2k)</span>
        </div>
        <div className="text-lg font-extrabold text-blue-600">
          {course.price.toLocaleString()}đ
        </div>
      </div>
    </div>
  </Link>
);

export default Home;
