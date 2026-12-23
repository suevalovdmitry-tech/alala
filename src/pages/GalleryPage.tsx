import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

const styles = [
  {
    id: 'realism',
    name: 'Реализм',
    emoji: '🎬',
    description: 'Фотореалистичные изображения с высокой детализацией',
    gradient: 'from-blue-600 to-cyan-600',
    prompt: 'Фотореалистичный портрет человека в естественном освещении',
  },
  {
    id: 'anime',
    name: 'Аниме',
    emoji: '🎌',
    description: 'Стиль японской анимации с яркими цветами',
    gradient: 'from-pink-600 to-purple-600',
    prompt: 'Аниме персонаж с большими глазами в динамичной позе',
  },
  {
    id: 'cinematic',
    name: 'Кинематограф',
    emoji: '🎥',
    description: 'Кинематографическое качество с драматическим освещением',
    gradient: 'from-amber-600 to-orange-600',
    prompt: 'Кинематографический кадр с драматическим освещением',
  },
  {
    id: 'claymation',
    name: 'Пластилин',
    emoji: '🧸',
    description: 'Стиль пластилиновой анимации',
    gradient: 'from-yellow-600 to-red-600',
    prompt: 'Пластилиновый персонаж в stop-motion стиле',
  },
  {
    id: 'lego',
    name: 'LEGO',
    emoji: '🧱',
    description: 'Стиль конструктора LEGO',
    gradient: 'from-red-600 to-pink-600',
    prompt: 'Сцена из LEGO кирпичиков с минифигурками',
  },
  {
    id: 'minecraft',
    name: 'Minecraft',
    emoji: '⛏️',
    description: 'Пиксельный стиль Minecraft',
    gradient: 'from-green-600 to-emerald-600',
    prompt: 'Minecraft мир с блоками и пиксельными текстурами',
  },
  {
    id: 'fantasy',
    name: 'Фэнтези',
    emoji: '🐉',
    description: 'Волшебный фэнтезийный стиль',
    gradient: 'from-purple-600 to-indigo-600',
    prompt: 'Фэнтезийный пейзаж с магическими существами',
  },
  {
    id: 'nintendo',
    name: 'Nintendo',
    emoji: '🎮',
    description: 'Стиль Nintendo с яркими цветами',
    gradient: 'from-red-600 to-yellow-600',
    prompt: 'Яркий игровой персонаж в стиле Nintendo',
  },
];

export default function GalleryPage() {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-6">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span className="text-sm text-violet-300">Галерея стилей</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Выберите свой
            </span>{' '}
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              стиль
            </span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            8 уникальных стилей для создания видео. Каждый стиль имеет свою атмосферу и настроение.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {styles.map((style, i) => (
            <motion.div
              key={style.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group"
            >
              <Link
                to={`/create?style=${style.id}`}
                className="block rounded-2xl overflow-hidden bg-gray-900/50 border border-white/5 hover:border-violet-500/30 transition-all"
              >
                <div className={`aspect-square bg-gradient-to-br ${style.gradient} flex items-center justify-center relative overflow-hidden`}>
                  <div className="text-8xl opacity-80 group-hover:scale-110 transition-transform duration-300">
                    {style.emoji}
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{style.emoji}</span>
                    <h3 className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors">
                      {style.name}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-400 mb-3">{style.description}</p>
                  <div className="text-xs text-gray-500 italic border-l-2 border-violet-500/30 pl-3">
                    "{style.prompt}"
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Link
            to="/create"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-medium transition-all shadow-lg shadow-violet-500/20"
          >
            Создать видео <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
