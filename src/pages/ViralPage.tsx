import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, TrendingUp, Search, Eye, Heart, MessageCircle, Share2, Filter, ArrowRight, Sparkles, Clock, Zap, Target } from 'lucide-react';

const trendingVideos = [
  { title: 'SaaS запуск за 24 часа', creator: '@techstartup', views: '1.27M', likes: '52.1K', platform: 'TikTok', duration: '0:45', category: 'Технологии', score: 98, gradient: 'from-violet-600/30 to-blue-600/30' },
  { title: 'Рецепт за 60 секунд', creator: '@foodlover', views: '892K', likes: '41.3K', platform: 'Instagram', duration: '1:00', category: 'Еда', score: 94, gradient: 'from-orange-600/30 to-red-600/30' },
  { title: 'Как заработать $10K', creator: '@hustlemode', views: '2.1M', likes: '89.4K', platform: 'YouTube', duration: '0:58', category: 'Бизнес', score: 97, gradient: 'from-emerald-600/30 to-teal-600/30' },
  { title: 'Трансформация комнаты', creator: '@designhack', views: '654K', likes: '31.2K', platform: 'TikTok', duration: '0:30', category: 'Дизайн', score: 91, gradient: 'from-pink-600/30 to-fuchsia-600/30' },
  { title: '5 фактов о космосе', creator: '@sciencefun', views: '1.8M', likes: '72.6K', platform: 'YouTube', duration: '0:52', category: 'Наука', score: 96, gradient: 'from-indigo-600/30 to-violet-600/30' },
  { title: 'Утренняя рутина CEO', creator: '@morningroutine', views: '445K', likes: '22.8K', platform: 'Instagram', duration: '0:38', category: 'Лайфстайл', score: 88, gradient: 'from-amber-600/30 to-orange-600/30' },
];

const categories = ['Все', 'Технологии', 'Еда', 'Бизнес', 'Дизайн', 'Наука', 'Лайфстайл'];

export default function ViralPage() {
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = trendingVideos.filter(v => {
    const matchCat = selectedCategory === 'Все' || v.category === selectedCategory;
    const matchSearch = !searchQuery || v.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-6">
            <TrendingUp className="w-4 h-4 text-violet-400" />
            <span className="text-sm text-violet-300">Вирусный интеллект</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Найдите что</span>{' '}
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">работает</span>
          </h1>
          <p className="text-lg text-gray-400">Откройте тренды, которые набирают миллионы просмотров</p>
        </motion.div>

        <div className="relative max-w-2xl mx-auto mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Поиск..." className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-900/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50" />
        </div>

        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          {categories.map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-3 py-1.5 rounded-lg text-xs font-medium ${selectedCategory === cat ? 'bg-violet-500/20 text-violet-300 border border-violet-500/50' : 'bg-gray-800/50 text-gray-400 border border-white/5 hover:border-white/20'}`}>{cat}</button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((video, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="rounded-xl overflow-hidden bg-gray-900/50 border border-white/5 hover:border-violet-500/30 group cursor-pointer">
              <div className={`relative aspect-video bg-gradient-to-br ${video.gradient} flex items-center justify-center`}>
                <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20"><Play className="w-6 h-6 text-white ml-0.5" /></div>
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-violet-500/80 text-xs text-white">Score: {video.score}</div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-sm text-white mb-1 group-hover:text-violet-300">{video.title}</h3>
                <p className="text-xs text-gray-500 mb-3">{video.creator} · {video.category}</p>
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{video.views}</span>
                  <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{video.likes}</span>
                </div>
                <div className="mt-3 pt-3 border-t border-white/5">
                  <Link to="/create" className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1">Создать похожее →</Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
