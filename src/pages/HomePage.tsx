import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, Wand2, Music, Film, Users, ArrowRight, Sparkles, Clapperboard, Mic, Image, Type } from 'lucide-react';

const tools = [
  { icon: Wand2, title: 'Промпт в видео', desc: 'Превратите текст в видео', color: 'from-violet-500 to-purple-600' },
  { icon: Music, title: 'Музыкальное видео', desc: 'Создайте клип из музыки', color: 'from-pink-500 to-rose-600' },
  { icon: Film, title: 'TikTok генератор', desc: 'Вирусные видео для TikTok', color: 'from-cyan-500 to-blue-600' },
  { icon: Users, title: 'Faceless видео', desc: 'Контент без показа лица', color: 'from-emerald-500 to-teal-600' },
  { icon: Mic, title: 'Аудио в видео', desc: 'Подкасты в видео', color: 'from-orange-500 to-amber-600' },
  { icon: Image, title: 'Изображение в видео', desc: 'Оживите изображения', color: 'from-indigo-500 to-violet-600' },
  { icon: Type, title: 'Текст в видео', desc: 'Статьи в видео', color: 'from-fuchsia-500 to-pink-600' },
  { icon: Clapperboard, title: 'Кинематограф', desc: 'Кинематографические ролики', color: 'from-red-500 to-orange-600' },
];

const stats = [
  { value: '30,000+', label: 'видео в месяц' },
  { value: '100,000+', label: 'видео создано' },
  { value: '400+', label: 'авторов с 100k+' },
  { value: '32', label: 'языка и 68 стран' },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-950/20 via-gray-950 to-gray-950" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-violet-600/10 to-transparent rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-8">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span className="text-sm text-violet-300">Любимый инструмент 14,258+ создателей</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Где создатели</span>
              <br />
              <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">набирают аудиторию</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
              Создавайте вирусные видео с помощью ИИ. От идеи до публикации за минуты.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/create" className="px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 rounded-xl font-semibold flex items-center gap-2 shadow-2xl shadow-violet-500/25">
                Попробовать бесплатно <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="px-8 py-4 border border-white/10 hover:border-white/20 rounded-xl font-semibold flex items-center gap-2">
                <Play className="w-5 h-5" /> Смотреть демо
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">{stat.value}</div>
                <p className="text-sm text-gray-400 mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Бесплатные <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">AI-инструменты</span>
            </h2>
            <p className="text-gray-400 text-lg">Выберите инструмент и создайте видео за секунды</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tools.map((tool, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Link to="/create" className="block p-5 rounded-xl bg-gray-900/50 border border-white/5 hover:border-violet-500/30 transition-all group h-full">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${tool.color} flex items-center justify-center mb-3`}>
                    <tool.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1 group-hover:text-violet-300 transition-colors">{tool.title}</h3>
                  <p className="text-xs text-gray-500">{tool.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Ваши идеи заслуживают быть <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">увиденными</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8">Создатели публикуют 30,000+ видео через VidAI каждый месяц.</p>
            <Link to="/create" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 rounded-xl font-semibold shadow-2xl shadow-violet-500/25">
              Создать первое видео <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
