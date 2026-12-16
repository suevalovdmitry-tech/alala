import { motion } from 'framer-motion';
import { Zap, Edit3, Share2, Wand2, TrendingUp, Tv, ArrowRight, Check, Bot, FileText, Palette, Users, Target, Layers, Globe, Clock, RefreshCw, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  { num: '01', title: 'Автоматизация создания видео', desc: 'Превратите YouTube-канал, соцсети, новости и блоги в вирусные видео автоматически.', icon: Bot, points: ['Автоматическое создание из YouTube', 'Автоматическое создание из соцсетей', 'Автоматическое создание из новостей'], gradient: 'from-violet-500 to-purple-600' },
  { num: '02', title: 'AI-редактор', desc: 'Редактируйте видео за минуты. ИИ позволяет обрезать и улучшать видео без таймлайна.', icon: Edit3, points: ['Полный контроль над сценами', 'Редактирование через текст'], gradient: 'from-fuchsia-500 to-pink-600' },
  { num: '03', title: 'Публикация на все платформы', desc: 'Создайте один раз — опубликуйте везде. Планируйте и автопубликуйте.', icon: Share2, points: ['Планирование на YouTube', 'Планирование на TikTok', 'Планирование на Instagram'], gradient: 'from-cyan-500 to-blue-600' },
  { num: '04', title: '150+ AI-инструментов', desc: 'Превратите текст, музыку и посты в профессиональные видео.', icon: Wand2, points: ['Из текста', 'Из медиа', 'Для соцсетей'], gradient: 'from-emerald-500 to-teal-600' },
  { num: '05', title: 'Ремикс вирусных видео', desc: 'Найдите что вирусится и превратите в своё видео.', icon: TrendingUp, points: ['Поиск вирусных видео', 'Ремикс любого поста', 'Анализ результатов'], gradient: 'from-orange-500 to-amber-600' },
  { num: '06', title: 'AI Series Maker', desc: 'Опишите шоу один раз — VidAI создаёт эпизод за эпизодом.', icon: Tv, points: ['Опишите шоу один раз', 'Персонажи и места создаются раз', 'Готовые эпизоды'], gradient: 'from-indigo-500 to-violet-600' },
];

export default function FeaturesPage() {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">AI-функции для</span>{' '}
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">создания видео</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">Создавайте видео из текста, редактируйте с ИИ, автоматизируйте сериалы</p>
        </motion.div>

        <div className="space-y-24">
          {features.map((feature, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`grid lg:grid-cols-2 gap-12 items-center`}>
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-5xl font-black text-white/5">{feature.num}</span>
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center`}>
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{feature.title}</h2>
                <p className="text-gray-400 mb-6">{feature.desc}</p>
                <ul className="space-y-3 mb-8">
                  {feature.points.map((point, pi) => (
                    <li key={pi} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-violet-400 mt-0.5" />
                      <span className="text-sm text-gray-300">{point}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/create" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-sm font-medium shadow-lg shadow-violet-500/20">
                  Попробовать <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <div className={`aspect-video rounded-2xl bg-gradient-to-br ${feature.gradient} p-8 flex items-center justify-center`}>
                  <feature.icon className="w-24 h-24 text-white/30" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
