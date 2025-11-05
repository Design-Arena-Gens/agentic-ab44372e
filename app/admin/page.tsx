'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, Car, Package, Wrench, DollarSign, FileText, LogOut } from 'lucide-react';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Панель', icon: LayoutDashboard },
    { id: 'work-orders', label: 'Заказы', icon: Wrench },
    { id: 'customers', label: 'Клиенты', icon: Users },
    { id: 'vehicles', label: 'Автомобили', icon: Car },
    { id: 'parts', label: 'Запчасти', icon: Package },
    { id: 'salary', label: 'Зарплата', icon: DollarSign },
    { id: 'blog', label: 'Блог', icon: FileText },
  ];

  const stats = [
    { label: 'Активные заказы', value: '12', color: 'from-blue-500 to-blue-600' },
    { label: 'Клиенты', value: '48', color: 'from-purple-500 to-purple-600' },
    { label: 'Запчасти в наличии', value: '156', color: 'from-green-500 to-green-600' },
    { label: 'Выручка за месяц', value: '₽245К', color: 'from-orange-500 to-orange-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg z-40">
        <div className="p-6">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            АвтоСервис CRM
          </Link>
        </div>

        <nav className="px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === item.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-4 right-4">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
          >
            <LogOut className="w-5 h-5" />
            На главную
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold mb-8">Панель управления</h1>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br ${stat.color} p-6 rounded-2xl shadow-lg text-white`}
              >
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/admin/work-orders">
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                <Wrench className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Управление заказами</h3>
                <p className="text-gray-600">Создание и отслеживание заказов на ремонт</p>
              </div>
            </Link>

            <Link href="/admin/customers">
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                <Users className="w-12 h-12 text-purple-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">База клиентов</h3>
                <p className="text-gray-600">Управление информацией о клиентах</p>
              </div>
            </Link>

            <Link href="/admin/parts">
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                <Package className="w-12 h-12 text-green-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Склад запчастей</h3>
                <p className="text-gray-600">Учёт прихода и расхода запчастей</p>
              </div>
            </Link>

            <Link href="/admin/salary">
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                <DollarSign className="w-12 h-12 text-orange-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Расчёт зарплаты</h3>
                <p className="text-gray-600">Управление выплатами сотрудникам</p>
              </div>
            </Link>

            <Link href="/admin/vehicles">
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                <Car className="w-12 h-12 text-red-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Автомобили</h3>
                <p className="text-gray-600">База данных обслуживаемых автомобилей</p>
              </div>
            </Link>

            <Link href="/admin/blog">
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                <FileText className="w-12 h-12 text-indigo-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Управление блогом</h3>
                <p className="text-gray-600">Создание и редактирование статей</p>
              </div>
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
