'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, DollarSign, TrendingUp, Calendar } from 'lucide-react';

const mockEmployees = [
  { id: '1', name: 'Мастер Сергей', role: 'Главный механик', salary: 80000, workOrders: 15, bonus: 12000 },
  { id: '2', name: 'Мастер Алексей', role: 'Механик', salary: 60000, workOrders: 12, bonus: 8000 },
  { id: '3', name: 'Мастер Дмитрий', role: 'Механик', salary: 60000, workOrders: 10, bonus: 6000 },
];

const mockSalaryHistory = [
  { month: 'Октябрь 2024', employee: 'Мастер Сергей', amount: 92000, paid: true },
  { month: 'Октябрь 2024', employee: 'Мастер Алексей', amount: 68000, paid: true },
  { month: 'Октябрь 2024', employee: 'Мастер Дмитрий', amount: 66000, paid: true },
  { month: 'Сентябрь 2024', employee: 'Мастер Сергей', amount: 85000, paid: true },
  { month: 'Сентябрь 2024', employee: 'Мастер Алексей', amount: 62000, paid: true },
];

export default function SalaryPage() {
  const [selectedMonth] = useState('Ноябрь 2024');

  const totalSalaries = mockEmployees.reduce((sum, emp) => sum + emp.salary + emp.bonus, 0);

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
        <div className="mb-8">
          <Link href="/admin" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Назад к панели
          </Link>
          <h1 className="text-4xl font-bold">Расчёт зарплаты</h1>
        </div>

        {/* Month Selector */}
        <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Calendar className="w-6 h-6 text-blue-600" />
              <span className="text-lg font-semibold">Период: {selectedMonth}</span>
            </div>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
              <option>Ноябрь 2024</option>
              <option>Октябрь 2024</option>
              <option>Сентябрь 2024</option>
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl shadow-lg text-white">
            <DollarSign className="w-10 h-10 mb-3 opacity-80" />
            <div className="text-3xl font-bold mb-1">₽{(totalSalaries / 1000).toFixed(0)}К</div>
            <div className="text-sm opacity-90">Фонд оплаты труда</div>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl shadow-lg text-white">
            <TrendingUp className="w-10 h-10 mb-3 opacity-80" />
            <div className="text-3xl font-bold mb-1">{mockEmployees.reduce((sum, e) => sum + e.workOrders, 0)}</div>
            <div className="text-sm opacity-90">Выполнено заказов</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl shadow-lg text-white">
            <DollarSign className="w-10 h-10 mb-3 opacity-80" />
            <div className="text-3xl font-bold mb-1">₽{(mockEmployees.reduce((sum, e) => sum + e.bonus, 0) / 1000).toFixed(0)}К</div>
            <div className="text-sm opacity-90">Премии за период</div>
          </div>
        </div>

        {/* Employee Salaries */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">Текущий период</h2>
          </div>
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Сотрудник</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Должность</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Оклад</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Заказы</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Премия</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Итого</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Статус</th>
              </tr>
            </thead>
            <tbody>
              {mockEmployees.map((employee, index) => (
                <motion.tr
                  key={employee.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {employee.name.split(' ')[1][0]}
                      </div>
                      <span className="font-medium">{employee.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{employee.role}</td>
                  <td className="px-6 py-4 text-sm">{employee.salary.toLocaleString('ru-RU')} ₽</td>
                  <td className="px-6 py-4 text-sm">{employee.workOrders}</td>
                  <td className="px-6 py-4 text-sm text-green-600 font-semibold">+{employee.bonus.toLocaleString('ru-RU')} ₽</td>
                  <td className="px-6 py-4 text-sm font-bold">{(employee.salary + employee.bonus).toLocaleString('ru-RU')} ₽</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
                      Не выплачено
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          <div className="p-6 bg-gray-50 flex justify-between items-center">
            <div className="text-lg font-semibold">
              Итого к выплате: <span className="text-2xl text-blue-600">{totalSalaries.toLocaleString('ru-RU')} ₽</span>
            </div>
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all">
              Провести выплату
            </button>
          </div>
        </div>

        {/* Salary History */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">История выплат</h2>
          </div>
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Период</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Сотрудник</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Сумма</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Статус</th>
              </tr>
            </thead>
            <tbody>
              {mockSalaryHistory.map((record, index) => (
                <motion.tr
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm">{record.month}</td>
                  <td className="px-6 py-4 text-sm font-medium">{record.employee}</td>
                  <td className="px-6 py-4 text-sm font-semibold">{record.amount.toLocaleString('ru-RU')} ₽</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      record.paid ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {record.paid ? 'Выплачено' : 'Ожидает'}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
