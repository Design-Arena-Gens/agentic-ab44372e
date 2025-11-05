'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Search, Car } from 'lucide-react';

const mockVehicles = [
  { id: '1', make: 'Toyota', model: 'Camry', year: 2018, vin: '1HGBH41JXMN109186', owner: 'Иван Петров', licensePlate: 'А123БВ777' },
  { id: '2', make: 'BMW', model: 'X5', year: 2020, vin: 'WBAKB8C50BE234567', owner: 'Анна Сидорова', licensePlate: 'В456ГД777' },
  { id: '3', make: 'Mercedes-Benz', model: 'E-Class', year: 2019, vin: 'WDB2120451A123456', owner: 'Сергей Иванов', licensePlate: 'С789ЕЖ777' },
  { id: '4', make: 'Audi', model: 'A4', year: 2021, vin: 'WAUZZZ8K5DA012345', owner: 'Мария Козлова', licensePlate: 'Д012ЗИ777' },
];

export default function VehiclesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewVehicleForm, setShowNewVehicleForm] = useState(false);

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
            <h1 className="text-4xl font-bold">Автомобили</h1>
          </div>
          <button
            onClick={() => setShowNewVehicleForm(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all"
          >
            <Plus className="w-5 h-5" />
            Добавить автомобиль
          </button>
        </div>

        {/* Search */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Поиск по марке, модели, VIN или владельцу..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-red-500 to-red-600 p-6 rounded-2xl shadow-lg text-white">
            <Car className="w-10 h-10 mb-3 opacity-80" />
            <div className="text-3xl font-bold mb-1">{mockVehicles.length}</div>
            <div className="text-sm opacity-90">Всего автомобилей</div>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl shadow-lg text-white">
            <Car className="w-10 h-10 mb-3 opacity-80" />
            <div className="text-3xl font-bold mb-1">{new Set(mockVehicles.map(v => v.make)).size}</div>
            <div className="text-sm opacity-90">Марок</div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl shadow-lg text-white">
            <Car className="w-10 h-10 mb-3 opacity-80" />
            <div className="text-3xl font-bold mb-1">{Math.max(...mockVehicles.map(v => v.year))}</div>
            <div className="text-sm opacity-90">Новейший год</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl shadow-lg text-white">
            <Car className="w-10 h-10 mb-3 opacity-80" />
            <div className="text-3xl font-bold mb-1">{(mockVehicles.reduce((sum, v) => sum + v.year, 0) / mockVehicles.length).toFixed(0)}</div>
            <div className="text-sm opacity-90">Средний год</div>
          </div>
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockVehicles.map((vehicle, index) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl flex items-center justify-center">
                    <Car className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{vehicle.make} {vehicle.model}</h3>
                    <p className="text-sm text-gray-500">{vehicle.year} год</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                  {vehicle.licensePlate}
                </span>
              </div>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">VIN:</span>
                  <span className="font-mono font-semibold">{vehicle.vin}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Владелец:</span>
                  <span className="font-medium">{vehicle.owner}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-lg hover:shadow-lg transition-all text-sm">
                  История ремонтов
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all text-sm">
                  Изменить
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* New Vehicle Modal */}
        {showNewVehicleForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl p-8 max-w-2xl w-full mx-4"
            >
              <h2 className="text-3xl font-bold mb-6">Новый автомобиль</h2>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Владелец</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                    <option>Выберите клиента</option>
                    <option>Иван Петров</option>
                    <option>Анна Сидорова</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Марка</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="Toyota"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Модель</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="Camry"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Год выпуска</label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="2020"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Гос. номер</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="А123БВ777"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">VIN</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="1HGBH41JXMN109186"
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowNewVehicleForm(false)}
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
