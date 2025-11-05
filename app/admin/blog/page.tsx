'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Search, FileText, Eye, Edit, Trash2 } from 'lucide-react';

const mockBlogPosts = [
  { id: '1', title: 'Как часто нужно проводить диагностику автомобиля', slug: 'diagnostika-avtomobilya', published: true, views: 1234, date: '2024-11-05' },
  { id: '2', title: 'Замена масла: что нужно знать', slug: 'zamena-masla', published: true, views: 987, date: '2024-11-03' },
  { id: '3', title: 'Признаки проблем с подвеской', slug: 'podveska-avtomobilya', published: true, views: 756, date: '2024-11-01' },
  { id: '4', title: 'Оригинальные vs аналоговые запчасти', slug: 'originalnye-zapchasti', published: false, views: 0, date: '2024-10-28' },
];

export default function AdminBlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewPostForm, setShowNewPostForm] = useState(false);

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
            <h1 className="text-4xl font-bold">Управление блогом</h1>
          </div>
          <button
            onClick={() => setShowNewPostForm(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all"
          >
            <Plus className="w-5 h-5" />
            Новая статья
          </button>
        </div>

        {/* Search */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Поиск по названию статьи..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-6 rounded-2xl shadow-lg text-white">
            <FileText className="w-10 h-10 mb-3 opacity-80" />
            <div className="text-3xl font-bold mb-1">{mockBlogPosts.length}</div>
            <div className="text-sm opacity-90">Всего статей</div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl shadow-lg text-white">
            <FileText className="w-10 h-10 mb-3 opacity-80" />
            <div className="text-3xl font-bold mb-1">{mockBlogPosts.filter(p => p.published).length}</div>
            <div className="text-sm opacity-90">Опубликовано</div>
          </div>
          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-6 rounded-2xl shadow-lg text-white">
            <FileText className="w-10 h-10 mb-3 opacity-80" />
            <div className="text-3xl font-bold mb-1">{mockBlogPosts.filter(p => !p.published).length}</div>
            <div className="text-sm opacity-90">Черновики</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl shadow-lg text-white">
            <Eye className="w-10 h-10 mb-3 opacity-80" />
            <div className="text-3xl font-bold mb-1">{mockBlogPosts.reduce((sum, p) => sum + p.views, 0)}</div>
            <div className="text-sm opacity-90">Просмотров</div>
          </div>
        </div>

        {/* Blog Posts List */}
        <div className="space-y-4">
          {mockBlogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold">{post.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      post.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {post.published ? 'Опубликовано' : 'Черновик'}
                    </span>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-gray-600">
                    <span>Slug: /{post.slug}</span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {post.views} просмотров
                    </span>
                    <span>{new Date(post.date).toLocaleDateString('ru-RU')}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    className="p-2 hover:bg-gray-100 rounded-lg transition-all"
                    title="Просмотр"
                  >
                    <Eye className="w-5 h-5 text-gray-600" />
                  </Link>
                  <button
                    className="p-2 hover:bg-blue-50 rounded-lg transition-all"
                    title="Редактировать"
                  >
                    <Edit className="w-5 h-5 text-blue-600" />
                  </button>
                  <button
                    className="p-2 hover:bg-red-50 rounded-lg transition-all"
                    title="Удалить"
                  >
                    <Trash2 className="w-5 h-5 text-red-600" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* New Post Modal */}
        {showNewPostForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl p-8 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
            >
              <h2 className="text-3xl font-bold mb-6">Новая статья</h2>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Заголовок</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="Введите заголовок статьи"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">URL (slug)</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="nazvanie-stati"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Краткое описание</label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                    placeholder="Короткое описание статьи для превью..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Содержание (HTML)</label>
                  <textarea
                    rows={10}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none font-mono text-sm"
                    placeholder="<h2>Заголовок</h2>&#10;<p>Текст статьи...</p>"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Meta Title</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="SEO заголовок"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium mb-2">Meta Description</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      placeholder="SEO описание"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Ключевые слова</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="ремонт, автосервис, диагностика"
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowNewPostForm(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                  >
                    Отмена
                  </button>
                  <button
                    type="button"
                    className="flex-1 px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-all"
                  >
                    Сохранить черновик
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all"
                  >
                    Опубликовать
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
