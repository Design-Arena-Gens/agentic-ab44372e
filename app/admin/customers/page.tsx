'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Search, Users as UsersIcon } from 'lucide-react';

const mockCustomers = [
  { id: '1', name: 'Иван Петров', phone: '+7 (999) 123-45-67', email: 'ivan@example.com', vehicles: 2 },
  { id: '2', name: 'Анна Сидорова', phone: '+7 (999) 234-56-78', email: 'anna@example.com', vehicles: 1 },
  { id: '3', name: 'Сергей Иванов', phone: '+7 (999) 345-67-89', email: 'sergey@example.com', vehicles: 1 },
  { id: '4', name: 'Мария Козлова', phone: '+7 (999) 456-78-90', email: 'maria@example.com', vehicles: 3 },
  { id: '5', name: 'Дмитрий Смирнов', phone: '+7 (999) 567-89-01', email: 'dmitry@example.com', vehicles: 1 },
];

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewCustomerForm, setShowNewCustomerForm] = useState(false);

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
            <h1 className="text-4xl font-bold">База клиентов</h1>
          </div>
          <button
            onClick={() => setShowNewCustomerForm(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all"
          >
            <Plus className="w-5 h-5" />
            Добавить клиента
          </button>
        </div>

        {/* Search */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Поиск по имени, телефону или email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl shadow-lg text-white">
            <UsersIcon className="w-10 h-10 mb-3 opacity-80" />
            <div className="text-3xl font-bold mb-1">{mockCustomers.length}</div>
            <div className="text-sm opacity-90">Всего клиентов</div>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl shadow-lg text-white">
            <UsersIcon className="w-10 h-10 mb-3 opacity-80" />
            <div className="text-3xl font-bold mb-1">{mockCustomers.reduce((sum, c) => sum + c.vehicles, 0)}</div>
            <div className="text-sm opacity-90">Автомобилей на обслуживании</div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl shadow-lg text-white">
            <UsersIcon className="w-10 h-10 mb-3 opacity-80" />
            <div className="text-3xl font-bold mb-1">
              {(mockCustomers.reduce((sum, c) => sum + c.vehicles, 0) / mockCustomers.length).toFixed(1)}
            </div>
            <div className="text-sm opacity-90">Средний автопарк</div>
          </div>
        </div>

        {/* Customers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockCustomers.map((customer, index) => (
            <motion.div
              key={customer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {customer.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{customer.name}</h3>
                  <p className="text-sm text-gray-500">{customer.vehicles} автомобиля</p>
                </div>
              </div>
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <p>📞 {customer.phone}</p>
                <p>📧 {customer.email}</p>
              </div>
              <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-lg hover:shadow-lg transition-all">
                Подробнее
              </button>
            </motion.div>
          ))}
        </div>

        {/* New Customer Modal */}
        {showNewCustomerForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl p-8 max-w-2xl w-full mx-4"
            >
              <h2 className="text-3xl font-bold mb-6">Новый клиент</h2>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">ФИО</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="Иван Иванов"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Телефон</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="+7 (999) 123-45-67"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="ivan@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Адрес</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="г. Москва, ул. Примерная, 123"
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowNewCustomerForm(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all"
                  >
                    Добавить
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
