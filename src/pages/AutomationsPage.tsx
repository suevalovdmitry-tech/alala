import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Clock, Youtube, Twitter, Instagram, Rss, FileText, Play, Plus, Trash2, Edit3, ToggleLeft, ToggleRight, Check } from 'lucide-react';

interface Automation {
  id: string; name: string; source: string; sourceIcon: any; target: string[]; frequency: string; enabled: boolean; lastRun: string; videosCreated: number;
}

export default function AutomationsPage() {
  const [automations, setAutomations] = useState<Automation[]>([
    { id: '1', name: 'YouTube → TikTok', source: 'youtube', sourceIcon: Youtube, target: ['tiktok'], frequency: 'Каждые 6 часов', enabled: true, lastRun: '2 часа назад', videosCreated: 47 },
    { id: '2', name: 'Блог → YouTube Shorts', source: 'rss', sourceIcon: Rss, target: ['youtube'], frequency: 'Ежедневно', enabled: true, lastRun: '5 часов назад', videosCreated: 23 },
  ]);

  const toggle = (id: string) => setAutomations(prev => prev.map(a => a.id === id ? { ...a, enabled: !a.enabled } : a));
  const remove = (id: string) => setAutomations(prev => prev.filter(a => a.id !== id));

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-4"><Bot className="w-4 h-4 text-violet-400" /><span className="text-sm text-violet-300">Автопилот</span></div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-3"><span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Автоматизации</span></h1>
            <p className="text-gray-400">Настройте один раз — видео создаются сами</p>
          </div>
          <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-sm font-medium flex items-center gap-2 shadow-lg shadow-violet-500/20"><Plus className="w-4 h-4" />Новая</button>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="p-4 rounded-xl bg-gray-900/50 border border-white/5"><div className="text-2xl font-bold text-violet-400">{automations.length}</div><div className="text-xs text-gray-400">Автоматизаций</div></div>
          <div className="p-4 rounded-xl bg-gray-900/50 border border-white/5"><div className="text-2xl font-bold text-emerald-400">{automations.filter(a => a.enabled).length}</div><div className="text-xs text-gray-400">Активных</div></div>
          <div className="p-4 rounded-xl bg-gray-900/50 border border-white/5"><div className="text-2xl font-bold text-amber-400">{automations.reduce((a, b) => a + b.videosCreated, 0)}</div><div className="text-xs text-gray-400">Видео создано</div></div>
          <div className="p-4 rounded-xl bg-gray-900/50 border border-white/5"><div className="text-2xl font-bold text-pink-400">~57ч</div><div className="text-xs text-gray-400">Сэкономлено</div></div>
        </div>

        <div className="space-y-4">
          {automations.map((auto, i) => (
            <motion.div key={auto.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className={`p-5 rounded-xl border ${auto.enabled ? 'bg-gray-900/50 border-violet-500/20' : 'bg-gray-900/30 border-white/5 opacity-60'}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg ${auto.enabled ? 'bg-violet-500/20' : 'bg-gray-800'} flex items-center justify-center`}><auto.sourceIcon className={`w-5 h-5 ${auto.enabled ? 'text-violet-400' : 'text-gray-500'}`} /></div>
                  <div><h3 className="font-semibold text-white">{auto.name}</h3><p className="text-xs text-gray-400 mt-1"><Clock className="w-3 h-3 inline mr-1" />{auto.frequency} · {auto.lastRun}</p></div>
                </div>
                <button onClick={() => toggle(auto.id)}>{auto.enabled ? <ToggleRight className="w-8 h-8 text-violet-400" /> : <ToggleLeft className="w-8 h-8 text-gray-500" />}</button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">Публикация:</span>
                  {auto.target.map(t => <div key={t} className="flex items-center gap-1 px-2 py-1 rounded-md bg-white/5"><span className="text-xs text-gray-300">{t}</span></div>)}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400"><Check className="w-3 h-3 inline text-emerald-400 mr-1" />{auto.videosCreated} видео</span>
                  <button onClick={() => remove(auto.id)} className="p-1.5 rounded-lg hover:bg-red-500/20"><Trash2 className="w-4 h-4 text-gray-400 hover:text-red-400" /></button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
