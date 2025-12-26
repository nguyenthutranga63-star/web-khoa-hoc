
import React from 'react';
import { 
  Users, 
  BookOpen, 
  DollarSign, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  Cell,
  PieChart,
  Pie
} from 'recharts';

const data = [
  { name: 'T1', revenue: 4000, students: 240 },
  { name: 'T2', revenue: 3000, students: 198 },
  { name: 'T3', revenue: 2000, students: 150 },
  { name: 'T4', revenue: 2780, students: 210 },
  { name: 'T5', revenue: 1890, students: 170 },
  { name: 'T6', revenue: 2390, students: 190 },
];

const pieData = [
  { name: 'Web Dev', value: 400 },
  { name: 'Data Science', value: 300 },
  { name: 'Design', value: 300 },
];

const COLORS = ['#3B82F6', '#10B981', '#F59E0B'];

const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Bảng điều khiển</h1>
        <div className="flex gap-2">
           <span className="text-sm bg-gray-200 px-3 py-1 rounded text-gray-600">Dữ liệu thời gian thực</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Tổng học viên" 
          value="1,284" 
          change="+12%" 
          isPositive={true} 
          icon={<Users className="text-blue-600" size={24} />} 
        />
        <StatCard 
          title="Doanh thu" 
          value="450M VND" 
          change="+8%" 
          isPositive={true} 
          icon={<DollarSign className="text-green-600" size={24} />} 
        />
        <StatCard 
          title="Khóa học mới" 
          value="12" 
          change="-2" 
          isPositive={false} 
          icon={<BookOpen className="text-purple-600" size={24} />} 
        />
        <StatCard 
          title="Tỷ lệ hoàn thành" 
          value="85%" 
          change="+3%" 
          isPositive={true} 
          icon={<TrendingUp className="text-orange-600" size={24} />} 
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-6">Doanh thu & Học viên mới</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="students" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-6">Phân loại khóa học</h3>
          <div className="h-80 flex flex-col items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
             </ResponsiveContainer>
             <div className="mt-4 flex gap-4 text-sm">
                {pieData.map((entry, index) => (
                  <div key={entry.name} className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></span>
                    <span>{entry.name}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, change, isPositive, icon }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
      <div className={`flex items-center text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        {change}
        {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
      </div>
    </div>
    <h4 className="text-gray-500 text-sm mb-1">{title}</h4>
    <p className="text-2xl font-bold text-gray-900">{value}</p>
  </div>
);

export default AdminDashboard;
