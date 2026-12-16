import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Wand2, Music, Film, Users, Mic, Image, Type, Clapperboard, Sparkles, ArrowRight, Camera, Scissors, Palette, Volume2, Tv, Globe } from 'lucide-react';

const allTools = [
  { category: 'Создание видео', tools: [
    { icon: Wand2, title: 'Промпт в видео', desc: 'Текст в видео', color: 'from-violet-500 to-purple-600', popular: true },
    { icon: Film, title: 'TikTok генератор', desc: 'Вирусные видео', color: 'from-cyan-500 to-blue-600', popular: true },
    { icon: Users, title: 'Faceless видео', desc: 'Без показа лица', color: 'from-emerald-500 to-teal-600' },
    { icon: Clapperboard, title: 'Кинематограф', desc: 'Кинематографические ролики', color: 'from-red-500 to-orange-600' },
  ]},
  { category: 'Музыка и аудио', tools: [
    { icon: Music, title: 'Музыкальное видео', desc: 'Клип из музыки', color: 'from-pink-500 to-rose-600', popular: true },
    { icon: Mic, title: 'Аудио в видео', desc: 'Подкасты в видео', color: 'from-orange-500 to-amber-600' },
    { icon: Volume2, title: 'Suno в видео', desc: 'Suno AI треки', color: 'from-yellow-500 to-orange-600' },
  ]},
  { category: 'Редактирование', tools: [
    { icon: Image, title: 'Изображение в видео', desc: 'Оживите изображения', color: 'from-indigo-500 to-violet-600' },
    { icon: Camera, title: 'Замена персонажа', desc: 'Замена лиц', color: 'from-fuchsia-500 to-pink-600' },
    { icon: Scissors, title: 'Умный монтаж', desc: 'Авто-монтаж', color: 'from-teal-500 to-cyan-600' },
    { icon: Palette, title: 'Стилизация', desc: 'Художественные стили', color: 'from-purple-500 to-indigo-600' },
  ]},
  { category: 'Контент', tools: [
    { icon: Type, title: 'Текст в видео', desc: 'Статьи в видео', color: 'from-fuchsia-500 to-pink-600' },
    { icon: Tv, title: 'Видео-реклама', desc: 'UGC-реклама', color: 'from-green-500 to-emerald-600' },
    { icon: Globe, title: 'Мультиязычность', desc: '32 языка', color: 'from-blue-500 to-indigo-600' },
  ]},
];

export default function ToolsPage() {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-6">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span className="text-sm text-violet-300">150+ инструментов</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">AI-инструменты для</span>{' '}
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">создания видео</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">Выберите инструмент и создайте видео за секунды</p>
        </motion.div>

        {allTools.map((category, catIdx) => (
          <motion.div key={catIdx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
            <h2 className="text-2xl font-bold mb-6">{category.category}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {category.tools.map((tool, i) => (
                <Link key={i} to="/create" className="block p-5 rounded-xl bg-gray-900/50 border border-white/5 hover:border-violet-500/30 transition-all group h-full relative">
                  {tool.popular && <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 text-xs">Популярное</div>}
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${tool.color} flex items-center justify-center mb-3`}>
                    <tool.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1 group-hover:text-violet-300">{tool.title}</h3>
                  <p className="text-xs text-gray-500">{tool.desc}</p>
                </Link>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
