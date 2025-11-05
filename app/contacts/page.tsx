'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactsPage() {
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
            <Link href="/services" className="hover:text-blue-600 transition-colors">Услуги</Link>
            <Link href="/blog" className="hover:text-blue-600 transition-colors">Блог</Link>
            <Link href="/contacts" className="text-blue-600 font-semibold">Контакты</Link>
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
            Контакты
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600"
          >
            Свяжитесь с нами удобным для вас способом
          </motion.p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {[
              { icon: Phone, title: 'Телефон', info: '+7 (XXX) XXX-XX-XX', subinfo: 'Звоните в любое время' },
              { icon: Mail, title: 'Email', info: 'info@autoservice.ru', subinfo: 'Ответим в течение 24 часов' },
              { icon: MapPin, title: 'Адрес', info: 'г. Москва, ул. Примерная, 123', subinfo: 'Удобная парковка' },
              { icon: Clock, title: 'Режим работы', info: 'Пн-Вс: 9:00 - 20:00', subinfo: 'Без выходных' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-900 font-semibold mb-1">{item.info}</p>
                <p className="text-gray-600 text-sm">{item.subinfo}</p>
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-lg max-w-2xl mx-auto"
          >
            <h2 className="text-3xl font-bold mb-6 text-center">Оставьте заявку</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Ваше имя</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Иван Иванов"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Телефон</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="+7 (XXX) XXX-XX-XX"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Марка автомобиля</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Toyota Camry"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Описание проблемы</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Опишите что случилось с автомобилем..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all"
              >
                Отправить заявку
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 mt-20">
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
