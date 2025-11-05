'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Wrench, Package, Users, Clock, CheckCircle, PhoneCall } from 'lucide-react';

export default function HomePage() {
  const services = [
    { icon: Wrench, title: 'Ремонт', description: 'Профессиональный ремонт всех систем автомобиля' },
    { icon: Package, title: 'Запчасти', description: 'Заказ оригинальных запчастей под ключ' },
    { icon: Clock, title: 'Быстро', description: 'Выполнение работ в кратчайшие сроки' },
    { icon: Users, title: 'Опыт', description: 'Команда из 3 опытных специалистов' },
  ];

  const features = [
    'Диагностика всех систем автомобиля',
    'Ремонт двигателя и трансмиссии',
    'Замена масла и технических жидкостей',
    'Ремонт подвески и рулевого управления',
    'Установка оригинальных запчастей',
    'Гарантия на все виды работ',
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          >
            АвтоСервис
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex gap-6"
          >
            <Link href="/" className="hover:text-blue-600 transition-colors">Главная</Link>
            <Link href="/services" className="hover:text-blue-600 transition-colors">Услуги</Link>
            <Link href="/blog" className="hover:text-blue-600 transition-colors">Блог</Link>
            <Link href="/contacts" className="hover:text-blue-600 transition-colors">Контакты</Link>
            <Link href="/admin" className="hover:text-purple-600 transition-colors font-semibold">CRM</Link>
          </motion.div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
          >
            Профессиональный Автосервис
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto"
          >
            Качественный ремонт и обслуживание вашего автомобиля. Заказ запчастей под ключ.
            Опытная команда специалистов к вашим услугам.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex gap-4 justify-center"
          >
            <Link
              href="/contacts"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
            >
              Записаться на ремонт
            </Link>
            <Link
              href="/services"
              className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all"
            >
              Наши услуги
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 bg-white/50">
        <div className="container mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12"
          >
            Что мы предлагаем
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2"
              >
                <service.icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">Наши преимущества</h2>
              <p className="text-gray-600 mb-8">
                Мы предоставляем полный спектр услуг по ремонту и обслуживанию автомобилей.
                Используем только качественные запчасти и современное оборудование.
              </p>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 rounded-3xl shadow-2xl text-white"
            >
              <h3 className="text-3xl font-bold mb-4">Команда профессионалов</h3>
              <p className="mb-6">
                Наша команда из трёх опытных механиков готова взяться за ремонт любой сложности.
                Мы работаем быстро, качественно и с гарантией.
              </p>
              <div className="bg-white/20 backdrop-blur-sm p-6 rounded-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <PhoneCall className="w-8 h-8" />
                  <div>
                    <div className="text-sm opacity-90">Позвоните нам</div>
                    <div className="text-2xl font-bold">+7 (XXX) XXX-XX-XX</div>
                  </div>
                </div>
                <p className="text-sm opacity-90">Работаем ежедневно с 9:00 до 20:00</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto text-center text-white">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-6"
          >
            Готовы доверить нам свой автомобиль?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl mb-8 opacity-90"
          >
            Запишитесь на диагностику или ремонт прямо сейчас
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              href="/contacts"
              className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
            >
              Связаться с нами
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">АвтоСервис</h3>
              <p className="text-gray-400">
                Профессиональный ремонт и обслуживание автомобилей
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Навигация</h4>
              <div className="space-y-2">
                <Link href="/" className="block text-gray-400 hover:text-white transition-colors">Главная</Link>
                <Link href="/services" className="block text-gray-400 hover:text-white transition-colors">Услуги</Link>
                <Link href="/blog" className="block text-gray-400 hover:text-white transition-colors">Блог</Link>
                <Link href="/contacts" className="block text-gray-400 hover:text-white transition-colors">Контакты</Link>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Контакты</h4>
              <div className="space-y-2 text-gray-400">
                <p>Телефон: +7 (XXX) XXX-XX-XX</p>
                <p>Email: info@autoservice.ru</p>
                <p>Режим работы: Пн-Вс 9:00-20:00</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 АвтоСервис. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
