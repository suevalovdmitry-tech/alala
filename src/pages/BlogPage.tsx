import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Tag, User } from 'lucide-react';

const posts = [
  { id: 1, title: 'Как AI меняет создание видео в 2026', excerpt: 'Исследуем, как ИИ трансформирует индустрию видеопроизводства.', date: '15 января 2026', readTime: '5 мин', category: 'Тренды', author: 'Алексей Петров', gradient: 'from-violet-600 to-purple-600' },
  { id: 2, title: '10 советов по созданию вирусных TikTok', excerpt: 'Проверенные стратегии для миллионов просмотров.', date: '12 января 2026', readTime: '7 мин', category: 'Советы', author: 'Мария Иванова', gradient: 'from-pink-600 to-rose-600' },
  { id: 3, title: 'VidAI 2.0: Новые возможности', excerpt: 'Обновлённая версия с новыми стилями и скоростью.', date: '10 января 2026', readTime: '4 мин', category: 'Обновления', author: 'Команда VidAI', gradient: 'from-blue-600 to-cyan-600' },
  { id: 4, title: 'Монетизация AI-контента', excerpt: 'Как зарабатывать на видео, созданных с помощью ИИ.', date: '8 января 2026', readTime: '10 мин', category: 'Монетизация', author: 'Дмитрий Козлов', gradient: 'from-emerald-600 to-teal-600' },
  { id: 5, title: 'Сравнение AI-видео генераторов', excerpt: 'Детальный обзор популярных инструментов.', date: '5 января 2026', readTime: '8 мин', category: 'Обзоры', author: 'Анна Смирнова', gradient: 'from-orange-600 to-amber-600' },
  { id: 6, title: 'Музыкальное видео за 10 минут', excerpt: 'Пошаговое руководство по созданию клипов.', date: '3 января 2026', readTime: '6 мин', category: 'Туториалы', author: 'Игорь Волков', gradient: 'from-indigo-600 to-violet-600' },
];

export default function BlogPage() {
  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4"><span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Блог</span> <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">VidAI</span></h1>
          <p className="text-lg text-gray-400">Статьи, туториалы и новости из мира AI-видео</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="bg-gray-900/50 border border-white/5 rounded-xl overflow-hidden hover:border-violet-500/30 group cursor-pointer">
              <div className={`h-48 bg-gradient-to-br ${post.gradient} flex items-center justify-center`}><div className="text-5xl opacity-30">📄</div></div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3"><span className="px-2 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs font-medium">{post.category}</span><span className="flex items-center gap-1 text-xs text-gray-400"><Clock className="w-3 h-3" />{post.readTime}</span></div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-violet-300 line-clamp-2">{post.title}</h3>
                <p className="text-sm text-gray-400 mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-2"><User className="w-4 h-4 text-gray-500" /><span className="text-xs text-gray-400">{post.author}</span></div>
                  <span className="text-xs text-gray-500">{post.date}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-16">
          <div className="bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-3">Подпишитесь на рассылку</h3>
            <p className="text-gray-400 mb-6 max-w-lg mx-auto">Получайте лучшие статьи и новости</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input type="email" placeholder="your@email.com" className="flex-1 px-4 py-3 rounded-lg bg-gray-900/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50" />
              <button className="px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-lg font-medium whitespace-nowrap">Подписаться</button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
