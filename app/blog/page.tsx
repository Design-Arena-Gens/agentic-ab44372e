'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, User } from 'lucide-react';
import type { Metadata } from 'next';

// Mock blog posts
const blogPosts = [
  {
    id: 1,
    slug: 'diagnostika-avtomobilya',
    title: 'Как часто нужно проводить диагностику автомобиля',
    excerpt: 'Регулярная диагностика помогает выявить проблемы на ранней стадии и сэкономить на ремонте.',
    date: '2024-11-05',
    author: 'Мастер Сергей',
  },
  {
    id: 2,
    slug: 'zamena-masla',
    title: 'Замена масла: что нужно знать',
    excerpt: 'Все о правильном выборе масла и сроках его замены для долгой жизни двигателя.',
    date: '2024-11-03',
    author: 'Мастер Алексей',
  },
  {
    id: 3,
    slug: 'podveska-avtomobilya',
    title: 'Признаки проблем с подвеской',
    excerpt: 'Узнайте основные симптомы неисправностей подвески и когда нужно обратиться в сервис.',
    date: '2024-11-01',
    author: 'Мастер Дмитрий',
  },
  {
    id: 4,
    slug: 'originalnye-zapchasti',
    title: 'Оригинальные vs аналоговые запчасти',
    excerpt: 'Разбираемся в отличиях и помогаем сделать правильный выбор для вашего автомобиля.',
    date: '2024-10-28',
    author: 'Мастер Сергей',
  },
  {
    id: 5,
    slug: 'podgotovka-k-zime',
    title: 'Подготовка автомобиля к зиме',
    excerpt: 'Полный чек-лист для подготовки вашего авто к холодному сезону.',
    date: '2024-10-25',
    author: 'Мастер Алексей',
  },
  {
    id: 6,
    slug: 'elektrika-avtomobilya',
    title: 'Проблемы с электрикой: первые признаки',
    excerpt: 'Как распознать неисправности электрооборудования и предотвратить серьезные поломки.',
    date: '2024-10-20',
    author: 'Мастер Дмитрий',
  },
];

export default function BlogPage() {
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
            <Link href="/blog" className="text-blue-600 font-semibold">Блог</Link>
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
            Блог
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600"
          >
            Полезные статьи и советы по ремонту и обслуживанию автомобилей
          </motion.p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/blog/${post.slug}`}>
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-2 h-full">
                    <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600"></div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-3 hover:text-blue-600 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {new Date(post.date).toLocaleDateString('ru-RU')}
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          {post.author}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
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
