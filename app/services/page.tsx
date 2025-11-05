'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Wrench, Settings, Gauge, Zap, Package2, Shield } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      icon: Wrench,
      title: 'Ремонт двигателя',
      description: 'Диагностика и ремонт двигателя любой сложности. Замена деталей, капитальный ремонт.',
      price: 'от 5000 ₽',
    },
    {
      icon: Settings,
      title: 'Ремонт подвески',
      description: 'Диагностика и замена элементов подвески. Регулировка развал-схождения.',
      price: 'от 3000 ₽',
    },
    {
      icon: Gauge,
      title: 'Диагностика',
      description: 'Компьютерная диагностика всех систем автомобиля. Выявление неисправностей.',
      price: 'от 1000 ₽',
    },
    {
      icon: Zap,
      title: 'Электрика',
      description: 'Ремонт электрооборудования, замена проводки, установка доп. оборудования.',
      price: 'от 2000 ₽',
    },
    {
      icon: Package2,
      title: 'Заказ запчастей',
      description: 'Подбор и заказ оригинальных запчастей под ключ. Быстрая доставка.',
      price: 'индивидуально',
    },
    {
      icon: Shield,
      title: 'ТО и обслуживание',
      description: 'Плановое техническое обслуживание. Замена масла, фильтров, жидкостей.',
      price: 'от 2500 ₽',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            АвтоСервис
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-blue-600 transition-colors">Главная</Link>
            <Link href="/services" className="text-blue-600 font-semibold">Услуги</Link>
            <Link href="/blog" className="hover:text-blue-600 transition-colors">Блог</Link>
            <Link href="/contacts" className="hover:text-blue-600 transition-colors">Контакты</Link>
            <Link href="/admin" className="hover:text-purple-600 transition-colors font-semibold">CRM</Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-12 px-4">
        <div className="container mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          >
            Наши услуги
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600"
          >
            Полный спектр услуг по ремонту и обслуживанию вашего автомобиля
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="text-blue-600 font-bold text-lg">{service.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto text-center text-white">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-6"
          >
            Нужна консультация?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl mb-8"
          >
            Свяжитесь с нами и мы поможем подобрать необходимые услуги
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
              <p className="text-gray-400">Профессиональный ремонт и обслуживание автомобилей</p>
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
