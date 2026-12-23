import { motion } from 'framer-motion';
import { TrendingUp, Eye, Heart, Users, Award, BarChart3, ArrowUp } from 'lucide-react';

export default function AnalyticsPage() {
  const stats = [
    { label: 'Просмотры', value: '1.2M', icon: Eye, color: 'text-blue-400', change: '+23%' },
    { label: 'Лайки', value: '89.4K', icon: Heart, color: 'text-pink-400', change: '+18%' },
    { label: 'Комментарии', value: '12.8K', icon: BarChart3, color: 'text-emerald-400', change: '+12%' },
    { label: 'Репосты', value: '34.9K', icon: TrendingUp, color: 'text-amber-400', change: '+34%' },
    { label: 'Подписчики', value: '45.2K', icon: Users, color: 'text-violet-400', change: '+8%' },
    { label: 'Видео', value: '234', icon: Award, color: 'text-cyan-400', change: '+5' },
  ];

  const growthData = [
    { month: 'Янв', views: 45000 }, { month: 'Фев', views: 67000 }, { month: 'Мар', views: 89000 },
    { month: 'Апр', views: 124000 }, { month: 'Май', views: 156000 }, { month: 'Июн', views: 198000 },
  ];

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold mb-3"><span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Аналитика</span></h1>
          <p className="text-gray-400 text-lg">Отслеживайте рост вашего канала</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="p-4 rounded-xl bg-gray-900/50 border border-white/5">
              <div className="flex items-center justify-between mb-2"><stat.icon className={`w-5 h-5 ${stat.color}`} /><span className="text-xs text-emerald-400 flex items-center gap-0.5"><ArrowUp className="w-3 h-3" />{stat.change}</span></div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="p-6 rounded-xl bg-gray-900/50 border border-white/5">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-violet-400" />Рост аудитории</h2>
          <div className="h-64 flex items-end justify-between gap-2">
            {growthData.map((data, i) => {
              const maxViews = Math.max(...growthData.map(d => d.views));
              const height = (data.views / maxViews) * 100;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex-1 flex flex-col justify-end"><div className="w-full bg-gradient-to-t from-violet-600 to-fuchsia-500 rounded-t-lg" style={{ height: `${height}%` }} /></div>
                  <div className="text-xs text-gray-400">{data.month}</div>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-10 grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-gradient-to-br from-violet-500/10 to-purple-500/10 border border-violet-500/20"><h3 className="text-sm font-semibold text-gray-300 mb-2">Вовлечённость</h3><div className="text-4xl font-bold text-white mb-2">7.2%</div><p className="text-xs text-gray-400">Выше среднего (4.5%)</p></div>
          <div className="p-6 rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20"><h3 className="text-sm font-semibold text-gray-300 mb-2">Время просмотра</h3><div className="text-4xl font-bold text-white mb-2">0:47</div><p className="text-xs text-gray-400">Из 0:30 средней длины</p></div>
          <div className="p-6 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20"><h3 className="text-sm font-semibold text-gray-300 mb-2">Лучшее время</h3><div className="text-4xl font-bold text-white mb-2">18:00</div><p className="text-xs text-gray-400">Макс. вовлечённость</p></div>
        </motion.div>
      </div>
    </div>
  );
}
