'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Search, Filter } from 'lucide-react';

const mockWorkOrders = [
  {
    id: '1',
    customer: 'Иван Петров',
    vehicle: 'Toyota Camry 2018',
    description: 'Замена масла и фильтров',
    status: 'in_progress',
    startDate: '2024-11-05',
    totalCost: 5000,
  },
  {
    id: '2',
    customer: 'Анна Сидорова',
    vehicle: 'BMW X5 2020',
    description: 'Ремонт подвески',
    status: 'pending',
    startDate: '2024-11-05',
    totalCost: 25000,
  },
  {
    id: '3',
    customer: 'Сергей Иванов',
    vehicle: 'Mercedes E-Class 2019',
    description: 'Диагностика двигателя',
    status: 'completed',
    startDate: '2024-11-04',
    totalCost: 3000,
  },
];

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  in_progress: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

const statusLabels: Record<string, string> = {
  pending: 'Ожидает',
  in_progress: 'В работе',
  completed: 'Завершён',
  cancelled: 'Отменён',
};

export default function WorkOrdersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewOrderForm, setShowNewOrderForm] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <aside className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg z-40">
        <div className="p-6">
          <Link href="/admin" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            АвтоСервис CRM
          </Link>
        </div>
      </aside>

      <main className="ml-64 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link href="/admin" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4">
              <ArrowLeft className="w-4 h-4" />
              Назад к панели
            </Link>
            <h1 className="text-4xl font-bold">Заказы на ремонт</h1>
          </div>
          <button
            onClick={() => setShowNewOrderForm(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all"
          >
            <Plus className="w-5 h-5" />
            Новый заказ
          </button>
        </div>

        {/* Search and Filter */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-6 flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Поиск по клиенту или автомобилю..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
            <Filter className="w-5 h-5" />
            Фильтры
          </button>
        </div>

        {/* Work Orders Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Клиент</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Автомобиль</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Описание</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Статус</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Дата</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Сумма</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Действия</th>
              </tr>
            </thead>
            <tbody>
              {mockWorkOrders.map((order, index) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm">#{order.id}</td>
                  <td className="px-6 py-4 text-sm font-medium">{order.customer}</td>
                  <td className="px-6 py-4 text-sm">{order.vehicle}</td>
                  <td className="px-6 py-4 text-sm">{order.description}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[order.status]}`}>
                      {statusLabels[order.status]}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{new Date(order.startDate).toLocaleDateString('ru-RU')}</td>
                  <td className="px-6 py-4 text-sm font-semibold">{order.totalCost.toLocaleString('ru-RU')} ₽</td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-semibold">
                      Открыть
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* New Order Modal */}
        {showNewOrderForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
            >
              <h2 className="text-3xl font-bold mb-6">Новый заказ</h2>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Клиент</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                    <option>Выберите клиента</option>
                    <option>Иван Петров</option>
                    <option>Анна Сидорова</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Автомобиль</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                    <option>Выберите автомобиль</option>
                    <option>Toyota Camry 2018</option>
                    <option>BMW X5 2020</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Описание работ</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                    placeholder="Опишите требуемые работы..."
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowNewOrderForm(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all"
                  >
                    Создать заказ
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}
