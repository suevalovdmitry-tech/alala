import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, Eye, Heart, MessageCircle, Share2, Award, TrendingUp, ArrowRight, Copy } from 'lucide-react';

const showcases = [
  { title: 'Запуск SaaS: Squad.so', desc: 'Видео-запуск, 1.27M просмотров за 48 часов', views: '1.27M', likes: '52.1K', platform: 'TikTok', duration: '0:45', category: 'SaaS', gradient: 'from-violet-600/30 to-blue-600/30', result: '+340% регистраций', tags: ['Хук', 'Демо', 'CTA'] },
  { title: 'Рецепт карбонары', desc: 'ASMR-стиль приготовления', views: '892K', likes: '41.3K', platform: 'Instagram', duration: '1:00', category: 'Еда', gradient: 'from-orange-600/30 to-red-600/30', result: '+15K подписчиков', tags: ['ASMR', 'Макро'] },
  { title: 'Как заработать $10K', desc: 'Storytelling с личным опытом', views: '2.1M', likes: '89.4K', platform: 'YouTube', duration: '0:58', category: 'Бизнес', gradient: 'from-emerald-600/30 to-teal-600/30', result: '+50K подписчиков', tags: ['Storytelling', 'Мотивация'] },
  { title: 'Трансформация комнаты', desc: 'Before/After с таймлапсом', views: '654K', likes: '31.2K', platform: 'TikTok', duration: '0:30', category: 'Дизайн', gradient: 'from-pink-600/30 to-fuchsia-600/30', result: '+8K подписчиков', tags: ['Before/After', 'DIY'] },
];

const categories = ['Все', 'SaaS', 'Еда', 'Бизнес', 'Дизайн', 'Наука', 'Музыка', 'Игры'];

export default function ShowcasePage() {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-6">
            <Award className="w-4 h-4 text-violet-400" /><span className="text-sm text-violet-300">Реальные кейсы</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Смотрите что</span>{' '}
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">возможно</span>
          </h1>
          <p className="text-lg text-gray-400">Реальные видео с разбором структуры и результатов</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {showcases.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="rounded-xl overflow-hidden bg-gray-900/50 border border-white/5 hover:border-violet-500/30 group">
              <div className={`relative aspect-video bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 cursor-pointer"><Play className="w-7 h-7 text-white ml-1" /></div>
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-md bg-violet-500/80 text-xs text-white flex items-center gap-1"><TrendingUp className="w-3 h-3" />{item.result}</div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-violet-300">{item.title}</h3>
                <p className="text-sm text-gray-400 mb-3">{item.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">{item.tags.map((tag, ti) => <span key={ti} className="px-2 py-0.5 rounded-md bg-gray-800/50 text-xs text-gray-400 border border-white/5">{tag}</span>)}</div>
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                  <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{item.views}</span>
                  <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{item.likes}</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <Link to="/create" className="px-3 py-1.5 rounded-lg bg-violet-500/20 hover:bg-violet-500/30 text-xs text-violet-300 flex items-center gap-1">Создать похожее <ArrowRight className="w-3 h-3" /></Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
