import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, Sparkles, Filter, Search, Tag, ArrowRight, Copy, Clock, Eye } from 'lucide-react';

const templates = [
  { id: '1', title: 'Презентация продукта', description: 'Профессиональная презентация', category: 'Бизнес', duration: '30 сек', uses: 1247, rating: 4.8, gradient: 'from-violet-600 to-purple-600', tags: ['Продукт', 'Презентация'] },
  { id: '2', title: 'Обучающий ролик', description: 'Структурированное объяснение', category: 'Образование', duration: '60 сек', uses: 892, rating: 4.7, gradient: 'from-blue-600 to-cyan-600', tags: ['Обучение', 'Туториал'] },
  { id: '3', title: 'Музыкальный клип', description: 'Динамичный клип с синхронизацией', category: 'Музыка', duration: '45 сек', uses: 2341, rating: 4.9, gradient: 'from-pink-600 to-rose-600', tags: ['Музыка', 'Клип'] },
  { id: '4', title: 'Спортивный хайлайт', description: 'Энергичная нарезка моментов', category: 'Спорт', duration: '30 сек', uses: 567, rating: 4.6, gradient: 'from-orange-600 to-red-600', tags: ['Спорт', 'Экшн'] },
  { id: '5', title: 'Tech обзор', description: 'Обзор гаджета', category: 'Технологии', duration: '45 сек', uses: 1089, rating: 4.7, gradient: 'from-emerald-600 to-teal-600', tags: ['Технологии', 'Обзор'] },
  { id: '6', title: 'Lifestyle влог', description: 'Атмосферный влог', category: 'Лайфстайл', duration: '60 сек', uses: 734, rating: 4.5, gradient: 'from-amber-600 to-yellow-600', tags: ['Лайфстайл', 'Влог'] },
];

const categories = ['Все', 'Бизнес', 'Образование', 'Развлечения', 'Музыка', 'Спорт', 'Технологии', 'Лайфстайл'];

export default function TemplatesPage() {
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = templates.filter(t => {
    const matchCat = selectedCategory === 'Все' || t.category === selectedCategory;
    const matchSearch = !searchQuery || t.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-6"><Sparkles className="w-4 h-4 text-violet-400" /><span className="text-sm text-violet-300">Готовые шаблоны</span></div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4"><span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Шаблоны</span> <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">видео</span></h1>
          <p className="text-lg text-gray-400">Начните с готового шаблона и настройте под себя</p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <div className="relative flex-1"><Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" /><input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Поиск..." className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-900/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50" /></div>
          <div className="flex gap-2 overflow-x-auto pb-2">{categories.map(cat => <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${selectedCategory === cat ? 'bg-violet-500/20 text-violet-300 border border-violet-500/50' : 'bg-gray-900/50 text-gray-400 border border-white/5'}`}>{cat}</button>)}</div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((template, i) => (
            <motion.div key={template.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-xl overflow-hidden bg-gray-900/50 border border-white/5 hover:border-violet-500/30 group">
              <div className={`relative aspect-video bg-gradient-to-br ${template.gradient} flex items-center justify-center`}>
                <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 cursor-pointer"><Play className="w-6 h-6 text-white ml-0.5" /></div>
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-violet-500/80 text-xs text-white">⭐ {template.rating}</div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2"><Tag className="w-3 h-3 text-violet-400" /><span className="text-xs text-violet-400">{template.category}</span></div>
                <h3 className="font-bold text-white mb-2 group-hover:text-violet-300">{template.title}</h3>
                <p className="text-sm text-gray-400 mb-4">{template.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">{template.tags.map((tag, ti) => <span key={ti} className="px-2 py-0.5 rounded-md bg-gray-800/50 text-xs text-gray-400 border border-white/5">{tag}</span>)}</div>
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4"><span className="flex items-center gap-1"><Eye className="w-3 h-3" />{template.uses.toLocaleString()}</span><span className="flex items-center gap-1"><Clock className="w-3 h-3" />{template.duration}</span></div>
                <Link to="/create" className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 text-sm font-medium text-center">Использовать</Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
