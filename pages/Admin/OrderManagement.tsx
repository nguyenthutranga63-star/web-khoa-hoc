
import React from 'react';
import { mockOrders, mockUsers, mockCourses } from '../../mockData';
import { Search, CheckCircle, XCircle, Clock, ExternalLink } from 'lucide-react';

const OrderManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Quản lý Đơn hàng</h1>
          <p className="text-gray-500">Quản lý doanh thu và xác nhận thanh toán học phí</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Mã đơn</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Học viên</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Khóa học</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Số tiền</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Ngày tạo</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Trạng thái</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600"></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {mockOrders.map((order) => {
              const student = mockUsers.find(u => u.id === order.studentId);
              const course = mockCourses.find(c => c.id === order.courseId);
              
              return (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-mono text-gray-500">#{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{student?.name}</div>
                    <div className="text-xs text-gray-500">{student?.email}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{course?.name}</td>
                  <td className="px-6 py-4 text-sm font-bold text-blue-600">{order.amount.toLocaleString()}đ</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString('vi-VN')}</td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center gap-1 w-fit px-2 py-1 rounded-full text-xs font-bold ${
                      order.status === 'COMPLETED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {order.status === 'COMPLETED' ? <CheckCircle size={14} /> : <Clock size={14} />}
                      {order.status === 'COMPLETED' ? 'Đã thanh toán' : 'Chờ xác nhận'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center gap-1">
                      Chi tiết <ExternalLink size={14} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderManagement;
