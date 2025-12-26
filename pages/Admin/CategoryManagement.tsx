
import React, { useState } from 'react';
import { mockCategories } from '../../mockData';
import { Category } from '../../types';
import { Plus, Edit2, Trash2, Eye, EyeOff, GripVertical } from 'lucide-react';

const CategoryManagement: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>(mockCategories);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Quản lý Danh mục</h1>
          <p className="text-gray-500">Tổ chức các khóa học theo chủ đề</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
          <Plus size={20} />
          Thêm danh mục
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 w-10"></th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Thứ tự</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Tên danh mục</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Trạng thái</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-gray-50 group">
                  <td className="px-6 py-4">
                    <GripVertical size={16} className="text-gray-300 group-hover:text-gray-500 cursor-move" />
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{cat.order}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{cat.name}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      !cat.isHidden ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {!cat.isHidden ? 'Hiển thị' : 'Đang ẩn'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                       <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Edit2 size={16} /></button>
                       <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded">
                         {cat.isHidden ? <Eye size={16} /> : <EyeOff size={16} />}
                       </button>
                       <button className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 size={16} /></button>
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

export default CategoryManagement;
