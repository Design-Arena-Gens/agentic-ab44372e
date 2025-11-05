'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowLeft } from 'lucide-react';

// Mock blog post data
const blogPostData: Record<string, any> = {
  'diagnostika-avtomobilya': {
    title: 'Как часто нужно проводить диагностику автомобиля',
    date: '2024-11-05',
    author: 'Мастер Сергей',
    content: `
      <h2>Почему важна регулярная диагностика</h2>
      <p>Регулярная диагностика автомобиля - это не просто прихоть, а необходимость для поддержания вашего автомобиля в отличном состоянии. Современные автомобили оснащены сложными электронными системами, которые требуют периодической проверки.</p>

      <h2>Рекомендуемая частота диагностики</h2>
      <ul>
        <li><strong>Плановая диагностика:</strong> каждые 10-15 тысяч км пробега</li>
        <li><strong>Перед длительной поездкой:</strong> обязательная проверка всех систем</li>
        <li><strong>При появлении симптомов:</strong> немедленно при любых подозрениях</li>
        <li><strong>Сезонная диагностика:</strong> перед зимой и летом</li>
      </ul>

      <h2>Что включает полная диагностика</h2>
      <p>Современная компьютерная диагностика позволяет выявить множество скрытых проблем:</p>
      <ul>
        <li>Проверка двигателя и его систем</li>
        <li>Диагностика трансмиссии</li>
        <li>Проверка тормозной системы</li>
        <li>Анализ электронных систем безопасности</li>
        <li>Проверка подвески и рулевого управления</li>
      </ul>

      <h2>Экономия на ремонте</h2>
      <p>Своевременная диагностика позволяет обнаружить проблемы на ранней стадии, когда их устранение обходится значительно дешевле. Например, небольшая утечка масла, обнаруженная вовремя, стоит копейки, но если её игнорировать - может потребоваться капитальный ремонт двигателя.</p>

      <h2>Заключение</h2>
      <p>Не пренебрегайте регулярной диагностикой. Это инвестиция в безопасность и долговечность вашего автомобиля. Наш автосервис предлагает полную компьютерную диагностику по доступным ценам.</p>
    `,
  },
};

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPostData[params.slug] || {
    title: 'Статья не найдена',
    date: new Date().toISOString(),
    author: 'Автор',
    content: '<p>К сожалению, эта статья ещё не написана. Скоро здесь появится полезный контент!</p>',
  };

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

      {/* Article */}
      <article className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link href="/blog" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8">
              <ArrowLeft className="w-4 h-4" />
              Вернуться к блогу
            </Link>

            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {post.title}
            </h1>

            <div className="flex items-center gap-6 text-gray-600 mb-8">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                {new Date(post.date).toLocaleDateString('ru-RU')}
              </div>
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                {post.author}
              </div>
            </div>

            <div className="h-64 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl mb-12"></div>

            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
              style={{
                fontSize: '1.125rem',
                lineHeight: '1.75',
              }}
            />
          </motion.div>
        </div>
      </article>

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

      <style jsx global>{`
        .prose h2 {
          font-size: 1.875rem;
          font-weight: 700;
          margin-top: 2rem;
          margin-bottom: 1rem;
          color: #1e293b;
        }
        .prose p {
          margin-bottom: 1rem;
          color: #475569;
        }
        .prose ul {
          margin: 1rem 0;
          padding-left: 2rem;
          list-style: disc;
        }
        .prose li {
          margin-bottom: 0.5rem;
          color: #475569;
        }
        .prose strong {
          font-weight: 600;
          color: #1e293b;
        }
      `}</style>
    </div>
  );
}
